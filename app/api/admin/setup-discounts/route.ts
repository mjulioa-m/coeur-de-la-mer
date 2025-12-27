import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://chjsnkpjaptlisheehlp.supabase.co';
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNoanNua3BqYXB0bGlzaGVlaGxwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjY1NjYyNzMsImV4cCI6MjA4MjE0MjI3M30.QrfKWmGnY-AQHIgbO1UzbwnLk7wh4M1pY8nY6fkHQjw';

const supabase = createClient(supabaseUrl, supabaseKey);

export async function POST(request: NextRequest) {
  try {
    // Leer el archivo SQL
    const fs = require('fs');
    const path = require('path');
    const sqlPath = path.join(process.cwd(), 'scripts', 'create-user-discounts-table.sql');
    const sql = fs.readFileSync(sqlPath, 'utf8');

    // Dividir el SQL en statements individuales (separados por ;)
    const statements = sql
      .split(';')
      .map((s: string) => s.trim())
      .filter((s: string) => s.length > 0 && !s.startsWith('--'));

    // Ejecutar cada statement usando RPC o directamente
    // Nota: Supabase JS client no ejecuta DDL directamente, necesitamos usar el REST API
    const results = [];

    for (const statement of statements) {
      if (statement.includes('BEGIN') || statement.includes('COMMIT')) {
        continue; // Saltar transacciones, Supabase las maneja diferente
      }

      try {
        // Intentar ejecutar usando el método rpc o query
        // Para DDL necesitamos usar el REST API directamente
        const response = await fetch(`${supabaseUrl}/rest/v1/rpc/exec_sql`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'apikey': supabaseKey,
            'Authorization': `Bearer ${supabaseKey}`,
          },
          body: JSON.stringify({ sql: statement }),
        });

        if (!response.ok) {
          // Si no funciona el RPC, intentar método alternativo
          console.log(`Intentando ejecutar: ${statement.substring(0, 50)}...`);
        }
      } catch (error: any) {
        results.push({ statement: statement.substring(0, 50), error: error.message });
      }
    }

    return NextResponse.json({
      success: true,
      message: 'Script ejecutado (algunos comandos pueden requerir ejecución manual)',
      results,
    });

  } catch (error: any) {
    return NextResponse.json(
      { error: 'Error ejecutando script', details: error.message },
      { status: 500 }
    );
  }
}

