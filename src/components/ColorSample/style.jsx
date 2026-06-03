import styled from 'styled-components';

export const SampleContainer = styled.div`
    background-color: ${props => props.bgColor || 'white'};
    width: 100px;
    height: 100px;
    display: grid;
    place-items: center;
`;