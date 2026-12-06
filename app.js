const loadJoke = async () => {
	try {
		const chuckNorrisFetch = await fetch(
			"https://api.chucknorris.io/jokes/random",
			{
				headers: {
					Accept: "application/json",
				},
			},
		);
		const jokeData = await chuckNorrisFetch.json();
    // console.log(jokeData);

		document.getElementById("loadingJoke").innerHTML = jokeData.value;
	} catch (error) {
		console.log(error.message);
    document.getElementById("loadingJoke").innerHTML = error.message;
	}
};

document.getElementById('loadJokeBtn').addEventListener('click', loadJoke);