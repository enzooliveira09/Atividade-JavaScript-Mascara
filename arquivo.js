let cep = document.getElementById("input3")

function mascaraCep(){
    let cep = document.getElementById("input3").value
    document.getElementById("input3").value = cep
    if(cep[2]!="."){
        if(cep[2]!= undefined)
        {
            document.getElementById("input3").value = cep.slice(0,2) + "."+ cep[2]
        }
    }
    
    if(cep[6]!="-"){
        if(cep[6]!= undefined)
        {
            document.getElementById("input3").value = cep.slice(0,6) + "-"+ cep[6]
        }
    }
    
}

let cpf = document.getElementById("input4")

function mascaraCpf(){
    let cpf = document.getElementById("input4").value
    document.getElementById("input4").value = cpf
    if(cpf[3]!="."){
        if(cpf[3]!= undefined)
        {
            document.getElementById("input4").value = cpf.slice(0,3) + "."+ cpf[3]
        }
    }

    if(cpf[7]!="."){
        if(cpf[7]!= undefined)
        {
            document.getElementById("input4").value = cpf.slice(0,7) + "."+ cpf[7]
        }
    }

    if(cpf[11]!="-"){
        if(cpf[11]!= undefined)
        {
            document.getElementById("input4").value = cpf.slice(0,11) + "-"+ cpf[11]
        }
    }
    
}

let telefone = document.getElementById("input5")

function mascaraTelefone(){
    let telefone = document.getElementById("input5").value
    document.getElementById("input5").value = telefone
    if(telefone[0]!="("){
        if(telefone[0]!= undefined)
        {
            document.getElementById("input5").value = "("+ telefone[0]
        }
    }

    if(telefone[3]!=")"){
        if(telefone[3]!= undefined)
        {
            document.getElementById("input5").value = telefone.slice(0,3) + ") "+ telefone[3]
        }
    }

    if(telefone[10]!="-"){
        if(telefone[10]!= undefined)
        {
            document.getElementById("input5").value = telefone.slice(0,10) + "-" + telefone[10]
        }
    }
    
}

let cnpj = document.getElementById("input6")

function mascaraCnpj(){
    let cnpj = document.getElementById("input6").value
    document.getElementById("input6").value = cnpj
    if(cnpj[2]!="."){
        if(cnpj[2]!= undefined)
        {
            document.getElementById("input6").value = cnpj.slice(0,2) + "."+ cnpj[2]
        }
    }
    if(cnpj[6]!="."){
        if(cnpj[6]!= undefined)
        {
            document.getElementById("input6").value = cnpj.slice(0,6) + "."+ cnpj[6]
        }
    }
    if(cnpj[11]!="/"){
        if(cnpj[11]!= undefined)
        {
            document.getElementById("input6").value = cnpj.slice(0,11) + "/"+ cnpj[11]
        }
    }
    if(cnpj[16]!="-"){
        if(cnpj[16]!= undefined)
        {
            document.getElementById("input6").value = cnpj.slice(0,16) + "-"+ cnpj[16]
        }
    }
}

let codigo = document.getElementById("input7")

function mascaraCodigo(){
    let codigo = document.getElementById("input7").value
    document.getElementById("input7").value = codigo
    if(codigo[2]!="_"){
        if(codigo[2]!= undefined)
        {
            document.getElementById("input7").value = codigo.slice(0,2) + "_"+ codigo[2]
        }
    }
    if(codigo[5]!="/"){
        if(codigo[5]!= undefined)
        {
            document.getElementById("input7").value = codigo.slice(0,5) + "/"+ codigo[5]
        }
    }
    if(codigo[6]!="/"){
        if(codigo[6]!= undefined)
        {
            document.getElementById("input7").value = codigo.slice(0,6) + "/"+ codigo[6]
        }
    }
    if(codigo[10]!="-"){
        if(codigo[10]!= undefined)
        {
            document.getElementById("input7").value = codigo.slice(0,10) + "-"+ codigo[10]
        }
    }
    if(codigo[14]!="."){
        if(codigo[14]!= undefined)
        {
            document.getElementById("input7").value = codigo.slice(0,14) + "."+ codigo[14]
        }
    }
    if(codigo[15]!="9"){
        if(codigo[15]!= undefined)
        {
            document.getElementById("input7").value = codigo.slice(0,15) + "9"+ codigo[15]
        }
    }
    if(codigo[16]!="."){
        if(codigo[16]!= undefined)
        {
            document.getElementById("input7").value = codigo.slice(0,16) + "."+ codigo[16]
        }
    }
}

