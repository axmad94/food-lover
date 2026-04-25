'use strict'

import tabs from './modules/tabs.js'
import loader from './modules/loader.js'
import timer from './modules/timer.js'
import modal, { poenModal } from './modules/modal.js'
import classCard from './modules/class.js'
import forms from './modules/forms.js'
import silder from './modules/slider.js'

window.addEventListener('DOMContentLoaded', () => {
	const modalTimerId = setTimeout(
		() => openModal('.modal__content', '.modal', modalTimerId),
		5000,
	)
	tabs('.tabheader__item', '.tab_content', '.tabheader__items')
	loader('.loader-wrapper')
	timer('2027-02-01', '.timer')
	modal('[data-modal]', '.modal', '.modal__content', modalTimerId)
	classCard('.offers-items', '.modal', '.modal__content')
	forms('form', modalTimerId)
	silder()
})
