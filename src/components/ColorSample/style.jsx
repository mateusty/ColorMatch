import styled from 'styled-components';

export const SampleContainer = styled.div`
    background-color: ${props => props.bgColor || 'white'};
    width: 500px;
    height: 500px;
    display: grid;
    place-items: center;
`;