
const production = import.meta.env.MODE == 'production'
const url = production? '/api/upload/' : 'http://localhost:8080/api/upload/'

/*
const url = import.meta.env.VITE_API_UPLOAD;
*/

function enviarFormDataAjax(formdata, progress, urlFile) {
    let porcentaje = 0

    const xhr = new XMLHttpRequest()
    xhr.open('post', url)

    xhr.addEventListener('load', () => {
        if(xhr.status == 200) {
            // para la prueba desde pruebaUpload
            const rta = JSON.parse(xhr.response)
            //console.log(rta)
            //const urlFoto = rta.urlFile
            //console.log(urlFile)

            if(typeof urlFile == 'function') urlFile(rta.urlFile)
        }
        else {
            console.error('Error al enviar el archivo', xhr.status)
        }
    })
    xhr.addEventListener('error', e => {
        console.error('Error en la comunicación al enviar el archivo', e)
    })
    xhr.upload.addEventListener('progress', e => {
        //console.log(e)
        if(e.lengthComputable) {
            porcentaje = parseInt((e.loaded * 100) / e.total)
            //console.log(porcentaje + '%')
            if(typeof progress == 'function') progress(porcentaje)
        }
    })

    xhr.send(formdata)
}

export default {
    enviarFormDataAjax    
}