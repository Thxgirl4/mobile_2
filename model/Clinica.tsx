export class Clinica {
    public id: number;
    public name: string;
    public phone: string;
    public service: string;
    public data_service: string;
    public time_service: string;
    public value_service: string;
    public observations: string;


    constructor(obj?: Partial<Clinica>){
        if (obj){
            this.id = obj.id
            this.name = obj.name
            this.phone = obj.phone
            this.service = obj.service
            this.data_service = obj.data_service
            this.time_service = obj.time_service
            this.value_service = obj.value_service
            this.observations = obj.observations
        }
    }

    toObject(){
        const clinica = {
            id       : this.id,
            name     : this.name,
            phone    : this.phone,
            service  : this.service,
            data_service  : this.data_service,
            time_service  : this.time_service,
            value_service : this.value_service,
            observations  : this.observations
        }

        return clinica;
    }

    toString(){
        const atrib = Object.values(this).join(',');
        return `Cliente agendado[${atrib}]`;
    }

}