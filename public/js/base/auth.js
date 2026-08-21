$('#form-base').on('submit', (event) => {
    event.preventDefault()

    const formData = new FormData()
    const url = '/admin/base-identifier'

    formData.append('identifier', document.getElementById('form-base-identifier').value)

    $.ajax({
        url: url,
        method: 'POST',
        data: formData,
        contentType: false,
        processData: false,
        success: (data) => {
            //Lógica aqui
        },
        error: (err) => {
            console.error('Erro ao tentar solicitar resposta na rota ' + url)
            console.error(err)

            AIResponse('Falha ao tentar comunicar com o servidor')
        }
    })
})

function AIResponse(text){
    const speechSynthesis = window.speechSynthesis
    const utterance = new SpeechSynthesisUtterance(text)

    utterance.lang = 'pt-BR'
    utterance.rate = 1.8
    utterance.pitch = 0,
    utterance.volume = 1

    speechSynthesis.speak(utterance)
}