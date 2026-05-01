import Alert from 'react-bootstrap/Alert';
export default function Cabecalho(props) {
    return (
        <div>
            <Alert variant="primary" className="text-center">
                <h1>{props.titulo}</h1>
            </Alert>
        </div>
           
        
    );
}