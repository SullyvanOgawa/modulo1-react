
import { Button, Col, Form, InputGroup, Row } from "react-bootstrap";
import { useState } from "react";
export default function FormCadastroCliente() {
    // Esse formulario é uma filha da página, ou seja seu conteúdo. 
    
    const [valido, setValido] = useState(false);

    function manipularSubmissao(evento) {
        const form = evento.currentTarget;
        if (form.checkValidity() === false) {
            setValido(true);
        }
    
        evento.preventDefault();
        evento.stopPropagation();
    }
    return (
           <div>
                <div className="border text-center">
                    <h3>Formulário de cadastro de clientes</h3>
                </div>
                
                <Form noValidate validated={valido} onSubmit={manipularSubmissao}>
                    <Row className="mb-3">
                        <Form.Group as={Col} md="4" controlId="validationCustom01">
                            <Form.Label>Nome</Form.Label>
                                <Form.Control
                                    required
                                    id="nome"
                                    type="text"
                                    placeholder="nome"
                                    defaultValue=""
                                />
                                <Form.Control.Feedback type="invalid">Informe o nome do cliente</Form.Control.Feedback>
                                </Form.Group>
                                <Form.Group as={Col} md="4">
                                <Form.Label>Sobrenome</Form.Label>
                                <Form.Control
                                    required
                                    id="sobrenome"
                                    type="text"
                                    placeholder="sobrenome"
                                    defaultValue=""
                                />
                                <Form.Control.Feedback type="invalid">Informe o sobrenome</Form.Control.Feedback>
                        </Form.Group>

                        <Form.Group as={Col} md="4">
                                <Form.Label>Username</Form.Label>
                                <InputGroup hasValidation>
                                    <InputGroup.Text id="inputGroupPrepend">@</InputGroup.Text>
                                    <Form.Control
                                    type="text"
                                    placeholder=""
                                    id='username'
                                    name="username"
                                    aria-describedby="inputGroupPrepend"
                                    required
                                    />
                                <Form.Control.Feedback type="invalid">
                                    Por favor informe o username
                                </Form.Control.Feedback>
                            </InputGroup>
                        </Form.Group>
                    </Row>
                
                    <Button type="submit">Cadastrar</Button>
                    <Button type="reset">Limpar</Button>
                </Form>
            </div>
    );
}