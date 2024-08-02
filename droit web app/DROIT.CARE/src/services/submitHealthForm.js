import { addHealthFormDetailApi } from "./apiUrlConstants";

function SubmitHealthForm(items){
    return fetch(addHealthFormDetailApi, {
        method: 'POST',
        body: JSON.stringify(items),
        headers: {
            'Content-Type': 'application/json'
        }
    })
    .then(response => response.json())
    .then(data => {
        console.log(data);
        return data;
    })
    .catch((error) => {
        alert('Error:', error);
    });
}

export default SubmitHealthForm;