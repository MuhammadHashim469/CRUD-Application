import React from 'react'
import {
  Typography,
  styled,
  Box,
  Button
} from '@mui/material'

import GroupIcon from '@mui/icons-material/Group'
import PersonAddAlt1Icon from '@mui/icons-material/PersonAddAlt1'
import { Link } from 'react-router-dom'

const Container = styled(Box)`
  min-height: 90vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #1976d2, #42a5f5);
`

const Card = styled(Box)`
  width: 70%;
  background: white;
  padding: 60px;
  border-radius: 25px;
  text-align: center;
  box-shadow: 0px 10px 30px rgba(0,0,0,0.3);
`

const Heading = styled(Typography)`
  font-size: 55px;
  font-weight: bold;
  color: #111;
`

const Span = styled('span')`
  color: #1976d2;
`

const Desc = styled(Typography)`
  margin-top: 20px;
  font-size: 20px;
  color: #555;
  line-height: 1.7;
`

const BtnContainer = styled(Box)`
  margin-top: 40px;
`

const StyledButton = styled(Button)`
  padding: 12px 30px;
  font-size: 17px;
  border-radius: 10px;
  margin: 10px;
`

const IconBox = styled(Box)`
  margin-bottom: 20px;

  & > svg {
    font-size: 90px;
    color: #1976d2;
  }
`

const Testuser = () => {
  return (
    <Container>
      <Card>

        <IconBox>
          <GroupIcon />
        </IconBox>

        <Heading variant="h2">
          Welcome to your <Span>CRUD</Span> App
        </Heading>

        <Desc>
          Easily manage users with modern Add, Edit, Delete and View
          functionalities using React.js, Material UI and REST APIs.
        </Desc>

        <BtnContainer>

          <StyledButton
            variant="contained"
            startIcon={<GroupIcon />}
            component={Link}
            to="/Alluser"
          >
            View Users
          </StyledButton>

          <StyledButton
            variant="outlined"
            startIcon={<PersonAddAlt1Icon />}
            component={Link}
            to="/Add User"
          >
            Add User
          </StyledButton>

        </BtnContainer>

      </Card>
    </Container>
  )
}

export default Testuser