let list = document.querySelector('.list')

fetch('https://dummyjson.com/users').then((res)=>{
  return res.json()
}).then((behruzbek)=>{
 behruzbek.users.forEach((odam)=>{
  console.log(odam);
  let li = document.createElement('li')
  li.classList.add('shadow', 'p-4', 'm-2')
  li.innerHTML = `
     <h1>USERNAME: ${odam.firstName}</h1>
      <h1>USEREMAIL: ${odam.email}</h1>
      <h1>USERPHONE: ${odam.phone}</h1>
  `
list.appendChild(li)

 })
  
})

