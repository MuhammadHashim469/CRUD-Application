import React, { useEffect, useState } from 'react'
import { editUser , getUser} from '../../services/api'
import { useNavigate, useParams} from 'react-router-dom'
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

const Edituser = () => {
  const [user, SetUser] = useState(defaultvalue)
  const navigate=useNavigate();
 
  const {id}= useParams();

  useEffect(()=>{
   loadUserDetails();
  },[])

  const loadUserDetails= async()=>{
    const response = await getUser(id);
    SetUser(response.data)

  
  }
  const valuechange = (e) => {
    SetUser({ ...user, [e.target.name]: e.target.value })
  }

  const editUsersDetails = async () => {
    await editUser(user , id)
    navigate('/Alluser');
  }

  return (
    <Container>
      <Typography variant='h4'>Edit User</Typography>

      <FormControl>
        <InputLabel>Name</InputLabel>
        <Input onChange={valuechange} value={user.Name} name='Name' />
      </FormControl>

      <FormControl>
        <InputLabel>User_Name</InputLabel>
        <Input onChange={valuechange} value={user.User_Name} name='User_Name' />
      </FormControl>

      <FormControl>
        <InputLabel>Number</InputLabel>
        <Input onChange={valuechange} value={user.Number} name='Number' />
      </FormControl>

      <FormControl>
        <InputLabel>Email</InputLabel>
        <Input onChange={valuechange} value={user.Email} name='Email' />
      </FormControl>

      <FormControl>
        <Button variant='contained' onClick={editUsersDetails}>
          Edit User
        </Button>
      </FormControl>
    </Container>
  )
}

export default Edituser