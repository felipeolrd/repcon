import React from "react"


const jogos = [
    {id: 1, titulo: 'Blond', minutos:'60', capa: '' },
    {id: 2, titulo: 'Channel Orange', minutos:'55', capa: '' },

]

export default function PerfilGamer(){
return(
    <div className='w-full max-w-3xl bg-slate-900 border border-slate-800 rouded-2x1 overflow-hidden shadow-2x1'>
    <div className='h-40 w-full bg-slate-800 '></div>
        <h1>Perfil</h1>
    </div>
)

}