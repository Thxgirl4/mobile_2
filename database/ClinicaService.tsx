import { Database } from "./Database";
import { Clinica } from "../model/Clinica";

export class ClinicaService {
    
    private static TABLE = 'clinica';
    
    static async create(obj: Clinica){
        const agendado = await Database.runQuery(`
                INSERT INTO ${this.TABLE}
                (
                    name, 
                    phone, 
                    service, 
                    data_service, 
                    time_service, 
                    value_service ,
                    observations
                )
                VALUES (?, ?, ?, ?, ?, ?, ?);`,
                [
                    obj.name,
                    obj.phone,
                    obj.service,
                    obj.data_service,
                    obj.time_service,
                    obj.value_service,
                    obj.observations
                ]
            )
        
            console.log(agendado);
            obj.id = agendado;
            return obj;
        }  

    static async update(obj: Clinica){
        const atualizado = await Database.runQuery(
            ` UPDATE ${this.TABLE}
            SET name=?, phone=?, service=?, data_service=?,
            time_service=?, value_service=?, observations=?
            WHERE id=?`,

            [
                obj.name,
                obj.phone,
                obj.service,
                obj.data_service,
                obj.time_service,
                obj.value_service,
                obj.observations,
                obj.id
            ]
        )

        return obj;
    }
    
    static async delete(obj: Clinica){
        const deletado = await Database.runQuery(
            `
                DELETE FROM ${this.TABLE} WHERE id = ?;
            `, [obj.id]);
        return deletado;    
    }

    static async findAll(){
        const allRows = await Database.getAll();
        return allRows.map(row => new Clinica(row))
    }
}
