document.addEventListener("DOMContentLoaded", function() {
  mapboxgl.accessToken = 'pk.eyJ1IjoibmV3dHJhbCIsImEiOiJjazJrcDY4Y2gxMmg3M2JvazU4OXV6NHZqIn0.VO5GkvBq_PSJHvX7T8H9jQ';

  // Diccionario de traducción de países
  const countryTranslations = {
    'Afghanistan': 'Afganistán',
    'Albania': 'Albania',
    'Algeria': 'Argelia',
    'Angola': 'Angola',
    'Argentina': 'Argentina',
    'Armenia': 'Armenia',
    'Australia': 'Australia',
    'Austria': 'Austria',
    'Azerbaijan': 'Azerbaiyán',
    'Bahamas': 'Bahamas',
    'Bahrain': 'Baréin',
    'Bangladesh': 'Bangladés',
    'Barbados': 'Barbados',
    'Belarus': 'Bielorrusia',
    'Belgium': 'Bélgica',
    'Belize': 'Belice',
    'Benin': 'Benín',
    'Bhutan': 'Bután',
    'Bolivia (Plurinational State of)': 'Bolivia',
    'Bosnia and Herzegovina': 'Bosnia y Herzegovina',
    'Botswana': 'Botsuana',
    'Brazil': 'Brasil',
    'Brunei Darussalam': 'Brunéi',
    'Bulgaria': 'Bulgaria',
    'Burkina Faso': 'Burkina Faso',
    'Burundi': 'Burundi',
    'Cabo Verde': 'Cabo Verde',
    'Cambodia': 'Camboya',
    'Cameroon': 'Camerún',
    'Canada': 'Canadá',
    'Central African Republic': 'República Centroafricana',
    'Chad': 'Chad',
    'Chile': 'Chile',
    'China': 'China',
    'China, Hong Kong SAR': 'Hong Kong',
    'China, Macao SAR': 'Macao',
    'China, Taiwan Province of China': 'Taiwán',
    'Colombia': 'Colombia',
    'Comoros': 'Comoras',
    'Congo': 'Congo',
    'Costa Rica': 'Costa Rica',
    'Croatia': 'Croacia',
    'Cuba': 'Cuba',
    'Curaçao': 'Curazao',
    'Cyprus': 'Chipre',
    'Czechia': 'Chequia',
    'Côte d\'Ivoire': 'Costa de Marfil',
    'Dem. People\'s Republic of Korea': 'Corea del Norte',
    'Democratic Republic of the Congo': 'República Democrática del Congo',
    'Denmark': 'Dinamarca',
    'Djibouti': 'Yibuti',
    'Dominican Republic': 'República Dominicana',
    'Ecuador': 'Ecuador',
    'Egypt': 'Egipto',
    'El Salvador': 'El Salvador',
    'Equatorial Guinea': 'Guinea Ecuatorial',
    'Eritrea': 'Eritrea',
    'Estonia': 'Estonia',
    'Eswatini': 'Esuatini',
    'Ethiopia': 'Etiopía',
    'Fiji': 'Fiyi',
    'Finland': 'Finlandia',
    'France': 'Francia',
    'French Guiana': 'Guayana Francesa',
    'French Polynesia': 'Polinesia Francesa',
    'Gabon': 'Gabón',
    'Gambia': 'Gambia',
    'Georgia': 'Georgia',
    'Germany': 'Alemania',
    'Ghana': 'Ghana',
    'Gibraltar': 'Gibraltar',
    'Greece': 'Grecia',
    'Guatemala': 'Guatemala',
    'Guinea': 'Guinea',
    'Guinea-Bissau': 'Guinea-Bisáu',
    'Guyana': 'Guyana',
    'Haiti': 'Haití',
    'Honduras': 'Honduras',
    'Hungary': 'Hungría',
    'Iceland': 'Islandia',
    'India': 'India',
    'Indonesia': 'Indonesia',
    'Iran (Islamic Republic of)': 'Irán',
    'Iraq': 'Irak',
    'Ireland': 'Irlanda',
    'Israel': 'Israel',
    'Italy': 'Italia',
    'Jamaica': 'Jamaica',
    'Japan': 'Japón',
    'Jersey': 'Jersey',
    'Jordan': 'Jordania',
    'Kazakhstan': 'Kazajistán',
    'Kenya': 'Kenia',
    'Kosovo (under UNSC res. 1244)': 'Kosovo',
    'Kuwait': 'Kuwait',
    'Kyrgyzstan': 'Kirguistán',
    'Lao People\'s Democratic Republic': 'Laos',
    'Latvia': 'Letonia',
    'Lebanon': 'Líbano',
    'Lesotho': 'Lesoto',
    'Liberia': 'Liberia',
    'Libya': 'Libia',
    'Lithuania': 'Lituania',
    'Luxembourg': 'Luxemburgo',
    'Madagascar': 'Madagascar',
    'Malawi': 'Malaui',
    'Malaysia': 'Malasia',
    'Maldives': 'Maldivas',
    'Mali': 'Malí',
    'Malta': 'Malta',
    'Martinique': 'Martinica',
    'Mauritania': 'Mauritania',
    'Mauritius': 'Mauricio',
    'Mayotte': 'Mayotte',
    'Mexico': 'México',
    'Monaco': 'Mónaco',
    'Mongolia': 'Mongolia',
    'Montenegro': 'Montenegro',
    'Morocco': 'Marruecos',
    'Mozambique': 'Mozambique',
    'Myanmar': 'Birmania',
    'Namibia': 'Namibia',
    'Nepal': 'Nepal',
    'Netherlands': 'Países Bajos',
    'New Caledonia': 'Nueva Caledonia',
    'New Zealand': 'Nueva Zelanda',
    'Nicaragua': 'Nicaragua',
    'Niger': 'Níger',
    'Nigeria': 'Nigeria',
    'North Macedonia': 'Macedonia del Norte',
    'Norway': 'Noruega',
    'Oman': 'Omán',
    'Pakistan': 'Pakistán',
    'Panama': 'Panamá',
    'Papua New Guinea': 'Papúa Nueva Guinea',
    'Paraguay': 'Paraguay',
    'Peru': 'Perú',
    'Philippines': 'Filipinas',
    'Poland': 'Polonia',
    'Portugal': 'Portugal',
    'Puerto Rico': 'Puerto Rico',
    'Qatar': 'Catar',
    'Republic of Korea': 'Corea del Sur',
    'Republic of Moldova': 'Moldavia',
    'Romania': 'Rumania',
    'Russian Federation': 'Rusia',
    'Rwanda': 'Ruanda',
    'Réunion': 'Reunión',
    'Sao Tome and Principe': 'Santo Tomé y Príncipe',
    'Saudi Arabia': 'Arabia Saudita',
    'Senegal': 'Senegal',
    'Serbia': 'Serbia',
    'Sierra Leone': 'Sierra Leona',
    'Singapore': 'Singapur',
    'Slovakia': 'Eslovaquia',
    'Slovenia': 'Eslovenia',
    'Solomon Islands': 'Islas Salomón',
    'Somalia': 'Somalia',
    'South Africa': 'Sudáfrica',
    'South Sudan': 'Sudán del Sur',
    'Spain': 'España',
    'Sri Lanka': 'Sri Lanka',
    'State of Palestine': 'Palestina',
    'Sudan': 'Sudán',
    'Suriname': 'Surinam',
    'Sweden': 'Suecia',
    'Switzerland': 'Suiza',
    'Syrian Arab Republic': 'Siria',
    'Tajikistan': 'Tayikistán',
    'Thailand': 'Tailandia',
    'Timor-Leste': 'Timor Oriental',
    'Togo': 'Togo',
    'Trinidad and Tobago': 'Trinidad y Tobago',
    'Tunisia': 'Túnez',
    'Turkmenistan': 'Turkmenistán',
    'Türkiye': 'Turquía',
    'Uganda': 'Uganda',
    'Ukraine': 'Ucrania',
    'United Arab Emirates': 'Emiratos Árabes Unidos',
    'United Kingdom': 'Reino Unido',
    'United Republic of Tanzania': 'Tanzania',
    'United States of America': 'Estados Unidos',
    'Uruguay': 'Uruguay',
    'Uzbekistan': 'Uzbekistán',
    'Vanuatu': 'Vanuatu',
    'Venezuela (Bolivarian Republic of)': 'Venezuela',
    'Viet Nam': 'Vietnam',
    'Western Sahara': 'Sáhara Occidental',
    'Yemen': 'Yemen',
    'Zambia': 'Zambia',
    'Zimbabwe': 'Zimbabue'
  };

  const map = new mapboxgl.Map({
    container: 'map',
    style: 'mapbox://styles/newtral/cmfcdokcl006f01sd20984lhq',
    center: [-3.7038, 40.4168],
    zoom: 5,
    minZoom: 4
  });

  map.on('load', function() {
    // Añadir la fuente del tileset de puntos
    map.addSource('ciudades_onu', {
      type: 'vector',
      url: 'mapbox://newtral.6di11m8z'
    });

    // Probar con diferentes nombres posibles de source-layer
    const possibleLayerNames = [
      'geodata_ciudades_onu-ancz2d',
      'ciudades_onu',
      'default',
      'geodata_ciudades_onu'
    ];

    let workingLayerId = null;

    possibleLayerNames.forEach((layerName, index) => {
      try {
        const layerId = `test-layer-${index}`;
        map.addLayer({
          id: layerId,
          type: 'circle',
          source: 'ciudades_onu',
          'source-layer': layerName,
          paint: {
            'circle-radius': [
              'interpolate',
              ['linear'],
              ['get', '2025'],
              0, 4,
              1000, 6,
              5000, 10,
              10000, 14,
              20000, 18,
              40000, 24
            ],
            'circle-color': '#01f3b3',
            'circle-stroke-width': [
              'case',
              ['==', ['get', 'Capital'], 1],
              4,
              2
            ],
            'circle-stroke-color': [
              'case',
              ['==', ['get', 'Capital'], 1],
              '#000000',
              '#ffffff'
            ],
            'circle-opacity': 0.8
          }
        });
        console.log(`✅ Layer ${layerName} added successfully`);
        if (!workingLayerId) {
          workingLayerId = layerId;
        }
      } catch (e) {
        console.error(`❌ Failed to add layer ${layerName}:`, e.message);
      }
    });

    // Popup para los puntos
    const popup = new mapboxgl.Popup({ 
      closeButton: true, 
      closeOnClick: true,
      maxWidth: '650px'
    });

    let currentChart = null;

    // Añadir eventos de click a todas las capas de prueba
    possibleLayerNames.forEach((layerName, index) => {
      const layerId = `test-layer-${index}`;
      
      map.on('click', layerId, function(e) {
        if (!e.features || e.features.length === 0) return;
        
        const feature = e.features[0];
        const props = feature.properties;
        
        // Destruir el gráfico anterior si existe
        if (currentChart) {
          currentChart.destroy();
          currentChart = null;
        }

        // Extraer datos de años
        const years = [];
        const values = [];
        
        for (let year = 1975; year <= 2050; year++) {
          const value = props[year.toString()];
          if (value !== undefined && value !== null && value !== '') {
            years.push(year);
            values.push(parseFloat(value) * 1000);
          }
        }

        // Calcular min y max con un rango mínimo garantizado
        const minValue = Math.min(...values);
        const maxValue = Math.max(...values);
        const actualRange = maxValue - minValue;
        
        const minRange = maxValue * 0.4;
        const range = Math.max(actualRange, minRange);
        
        const center = (minValue + maxValue) / 2;
        let yMin = Math.max(0, center - range / 2);
        let yMax = center + range / 2;

        // Calcular un step size uniforme basado en el rango
        const rawRange = yMax - yMin;
        const magnitude = Math.pow(10, Math.floor(Math.log10(rawRange)));
        let stepSize;
        
        // Determinar un buen step size
        if (rawRange / magnitude < 2) {
          stepSize = magnitude / 4;
        } else if (rawRange / magnitude < 5) {
          stepSize = magnitude / 2;
        } else {
          stepSize = magnitude;
        }
        
        // Redondear los límites al step size
        yMin = Math.floor(yMin / stepSize) * stepSize;
        yMax = Math.ceil(yMax / stepSize) * stepSize;

        const canvasId = 'chart-' + Math.random().toString(36).substr(2, 9);
        
        // Obtener datos de la ciudad
        const cityName = props.City_Name || props.city_name || props.CITY_NAME || 'Ciudad';
        const countryEnglish = props.Location || props.location || props.LOCATION || '';
        const country = countryTranslations[countryEnglish] || countryEnglish;
        
        // Obtener rankings
        const rank1975 = props.Top1975 || '-';
        const rank2025 = props.Top2025 || '-';
        const rank2050 = props.Top2050 || '-';
        
        popup
          .setLngLat(e.lngLat)
          .setHTML(`
            <div class="popup-container" style="padding: 18px; max-width: 620px;">
              <div class="popup-header" style="margin-bottom: 16px;">
                <div style="font-size: 20px; font-weight: 700; color: #1a1a1a; margin-bottom: 4px;">
                  ${cityName}
                </div>
                ${country ? `<div style="font-size: 13px; color: #666;">${country}</div>` : ''}
              </div>
              
              <div style="margin-bottom: 16px;">
                <div style="text-align: center; font-size: 12px; font-weight: 600; color: #666; margin-bottom: 10px; text-transform: uppercase; letter-spacing: 0.5px;">
                  Ranking ciudad más poblada del mundo
                </div>
                <div style="display: flex; gap: 12px; padding: 12px; background: #f8f9fa; border-radius: 8px;">
                  <div style="flex: 1; text-align: center;">
                    <div style="font-size: 11px; color: #666; margin-bottom: 4px;">
                      1975
                    </div>
                    <div style="font-size: 20px; font-weight: 700; color: #01f3b3;">
                      ${rank1975}
                    </div>
                  </div>
                  <div style="flex: 1; text-align: center; border-left: 1px solid #ddd; border-right: 1px solid #ddd;">
                    <div style="font-size: 11px; color: #666; margin-bottom: 4px;">
                      2025
                    </div>
                    <div style="font-size: 20px; font-weight: 700; color: #01f3b3;">
                      ${rank2025}
                    </div>
                  </div>
                  <div style="flex: 1; text-align: center;">
                    <div style="font-size: 11px; color: #666; margin-bottom: 4px;">
                      2050
                    </div>
                    <div style="font-size: 20px; font-weight: 700; color: #01f3b3;">
                      ${rank2050}
                    </div>
                  </div>
                </div>
              </div>
              
              <div class="popup-body">
                <div style="text-align: center; margin-bottom: 8px;">
                  <div style="font-size: 15px; font-weight: bold; margin-bottom: 4px;">
                    Evolución de población 1975-2050*
                  </div>
                  <div style="font-size: 10px; color: #888; font-style: italic;">
                    *A partir de 2026 son proyecciones
                  </div>
                </div>
                <div style="width: 100%; height: 320px; position: relative;">
                  <canvas id="${canvasId}"></canvas>
                </div>
              </div>
            </div>
          `)
          .addTo(map);

        // Crear el gráfico
        setTimeout(() => {
          const ctx = document.getElementById(canvasId);
          if (ctx && years.length > 0) {
            currentChart = new Chart(ctx, {
              type: 'line',
              data: {
                labels: years,
                datasets: [{
                  label: 'Población',
                  data: values,
                  borderColor: '#01f3b3',
                  backgroundColor: 'rgba(1, 243, 179, 0.1)',
                  borderWidth: 3,
                  pointRadius: 0,
                  pointHoverRadius: 5,
                  pointHoverBackgroundColor: '#01f3b3',
                  tension: 0.4,
                  fill: false,
                  segment: {
                    borderDash: ctx => {
                      const index = ctx.p0DataIndex;
                      const year = years[index + 1];
                      return year >= 2026 ? [8, 4] : undefined;
                    }
                  }
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: {
                  mode: 'index',
                  intersect: false
                },
                plugins: {
                  legend: {
                    display: false
                  },
                  title: {
                    display: false
                  },
                  tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12,
                    titleFont: {
                      size: 13,
                      weight: 'bold'
                    },
                    bodyFont: {
                      size: 13
                    },
                    displayColors: false,
                    callbacks: {
                      title: function(context) {
                        const year = years[context[0].dataIndex];
                        return year >= 2026 ? year + ' (proyección)' : year;
                      },
                      label: function(context) {
                        const value = context.parsed.y;
                        let formatted;
                        
                        if (value >= 1000000) {
                          formatted = (value / 1000000).toFixed(2).replace('.', ',') + ' millones de habitantes';
                        } else if (value >= 1000) {
                          formatted = Math.round(value / 1000).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' mil habitantes';
                        } else {
                          formatted = value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' habitantes';
                        }
                        
                        return formatted;
                      }
                    }
                  }
                },
                scales: {
                  y: {
                    min: yMin,
                    max: yMax,
                    ticks: {
                      stepSize: stepSize,
                      callback: function(value) {
                        if (value >= 1000000) {
                          return (value / 1000000).toFixed(1) + 'M';
                        }
                        return (value / 1000).toFixed(0) + 'k';
                      },
                      font: {
                        size: 11
                      }
                    },
                    grid: {
                      color: 'rgba(0, 0, 0, 0.05)'
                    }
                  },
                  x: {
                    type: 'linear',
                    min: 1975,
                    max: 2050,
                    ticks: {
                      stepSize: 5,
                      callback: function(value) {
                        return value;
                      },
                      font: {
                        size: 11
                      }
                    },
                    grid: {
                      color: 'rgba(0, 0, 0, 0.05)'
                    }
                  }
                }
              }
            });
          }
        }, 50);
      });

      // Cambiar cursor
      map.on('mouseenter', layerId, function() {
        map.getCanvas().style.cursor = 'pointer';
      });

      map.on('mouseleave', layerId, function() {
        map.getCanvas().style.cursor = '';
      });
    });

    // Destruir el gráfico cuando se cierre el popup
    popup.on('close', function() {
      if (currentChart) {
        currentChart.destroy();
        currentChart = null;
      }
    });

    // Geocoder
    const geocoder = new MapboxGeocoder({ 
      accessToken: mapboxgl.accessToken,
      mapboxgl: mapboxgl,
      placeholder: "   Buscar ubicación...",
      marker: false,
      flyTo: { zoom: 8, speed: 0.5, curve: 2 }
    });

    document.getElementById("geocoder-container").appendChild(geocoder.onAdd(map));
  });
});