import { Injectable } from '@angular/core';
import {CapacitorSQLite, SQLiteConnection,SQLiteDBConnection } from '@capacitor-community/sqlite'

export interface citasInterface {
  id?: number;
  citaTexto: string;
  autor: string;
}//ESTRUCTURA DE LAS CITAS

@Injectable({
  providedIn: 'root',
})
export class DatabaseCitas {
  private sqlite: SQLiteConnection = new SQLiteConnection(CapacitorSQLite)
  private db!: SQLiteDBConnection

  constructor(){ }

  async iniciarPlugin(){
    this.db = await this.sqlite.createConnection(
      'citas_db', false, 'no-encryption', 1, false
    );
    await this.db.open();
    const schema = `
      CREATE TABLE IF NOT EXISTS citas (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        citaTexto TEXT NOT NULL,
        autor TEXT NOT NULL
      );
      `
    await this.db.execute(schema);
  }

  async cerrarConexion(){
    this.db.close()
  }

  //METODOS CRUD
  async obtenerCitas(){
    const respuesta = await this.db.query('SELECT * FROM citas');
    return respuesta.values ?? [];
  }

  async addCita(objCita:citasInterface){
    const sql = `INSERT INTO citas (citaTexto, autor) VALUES (?, ?)`
    try{
      console.log("Intentando agregar...");
      const valores = [objCita.citaTexto, objCita.autor]
      await this.db.run(sql, valores);
      console.log("Agregado correctamente--------------------");
    }catch (error){
      console.error("Error al agregar:", error);
    }
  }
  
  async deleteCita(id: number) {
    const sql = `DELETE FROM citas WHERE id = ?`;
    const valores = [id];
    await this.db.run(sql, valores);
  }
}


