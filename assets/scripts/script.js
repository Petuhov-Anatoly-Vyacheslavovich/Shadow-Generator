// Скрытие кнопок экспорта файлов изначально
document.getElementById('export-btn').style.display = 'none'
document.getElementById('export-btn-text').style.display = 'none'

// Генерация тени блока
function generateBoxShadow() {
	let shadowCount = parseInt(document.getElementById('shadow-count').value)
	let shadows = []

	for (let i = 0; i < shadowCount; i++) {
		let horizontal = document.getElementById('horizontal').value + 'px'
		let vertical = document.getElementById('vertical').value + 'px'
		let blur = document.getElementById('blur').value + 'px'
		let spread = document.getElementById('spread').value + 'px'
		let opacity = parseFloat(document.getElementById('opacity').value)
		let color = document.getElementById('color').value

		// Преобразование HEX-цвета в RGBA
		color = `rgba(${parseInt(color.slice(-6, -4), 16)}, ${parseInt(
			color.slice(-4, -2),
			16
		)}, ${parseInt(color.slice(-2), 16)}, ${opacity})`

		shadows.push(`${horizontal} ${vertical} ${blur} ${spread} ${color}`)
	}

	// Основная строка box-shadow
	const baseOutput = shadows.join(', ')

	// Строки с префиксами
	const prefixedStyles = `
      box-shadow: ${baseOutput};
      -webkit-box-shadow: ${baseOutput};
      -moz-box-shadow: ${baseOutput};
  `.trim()

	// Применение стилей
	document.documentElement.style.setProperty('--box-shadow-value', baseOutput) // Основные стили для живого предпросмотра
	document.getElementById('output-box').innerHTML = prefixedStyles // Полный CSS-код для вывода

	// Показываем кнопку копирования
	document.getElementById('copy-btn').style.display = ''
}

// Генерация тени текста
function generateTextShadow() {
	let shadowCount = parseInt(document.getElementById('shadow-count-txt').value)
	let shadows = []

	for (let i = 0; i < shadowCount; i++) {
		let horizontal = document.getElementById('horizontal-txt').value + 'px'
		let vertical = document.getElementById('vertical-txt').value + 'px'
		let blur = document.getElementById('blur-txt').value + 'px'
		let opacity = parseFloat(document.getElementById('opacity-txt').value)
		let color = document.getElementById('color-txt').value

		// Преобразование HEX-цвета в RGBA
		color = `rgba(${parseInt(color.slice(-6, -4), 16)}, ${parseInt(
			color.slice(-4, -2),
			16
		)}, ${parseInt(color.slice(-2), 16)}, ${opacity})`

		shadows.push(`${horizontal} ${vertical} ${blur} ${color}`)
	}

	// Основная строка text-shadow
	const baseOutput = shadows.join(', ')

	// Строки с префиксами
	const prefixedStyles = `
      text-shadow: ${baseOutput};
      -webkit-text-shadow: ${baseOutput};
      -moz-text-shadow: ${baseOutput};
  `.trim()

	// Применение стилей
	document.documentElement.style.setProperty('--text-shadow-value', baseOutput) // Основные стили для живого предпросмотра
	document.getElementById('output-text').innerHTML = prefixedStyles // Полный CSS-код для вывода

	// Показываем кнопку копирования
	document.getElementById('copy-btn-text').style.display = ''
}

// Копирование результата в буфер обмена
function copyToClipboard(id) {
	var range = document.createRange()
	range.selectNode(document.getElementById(id))
	window.getSelection().removeAllRanges()
	window.getSelection().addRange(range)
	try {
		document.execCommand('copy')
		Swal.fire({
			icon: 'success',
			title: 'Скопировано!',
			toast: true,
			position: 'top-end',
			timer: 1500,
			showConfirmButton: false,
		})
	} catch (err) {
		alert('Невозможно скопировать.')
	}
	window.getSelection().removeAllRanges()
}

// Экспорт тени в файл
function exportToFile(id) {
    let element = document.getElementById(id);
    if (!element.innerHTML.trim()) return;

    Swal.fire({
        title: 'Введите название файла:',
        input: 'text',
        background: 'linear-gradient(135deg, #DEF6FF 0%, #FFFFFF 100%)', // Непрозрачный градиент
        confirmButtonColor: '#4CAF50', // Цвет кнопки подтверждения (зеленый)
        preConfirm: fileName => {
            if (!fileName) throw new Error('Название файла обязательно');
            
            // Создание и скачивание файла CSS
            let blob = new Blob([element.innerHTML], {type: 'text/css'});
            let link = document.createElement('a');
            link.href = URL.createObjectURL(blob);
            link.download = fileName + '.css';
            link.click();
            URL.revokeObjectURL(link.href);        
        },
        allowOutsideClick: false,
        showCloseButton: true,   // Показываем кнопку закрытия
    }).then(result => {
        if (result.isConfirmed) {
            Swal.fire({
                icon: 'success',
                title: 'Файл сохранён!',
                toast: true,
                position: 'top-end',
                timer: 1500,
                showConfirmButton: false,
            });
        }
    });
}

// Переключение генераторов теней
function showGenerator(mode) {
	localStorage.setItem('currentMode', mode) // Сохранение текущего режима
	if (mode === 'box') {
		document.getElementById('box-shadow-generator').style.display = 'block'
		document.getElementById('text-shadow-generator').style.display = 'none'
	} else if (mode === 'text') {
		document.getElementById('box-shadow-generator').style.display = 'none'
		document.getElementById('text-shadow-generator').style.display = 'block'
	}
}

window.onload = () => {
	const savedMode = localStorage.getItem('currentMode')
	if (savedMode && savedMode !== '') {
		showGenerator(savedMode)
	} else {
		showGenerator('box')
	}
}

// Отображение кнопки "Экспорт файла" после копирования
function showExportButton() {
	const mode = localStorage.getItem('currentMode')
	if (mode === 'box') {
		document.getElementById('export-btn').style.display = ''
	} else if (mode === 'text') {
		document.getElementById('export-btn-text').style.display = ''
	}
}
