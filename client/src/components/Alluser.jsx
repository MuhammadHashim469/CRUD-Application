import React, { Component, useEffect, useRef, useState } from 'react'
import { allUsers , deleteUser } from '../../services/api'
import { Table, TableHead, TableRow, TableCell,TableBody,styled,Button} from '@mui/material'
import { Link } from 'react-router-dom'

const StyleTable=styled(Table)`
width:90%;
margin:30px auto 0 auto;
`
const THead=styled(TableRow)`
background:#1976D2;
& > th{color:#fff;
font-size:20px;}`
const TBody=styled(TableRow)`
& > td{
font-size:17px}`
const Allusers = () => {
  const effectRan = useRef(false)
 const[users,Setuser]=useState([])
 
  useEffect(() => {
    if (effectRan.current === false) {
      getAllUser()
    }

    return () => {
      effectRan.current = true
    }
  }, [])

  const getAllUser = async () => {
   let response = await allUsers();
   Setuser(response.data);
    
  }
  const deleteUserDetails=async(id)=>{
    await deleteUser(id);
    getAllUser();
  }

  return (
    <div>
      <StyleTable>
        <TableHead>
          <THead>
            <TableCell>Id</TableCell>
            <TableCell>Name</TableCell>
            <TableCell>UserName</TableCell>
            <TableCell>Number</TableCell>
            <TableCell>Email</TableCell>
            <TableCell></TableCell>
          </THead>
        </TableHead>
  <TableBody>
  {users.map((user,index) => (
    <TBody key={user._id}>
      <TableCell>{index}</TableCell>
      <TableCell>{user.Name}</TableCell>
      <TableCell>{user.User_Name}</TableCell>
      <TableCell>{user.Number}</TableCell>
      <TableCell>{user.Email}</TableCell>
      <TableCell>
        <Button variant='contained' style={{marginRight:10}} component={Link} to ={`/edit/${user._id}`}>Edit</Button>
        <Button variant='contained' color='secondary' onClick={()=>{deleteUserDetails(user._id)}}>Delete</Button>
      </TableCell>
    </TBody>
  ))}
</TableBody>
      </StyleTable>
    </div>
  )
}

export default Allusers