const express =
    require("express");

const cors =
    require("cors");

const db =
    require("./database");


const app =
    express();


const PORT =
    3000;


app.use(cors());

app.use(express.json());


// GET
// LISTAR AGENDAMENTOS

app.get(
    "/api/agendamentos",

    (req, res) => {

        db.all(
            "SELECT * FROM agendamentos ORDER BY data, hora",

            [],

            (erro, linhas) => {

                if (erro) {

                    return res
                        .status(500)
                        .json({
                            erro:
                                erro.message
                        });

                }


                res.json(linhas);

            }
        );

    }
);


// POST
// CRIAR AGENDAMENTO

app.post(
    "/api/agendamentos",

    (req, res) => {

        const {
            nome,
            servico,
            data,
            hora
        } = req.body;


        if (
            !nome ||
            !servico ||
            !data ||
            !hora
        ) {

            return res
                .status(400)
                .json({
                    erro:
                        "Preencha todos os campos."
                });

        }


        const sql = `
            INSERT INTO agendamentos

            (
                nome,
                servico,
                data,
                hora
            )

            VALUES (?, ?, ?, ?)
        `;


        db.run(
            sql,

            [
                nome,
                servico,
                data,
                hora
            ],

            function (erro) {

                if (erro) {

                    return res
                        .status(500)
                        .json({
                            erro:
                                erro.message
                        });

                }


                res.status(201)
                    .json({

                        id:
                            this.lastID,

                        nome,
                        servico,
                        data,
                        hora

                    });

            }
        );

    }
);


// DELETE
// EXCLUIR AGENDAMENTO

app.delete(
    "/api/agendamentos/:id",

    (req, res) => {

        const id =
            req.params.id;


        db.run(
            "DELETE FROM agendamentos WHERE id = ?",

            [id],

            function (erro) {

                if (erro) {

                    return res
                        .status(500)
                        .json({
                            erro:
                                erro.message
                        });

                }


                if (
                    this.changes === 0
                ) {

                    return res
                        .status(404)
                        .json({
                            erro:
                                "Agendamento não encontrado."
                        });

                }


                res.json({
                    mensagem:
                        "Agendamento excluído com sucesso."
                });

            }
        );

    }
);


// INICIAR SERVIDOR

app.listen(
    PORT,

    () => {

        console.log(
            `Servidor rodando em http://localhost:${PORT}`
        );

    }
);