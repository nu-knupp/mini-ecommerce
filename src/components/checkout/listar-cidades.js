import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import axios from 'axios';

function ListarCidades(props) {
    const CIDADES_URL = 'http://localhost:3333/mini-ecommerce/estado/:siglaEstado/cidades';
    const [cidades, setCidades] = useState([]);

    useEffect(() => {
        async function obterCidades() {
            try {
                let { data } = await axios.get(CIDADES_URL.replace(':siglaEstado', props.estado));
                setCidades(data);
            } catch(err) {
                setCidades([]);
            }
        }
        if (props.estado !== '') {
            obterCidades();
        }
    }, [props.estado]);

     return cidades.map(cidade =>
        <option
            key={cidade}
            value={cidade}
            data-testid={cidade}
        >
            {cidade}
        </option>
     );
}

ListarCidades.propTypes = {
    estado: PropTypes.string.isRequired
}

export default ListarCidades;