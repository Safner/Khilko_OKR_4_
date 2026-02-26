const countriesAndCities = {
    "Беларусь": ["Минск", "Могилев", "Гродно"],
    "Росисия": ["Моксва", "СПБ", "Ростов"],
    "Япония": ["Токио", "Киото", "Осака"]
};

function getAllCities(data) {
    return Object.values(data).flat().join(', ');
}

console.log(getAllCities(countriesAndCities));