import express from 'express';

const host ='0.0.0.0';
const porta = 3000;
const server = express();


server.get('/',(requisicao,resposta)=>{

    const idade = parseInt(requisicao.query.idade);
    const salario_base   = parseFloat(requisicao.query.salario_base);
    const anoContratacao = parseInt(requisicao.query.anoContratacao);
    const matricula = parseInt(requisicao.query.matricula);
    const  sexo = requisicao.query.sexo;
    const ano = 2026;
    let salarioNew = 0;

    let reajuste;
    let cal;
    let salariofinal =0;
    if(idade<=16 || salario_base <=0 || anoContratacao<1960 || matricula<=0){    
     return resposta.send(`
              <!DOCTYPE html>
            <html lang="en">
                <head>
                    <meta charset="UTF-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                    <title>Document</title>
                </head>
                <body>
                <h1>Dados invalidos.</h1>
                <p>Salario maior que 1. Idade maior que 18. ano contratação acima de 1960. Matricula maior que zero</p>
                <h2>Exemplo:</h2>
                <h3>http://localhost:3000/?idade=18&sexo=F&salario_base=1700&anoContratacao=2014&matricula=12345 ...</h3>
                </body>
             </html>
            `)
     }
     else{

     
           if(idade>=18 && idade <=39 )
               {
                switch(sexo)
                {
                    case 'M':
                        reajuste = salario_base * 0.10;
                        cal = ano - anoContratacao;
                        if(cal<=10)
                            {
                           salarioNew = reajuste - 10;
                            salariofinal = salario_base + salarioNew;
                            }
                        else
                        {
                           salarioNew = reajuste + 17;
                            salariofinal = salario_base + salarioNew;
                        }
                        break;

                    case 'F':
                        
                            reajuste = salario_base * 0.08;
                            cal = ano - anoContratacao;
                            if(cal<=10)
                            {

                            
                               salarioNew = reajuste - 11;
                               salariofinal = salario_base + salarioNew;
                            }
                            else
                            {

                            
                               salarioNew = reajuste + 16;
                               salariofinal = salario_base + salarioNew;
                            }
                        break;
                }
               }
               else
                if(idade>=40 && idade <=69)
                {
                    switch(sexo)
                {
                    case 'M':
                        reajuste = salario_base * 0.08;
                        cal = ano - anoContratacao;
                        if(cal<=10)
                        {

                        
                          salarioNew = reajuste - 5;
                          salariofinal = salario_base + salarioNew;
                        }
                        else
                        {
                          salarioNew = reajuste + 15;
                          salariofinal = salario_base + salarioNew;
                        }
                        break;

                    case 'F':
                        
                            reajuste = salario_base * 0.10;
                            cal = ano - anoContratacao;
                            if(cal<=10)
                            {
                             salarioNew = reajuste - 7;
                            salariofinal = salario_base + salarioNew;
                            }
                            else
                            {

                            
                             salarioNew = reajuste + 14;
                             salariofinal = salario_base + salarioNew;
                            }
                        break;

                    }

                }
                else
                if(idade>=70 && idade <=99 )
               {
                switch(sexo)
                {
                    case 'M':
                        reajuste = salario_base * 0.15;
                        cal = ano - anoContratacao;
                        if(cal<=10)
                        {

                        
                            salarioNew = reajuste - 15;
                            salariofinal = salario_base + salarioNew;
                        }
                        else
                        {
                            salarioNew = reajuste + 13;
                            salariofinal = salario_base + salarioNew;
                        }
                        break;

                    case 'F':
                        
                            reajuste = salario_base * 0.17;
                            cal = ano - anoContratacao;
                            if(cal<=10)
                            {

                            
                              salarioNew = reajuste - 17;
                              salariofinal = salario_base + salarioNew;
                            }
                            else
                            {
                                salarioNew = reajuste + 12;
                                salariofinal = salario_base + salarioNew;

                            }
                        
                        break;
                }   
               }

     
       resposta.write(`  <!DOCTYPE html>
            <html lang="en">
                <head>
                    <meta charset="UTF-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                    <title>Document</title>
                </head>
                <body>
                <h1> Esse e o reajuste baseado nas suas condições R$ ${salarioNew}</h1>
                <h2> Esse e o novo salario R$ ${salariofinal}</h2>

                    </body>
                    </html>
                    `)
        resposta.end();
        }
})

    
server.listen(porta, host, ()=>{
console.log(`Servidor escutando em http://${host}:${porta}`);
});
