var dataevent = '';
(function () {

    console.log('Script started.');

    function getURLParameter(name) {
        var paramValue = decodeURI(
            (RegExp(name + '=' + '(.+?)(&|$)').exec(location.search)||[,null])[1]
        );
        console.log('URL Parameter:', name, '=', paramValue);
        return paramValue;
    }
    
    var a = getURLParameter("st");
    console.log('Value of "st" URL parameter:', a);

    const queryString = window.location.search;
    console.log('Current Query String:', queryString);
   
    var head = document.head;
    var link = document.createElement('link')
    link.type = 'text/css';
    link.rel = 'stylesheet';
    link.href = "https://halfstaff.org/widgets/us-half-staff-flags.css";
    head.appendChild(link);
    console.log('CSS link appended to head:', link.href);

    if (typeof moment === "undefined") {
        console.log('moment.js not found, loading it now.');
        var momentjs = document.createElement('script');
        momentjs.src = "https://cdnjs.cloudflare.com/ajax/libs/moment.js/2.18.1/moment.min.js";
        document.head.appendChild(momentjs);
    }

    if (!window.goToHalfstaff) {
        window.goToHalfstaff = function () {
            console.log('Opening halfstaff.org widget in new tab.');
            window.open("https://halfstaff.org/widget/", "_blank");
        };
    }

    var widgetRendered = false;

    function loadMomentAndProceed() {
        if (typeof moment === "undefined") {
            console.log('Waiting for moment.js to load...');
            setTimeout(loadMomentAndProceed, 500);
        }
        else {
            if (!widgetRendered) {
                console.log('Rendering the widget...');
                var size = "half"; // Consider logging this if it's dynamic
                var widgets = document.getElementsByClassName("halfstaffwidget_container");
                var dt = moment().format("MMM. D, YYYY");
                var tm = moment().format("hh:mm a");
                for(var i = 0; i < widgets.length; i++) {
                    console.log('Updating widget', i, 'with date:', dt, 'and time:', tm);
                    widgets[i].innerHTML = "<a href='https://halfstaff.org/widget/'><div class='halfstaffwidget_time'>" + tm + "</div>"
                        + "<div class='halfstaffwidget_date'>" + dt + "</div>"
                        + "<div class='halfstaffwidget_message'>"+dataevent+"</div>"
                        + "<div class='halfstaffwidget_linkdiv'></div></a>";
                }
                widgetRendered = true;
                console.log('Widget rendered successfully.');
            }
        }
    }

    loadMomentAndProceed();

})();
