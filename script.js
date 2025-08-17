function gm()
{
	event.preventDefault();
	let msg = document.getElementById("msg");
	let aut = document.getElementById("aut");

	
	let url = "https://quotes-api-self.vercel.app/quote";
	fetch(url)
	.then(res=>res.json())
	.then(data=>{
		msg.innerHTML = data.quote;
		aut.innerHTML = data.author;
	})

	.catch(err=>{
		console.log("issue"+err);
	});
}