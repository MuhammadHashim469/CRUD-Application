import React, { useState } from 'react'
import { addUser } from '../../services/api'
import { useNavigate } from 'react-router-dom'
import {
  FormControl,
  FormGroup,
  InputLabel,
  Input,
  Typography,
  styled,
  Button
} from '@mui/material'

const Container = styled(FormGroup)`
  width: 50%;
  margin: 5% auto 0 auto;

  & > div {
    margin-top: 20px;
  }
`

const defaultvalue = {
  Name: '',
  User_Name: '',
  Number: '',
  Email: ''
}

const Adduser = () => {
  const [user, SetUser] = useState(defaultvalue)
  const navigate=useNavigate();

  const valuechange = (e) => {
    SetUser({ ...user, [e.target.name]: e.target.value })
  }

  const AddUsersDetails = async () => {
    await addUser(user)
    navigate('/Alluser');
  }

  return (
    <Container>
      <Typography variant='h4'>Add User</Typography>

      <FormControl>
        <InputLabel>Name</InputLabel>
        <Input onChange={valuechange} name='Name' />
      </FormControl>

      <FormControl>
        <InputLabel>User_Name</InputLabel>
        <Input onChange={valuechange} name='User_Name' />
      </FormControl>

      <FormControl>
        <InputLabel>Number</InputLabel>
        <Input onChange={valuechange} name='Number' />
      </FormControl>

      <FormControl>
        <InputLabel>Email</InputLabel>
        <Input onChange={valuechange} name='Email' />
      </FormControl>

      <FormControl>
        <Button variant='contained' onClick={AddUsersDetails}>
          Add User
        </Button>
      </FormControl>
    </Container>
  )
}

export default Adduser