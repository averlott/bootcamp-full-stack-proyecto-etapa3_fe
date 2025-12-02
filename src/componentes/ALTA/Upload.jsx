import './Upload.css'

import servicioUpload from '../../servicios/upload'
import { useState } from 'react'

export function UploadImage(props) {
    const { setearValor } = props

    const [porcentaje, setPorcentaje] = useState(0)
    //const [urlFile, setUrlFile] = useState('')

    /*
    const dragEnter = e => {
        e.preventDefault()
        console.log('dragEnter')
    }

    const dragLeave = e => {
        e.preventDefault()
        console.log('dragLeave')
    }

    const dragOver = e => {
        e.preventDefault()
        console.log('dragOver')
    }

    const drop = e => {
        e.preventDefault()
        //console.log('drop')

        //console.log(e)
        const archivo = e.dataTransfer.files[0]
        console.log('drop', archivo)
        enviar(archivo)
    }        
    */

    const change = e => {
        //console.log(e)

        const archivo = e.target.files[0]
        console.log('input', archivo)
        enviar(archivo)
    }

    const enviar = archivo => {
        if(archivo.type.includes('image/')) {
            const formdata = new FormData()
            formdata.append('archivo', archivo)

            servicioUpload.enviarFormDataAjax(formdata, porcentaje => {
                //console.log(porcentaje)
                setPorcentaje(porcentaje)
            }, urlFile => {
                //console.log(urlFile)
                //setUrlFile(urlFile)
                setearValor(urlFile)
            })
        }
        else console.error('El archivo a enviar no es una imágen válida')        
    }

    return (
        <div className="uploadImage">
            <input type="file" id="archivo" onChange={change} />
            <div id="file">
            <label htmlFor="archivo">Seleccionar Archivo</label>
                { porcentaje > 0 && 
                    <>
                        <progress max="100" value={porcentaje}></progress> 
                        <span>{porcentaje}%</span>
                    </> 
                }
            </div>
            {/*/ 
            <div 
                id="drop"
                onDragEnter={dragEnter}
                onDragLeave={dragLeave}
                onDragOver={dragOver}
                onDrop={drop}
            >
                { porcentaje > 0 && 
                    <>
                        <progress max="100" value={porcentaje}></progress> 
                        <span>{porcentaje}%</span>
                    </> 
                }
                { porcentaje > 0
                    ? ( urlFile? <img src={urlFile} alt="" /> : <></>)
                    : <label htmlFor="archivo">Drag And Drop & Click</label>
                }
            </div>
            */}
        </div>
    )
}