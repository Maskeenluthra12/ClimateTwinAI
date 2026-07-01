function StatusCard({title,value,color}){

return(

<div
style={{

background:"#182c4a",

padding:"20px",

borderRadius:"10px",

textAlign:"center",

width:"220px"

}}

>

<h3>{title}</h3>

<h1 style={{color}}>{value}</h1>

</div>

)

}

export default StatusCard;