'use strict';

$(document).ready(function(){
    $('#open_nav').on('click',function(){
        $('#navi').toggleClass('show');

        let src = $('#open_nav img').attr('src');
        console.log(src);
        if (src=='images/ham_open.svg') {
            $('#open_nav img').attr('src','images/ham_close.svg');
        } else if (src=='images/ham_close.svg') {
            $('#open_nav img').attr('src','images/ham_open.svg');
        }
    });//onclick
});//ready

$(document).ready(function(){
    $('.slider ul').slick(
        {
            dots:true,
            arrows:false,
        }
    );//slick
});//ready

