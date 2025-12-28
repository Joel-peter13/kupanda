

$('.produto-slider').owlCarousel({
	loop:true,
	nav:true,
	margin:15,
	items:4,
	autoplay:true,
	responsive:{
		0:{
			items:1,
			center:true, 
			nav:true
		},
		550:{
			items:2,
		},
		700:{
			items:3
		},
		1000:{
			items:5
		}
	}
	
});

$('.testemunhas').owlCarousel({
	loop:true,
	nav:true,
	margin:20,
	autoplay:true,
	Timeout: 8000,
	responsive:{
		0:{
			items:1
		},
		600:{
			items:3
		},
		1000:{
			items:4
		}
	}
	
});

$('.colaboradores-slider').owlCarousel({
	loop:true,
	nav:false,
	dots:false,
	items:4,
	autoplay:true,
	responsive:{
		0:{
			items:4, 
			nav:true
		},
		550:{
			items:5
		},
		1000:{
			items:6
		}
	}
	
});