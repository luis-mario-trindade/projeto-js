function gerardiadasemana(){
    const diadasemana =new Date().toLocaleDateString("pt-BR",{weekday:"long"});

    const data =new Date().toLocaleDateString("pt-BR");
    const hora =new Date().toLocaleTimeString("pt-BR",{hour:"numeric", minute:"numeric"});

    const datacompleta = `${diadasemana} (${data}) as ${hora}`
    return datacompleta;
}
export default gerardiadasemana;