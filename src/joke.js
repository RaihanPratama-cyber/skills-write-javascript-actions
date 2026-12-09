import rp from 'request-promise';

export async function getJoke() {
  const options = {
    method: 'GET',
    uri: 'https://icanhazdadjoke.com/',
    headers: {
      Accept: 'application/json',
      'User-Agent': 'Getting a joke in a GitHub Action'
    },
    json: true
  };

  const res = await rp(options);
  return res.joke;
}
