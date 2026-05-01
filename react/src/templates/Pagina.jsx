import {Container} from 'react-bootstrap'
import Cabecalho from './Cabecalho';
import Menu from './Menu';
export default function Pagina({titulo, children}){
    return(
        <Container className='pt-4 border'>
            {/*Debtro da página eu tenho o cabçalho e o menu e também a minha pagina tem o cnteúdo filho que é o children/formulário*/}
            <Cabecalho titulo={titulo}/>
            <Menu/>

            <div>
                {children}
            </div>
        </Container>
    );
}