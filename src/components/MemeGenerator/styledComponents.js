import styled from 'styled-components'

export const AppContainer = styled.div`
  min-height: 100vh;
  background-color: #ffffff;
`

export const MemeGeneratorContainer = styled.div`
  min-height: 100vh;
  background-color: #35469c;
  padding: 40px 20px;

  @media screen and (min-width: 768px) {
    padding: 60px 80px;
  }
`

export const Heading = styled.h1`
  color: #ffffff;
  font-family: 'Open Sans';
  font-size: 28px;
  text-align: center;
  margin: 0 0 30px;

  @media screen and (min-width: 768px) {
    font-size: 36px;
  }
`

export const FormAndMemeContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  max-width: 1100px;
  margin: auto;

  @media screen and (min-width: 768px) {
    flex-direction: row;
    justify-content: space-between;
    align-items: flex-start;
  }
`

export const MemeContainer = styled.div`
  width: 100%;
  max-width: 500px;
  height: 300px;

  background-image: url(${props => props.backgroundImage});
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;

  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;

  padding: 30px 20px;
  margin-bottom: 35px;

  @media screen and (min-width: 768px) {
    width: 55%;
    height: 350px;
    margin-right: 40px;
    margin-bottom: 0;
  }
`

export const TextContent = styled.p`
  color: #ffffff;
  font-family: 'Open Sans';
  font-size: ${props => props.activeFontSizeId}px;
  font-weight: 700;
  text-align: center;
  margin: 0;
  word-break: break-word;
`

export const MemeGeneratorForm = styled.form`
  width: 100%;
  max-width: 450px;

  display: flex;
  flex-direction: column;
`

export const CustomLabel = styled.label`
  color: #ffffff;
  font-family: 'Open Sans';
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 8px;
`

export const CustomInput = styled.input`
  width: 100%;
  height: 40px;
  background-color: #ffffff;
  border: 1px solid #d7dfe9;
  border-radius: 4px;
  padding: 0 12px;
  margin-bottom: 20px;

  font-family: 'Open Sans';
  font-size: 14px;
  color: #1e293b;

  outline: none;
`

export const CustomSelect = styled.select`
  width: 100%;
  height: 40px;
  background-color: #ffffff;
  border: 1px solid #d7dfe9;
  border-radius: 4px;
  padding: 0 12px;
  margin-bottom: 25px;

  font-family: 'Open Sans';
  font-size: 14px;
  color: #1e293b;

  outline: none;
`

export const CustomOption = styled.option`
  font-family: 'Open Sans';
  font-size: 14px;
`

export const GenerateButton = styled.button`
  align-self: flex-start;

  background-color: #0b69ff;
  color: #ffffff;

  border: none;
  border-radius: 6px;

  padding: 10px 22px;

  font-family: 'Open Sans';
  font-size: 14px;
  font-weight: 600;

  cursor: pointer;
  outline: none;
`