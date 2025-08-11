console.log('JS loaded!!!');

const app = Vue.createApp({
    data() {
        return {
        name: "Aryan",
        number: "1244402",
        FirstName: '',
        LastName: '',
        Age: '',
        Avatar: '',
        city: 'London',
        province: 'Ontario',
        country: 'Canada',
        Temperature: '',
        Wind: '',
        description: '',
        word: '',
        phonetic: '',   
        definition: '',
        }
    },
   
    created(){
        this.fetchuser();
        this.fetchWeather();
        this.fetchDictionary();
    },

    methods:{
            fetchuser(){
                fetch('https://comp6062.liamstewart.ca/random-user-data')
                .then(response =>{
                    if (response.ok){   
                        return response.json();
                    }
                    else {
                        console.log('an error has occured');
                    }
                })
                .then(data =>{
                    console.log(data);
                    this.FirstName=data.user_profile.first_name;
                    this.LastName=data.user_profile.last_name;
                    this.Age=data.user_profile.age;
                    this.Avatar=data.user_profile.avatar_url;
                })
                .catch (error=> {
                    console.log('an error');
                });
            },

            fetchWeather(){
                weatherurl = `https://comp6062.liamstewart.ca/weather-data?city=${this.city}&province=${this.province}&country=${this.country}`;
                fetch(weatherurl)
                .then(response =>{
                    if (response.ok){   
                        return response.json();
                    }
                    else {
                        console.log('an error has occured');
                    }
                })
                .then(data2 =>{
                    this.Temperature=data2.weather_data.temperature;
                    this.Wind=data2.weather_data.wind_speed;
                    this.description=data2.weather_data.weather_description;
                })
                .catch (error=> {
                    console.log('an error');
                });
            },

            fetchDictionary(){
                definationurl = `https://comp6062.liamstewart.ca/api/define?word=${this.word}`;
                fetch(definationurl)
                .then(response =>{
                    if (response.ok){   
                        return response.json();
                    }
                    else {
                        console.log('an error has occured');
                    }
                })
                .then(data =>{
                    console.log(data);
                    this.word=data.word;
                    this.phonetic=data.phonetic;
                    this.definition=data.definition;
                })
                .catch (error=> {
                    console.log('an error');
                });     
            },

    }
});

app.mount('#app');