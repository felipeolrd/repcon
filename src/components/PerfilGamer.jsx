import React from "react"


const jogos = [
    {id: 1, titulo: 'Blond', minutos:'60', capa: '' },
    {id: 2, titulo: 'Channel Orange', minutos:'55', capa: '' },

]

export default function PerfilGamer(){
return(
    <div className='w-full max-w-3xl bg-slate-900 border border-slate-800 rouded-2x1 overflow-hidden shadow-2x1'>
    {/* {BANNER DE DESTAQUE} */}
    <div className='h-40 w-full bg-slate-800 '>
        <img 
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStsLAIZeFzzUjwDagV1P0b17jJp6Xwm8dYzIg75joMvc-7-XTQSYHxQJM&s=10" 
        alt="Banner"
        className='w-full h-full opacity-6' />

            
    </div>
    {/* CONTEÚDO PRINCIPAL DO CARD */}
    <div className="p-6 relative">
        {/* Avatar  Sobreposto e botoes de ação (cabeçalho) */}
            <div className="mb-1"></div>
                <h1 className='text-2xl font-bold text-white'>NortromSlrc</h1>
                <span
                    className="text-sm font-semibold text-purple-400 bg-purple-950/80 px-2.5 py-0.5 rounded-full border-puple-800/50">
                        lvl 8.18535277187²
                </span>
            <div className="flex gap-2">


            </div>
            <button className="flex items-center gap-2 bg=purple-600 hover:bg-purple-500 text-white px-4 py-2 rounded-xl font-bol text-sm transition-all active:scale-95 cursor-pointer">
        Adicionar
            </button>
        </div>
</div>
    
)

}