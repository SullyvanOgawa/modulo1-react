import Pagina from "../templates/Pagina";
import FormCadastroCliente from "../telas/formularios";

export default function TelaCadastroCliente() {
    return(
        <Pagina titulo="Cadastro de clientes">
            <FormCadastroCliente/>
        </Pagina>
    );
}