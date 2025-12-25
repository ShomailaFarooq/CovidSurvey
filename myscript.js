// validate name
  validatename=function(){
	   var n=document.getElementById("nm").value;
	   var ptag=document.getElementById("nmerr");
       var flag=true;
       
		if(n.trim().length<=0)
		{
					ptag.innerHTML="Name cannot be blank!";
					flag=false;
					
				
	    }
        else if(n.length>6)
		{
					
					for(var i=0;i<n.length;i++){
						if(n.charAt(i)>=0 && n.charAt(i)<=9){
							ptag.innerHTML="Name should contain only alphabets!";
							flag= false;
							
							
						}
					}
					
					
		}
        else if(n.length<6)
		{
					ptag.innerHTML="Length should be greater than 6!";
						flag= false;
					
						
		}
				
		
		
		else 
		{
			
			//alert(document.getElementById("nmerr").innerHTML)
			//document.getElementById("nmerr").innerHTML="";
			//ptag.innerHTML="";
			flag= true;
		    
	    }
         if(flag==true){
	      //alert(document.getElementById("nmerr").innerHTML)
		  ptag.innerHTML="";

}
        
        return flag;
		
					
	}
				
  function validateGender(){
				var g = document.getElementById("gender").value;
                var gtag=document.getElementById("gerr");
			 //	if(g == null || g==""){
				if(g.trim().length<=0){
					gtag.innerHTML="Gender is mandatory field!";
	    
	                       return false;}
                    gtag.innerHTML="";
					return true;
				}
				
  function validateAge(){
				var a = document.getElementById("age").value;
				var atag=document.getElementById("aerr");
				var flag=true;
				//if(a== null || a==""){
					if(a.trim().length<=0)
					{
					atag.innerHTML="Age is mandatory field!";
	                flag= false;
                    }
                    else if(a<18 || a>60)
                    {
                    atag.innerHTML="Age cannot be less than 18 and greater than 60!";
	                flag= false;
                    }
                    else
                    {
					flag= true;
					}
					if(flag==true)
					{
					atag.innerHTML="";
					}
					
					return flag;
				}
	function validatePref(){
				var pref = document.getElementByName("preference").value;
				var preftag=document.getElementById("perr");
				var cnt=0;
				for(var i=0;i<pref.length;i++)
	            {
				if(pref[i].checked)
				cnt++;}
				if(cnt==0){
					preftag.innerHTML="Preference is mandatory field!";
	    
	                       return false;}
                    preftag.innerHTML="";
					return true;
				}
                               
function displayData(){
	   var name=document.getElementById("nm").value;
	   var gender=document.getElementById("gender").value;
       var age=document.getElementById("age").value;
       //var pref=document.getElementsByName("preference").values;
       var p="";
     /* for(var i=0;i<pref.length;i++){
	
	if(document.frm.pref[i].checked)
	{ p=document.frm.pref[i].value;}
      
       }*/
      if(document.getElementById("covaxin").checked)
{
	p=document.getElementById('covaxin').value;
	var proddata=JSON.parse(plist);
	  str="<table border='2'><tr><th>Id</th><th>Name</th><th>qty</th><th>price</th></tr>"
	  for(p of proddata["covaxin"]){
		  str+="<tr>";
		  str+="<td>"+p.id+"</td><td>"+p.name+"</td><td>"+p.qty+"</td><td>"+p.price+"</td>";
		  str+="</tr>";
		  
		  
	  }
	  str+="</table>";
	  //alert(str);
	  document.getElementById("mydiv").innerHTML=str;
  
}
     else if(document.getElementById("covishield").checked)
{
p=document.getElementById('covishield').value;
}
      //document.getElementById("perr").innerHTML="";
    

	   document.getElementById("mydata").innerHTML+="Hello!	"+name+"	Gender: "+gender+"	Age: "+age+"	Preference:"+p;  
   }
 function getData(){
	  //1. create object
	  xhr = new XMLHttpRequest();
	  //2. generate request
	  xhr.open('GET','product.json',true);
	  //3. configure the request
	  xhr.onreadystatechange=function(){
		  //alert("ready state"+xhr.readyState);
		  if((xhr.readyState==4) && (xhr.status==200)){
			  var plist=xhr.responseText;
			  displayData(plist);
		  }
	 }
	  //4. send the reuest
	 xhr.send(); 
  }

			
   //vlaidation for all fields
   function validateData(){
	   var nmflag=validatename();
	   var gflag=validateGender();
       var aflag=validateAge();

	   if(nmflag && gflag&& aflag){
		   displayData();
	   }
	   return false;
   }