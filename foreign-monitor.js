// Select the visible donation list without relying on changing screen IDs.
function fmFindDonationIframe() {
    const frames = document.querySelectorAll(
        'iframe[id*="_app-donations"], iframe[src*="apps/app-donations"]'
    );

    for (const iframe of frames) {
        try {
            const rect = iframe.getBoundingClientRect();
            const style = window.getComputedStyle(iframe);
            if (!rect.width || !rect.height ||
                style.visibility === 'hidden' || style.visibility === 'collapse') {
                continue;
            }

            const doc = iframe.contentDocument || iframe.contentWindow?.document;
            if (doc?.querySelector('#record_list')) {
                return iframe;
            }
        } catch {
            // Skip inaccessible or navigating frames; the next scan will retry.
        }
    }

    return null;
}

(function () {
	console.log('SCRIPT BASLADI');

	if (window.__countryDetector) {
		clearInterval(window.__countryDetector);
	}
	let monitorCollapsed = false;

	const countries = {
		// Europe
		'30': { code: 'GR', name: 'Yunanistan' },
		'31': { code: 'NL', name: 'Hollanda' },
		'32': { code: 'BE', name: 'Belçika' },
		'33': { code: 'FR', name: 'Fransa' },
		'34': { code: 'ES', name: 'İspanya' },
		'36': { code: 'HU', name: 'Macaristan' },
		'39': { code: 'IT', name: 'İtalya' },
		'40': { code: 'RO', name: 'Romanya' },
		'41': { code: 'CH', name: 'İsviçre' },
		'43': { code: 'AT', name: 'Avusturya' },
		'44': { code: 'GB', name: 'Birleşik Krallık' },
		'45': { code: 'DK', name: 'Danimarka' },
		'46': { code: 'SE', name: 'İsveç' },
		'47': { code: 'NO', name: 'Norveç' },
		'48': { code: 'PL', name: 'Polonya' },
		'49': { code: 'DE', name: 'Almanya' },
		'351': { code: 'PT', name: 'Portekiz' },
		'352': { code: 'LU', name: 'Lüksemburg' },
		'353': { code: 'IE', name: 'İrlanda' },
		'354': { code: 'IS', name: 'İzlanda' },
		'355': { code: 'AL', name: 'Arnavutluk' },
		'356': { code: 'MT', name: 'Malta' },
		'357': { code: 'CY', name: 'Kıbrıs' },
		'358': { code: 'FI', name: 'Finlandiya' },
		'359': { code: 'BG', name: 'Bulgaristan' },
		'370': { code: 'LT', name: 'Litvanya' },
		'371': { code: 'LV', name: 'Letonya' },
		'372': { code: 'EE', name: 'Estonya' },
		'373': { code: 'MD', name: 'Moldova' },
		'374': { code: 'AM', name: 'Ermenistan' },
		'375': { code: 'BY', name: 'Belarus' },
		'376': { code: 'AD', name: 'Andorra' },
		'377': { code: 'MC', name: 'Monako' },
		'378': { code: 'SM', name: 'San Marino' },
		'380': { code: 'UA', name: 'Ukrayna' },
		'381': { code: 'RS', name: 'Sırbistan' },
		'382': { code: 'ME', name: 'Karadağ' },
		'383': { code: 'XK', name: 'Kosova' },
		'385': { code: 'HR', name: 'Hırvatistan' },
		'386': { code: 'SI', name: 'Slovenya' },
		'387': { code: 'BA', name: 'Bosna Hersek' },
		'389': { code: 'MK', name: 'Kuzey Makedonya' },
		'420': { code: 'CZ', name: 'Çekya' },
		'421': { code: 'SK', name: 'Slovakya' },
		'423': { code: 'LI', name: 'Lihtenştayn' },

		// North America
		'1': { code: 'US', name: 'Amerika Birleşik Devletleri' },
		'1242': { code: 'BS', name: 'Bahamalar' },
		'1246': { code: 'BB', name: 'Barbados' },
		'1264': { code: 'AI', name: 'Anguilla' },
		'1268': { code: 'AG', name: 'Antigua ve Barbuda' },
		'1284': { code: 'VG', name: 'Britanya Virjin Adaları' },
		'1345': { code: 'KY', name: 'Cayman Adaları' },
		'1473': { code: 'GD', name: 'Grenada' },
		'1649': { code: 'TC', name: 'Turks ve Caicos' },
		'1664': { code: 'MS', name: 'Montserrat' },
		'1670': { code: 'MP', name: 'Kuzey Mariana Adaları' },
		'1671': { code: 'GU', name: 'Guam' },
		'1684': { code: 'AS', name: 'Amerikan Samoası' },
		'1758': { code: 'LC', name: 'Saint Lucia' },
		'1767': { code: 'DM', name: 'Dominika' },
		'1784': { code: 'VC', name: 'Saint Vincent ve Grenadinler' },
		'1787': { code: 'PR', name: 'Porto Riko' },
		'1809': { code: 'DO', name: 'Dominik Cumhuriyeti' },
		'1868': { code: 'TT', name: 'Trinidad ve Tobago' },
		'1869': { code: 'KN', name: 'Saint Kitts ve Nevis' },
		'1876': { code: 'JM', name: 'Jamaika' },

		// South America
		'51': { code: 'PE', name: 'Peru' },
		'52': { code: 'MX', name: 'Meksika' },
		'53': { code: 'CU', name: 'Küba' },
		'54': { code: 'AR', name: 'Arjantin' },
		'55': { code: 'BR', name: 'Brezilya' },
		'56': { code: 'CL', name: 'Şili' },
		'57': { code: 'CO', name: 'Kolombiya' },
		'58': { code: 'VE', name: 'Venezuela' },
		'591': { code: 'BO', name: 'Bolivya' },
		'592': { code: 'GY', name: 'Guyana' },
		'593': { code: 'EC', name: 'Ekvador' },
		'594': { code: 'GF', name: 'Fransız Guyanası' },
		'595': { code: 'PY', name: 'Paraguay' },
		'597': { code: 'SR', name: 'Surinam' },
		'598': { code: 'UY', name: 'Uruguay' },

		// Asia
		'60': { code: 'MY', name: 'Malezya' },
		'61': { code: 'AU', name: 'Avustralya' },
		'62': { code: 'ID', name: 'Endonezya' },
		'63': { code: 'PH', name: 'Filipinler' },
		'64': { code: 'NZ', name: 'Yeni Zelanda' },
		'65': { code: 'SG', name: 'Singapur' },
		'66': { code: 'TH', name: 'Tayland' },
		'81': { code: 'JP', name: 'Japonya' },
		'82': { code: 'KR', name: 'Güney Kore' },
		'84': { code: 'VN', name: 'Vietnam' },
		'86': { code: 'CN', name: 'Çin' },
		'91': { code: 'IN', name: 'Hindistan' },
		'92': { code: 'PK', name: 'Pakistan' },
		'93': { code: 'AF', name: 'Afganistan' },
		'94': { code: 'LK', name: 'Sri Lanka' },
		'95': { code: 'MM', name: 'Myanmar' },
		'98': { code: 'IR', name: 'İran' },

		// Middle East
		'961': { code: 'LB', name: 'Lübnan' },
		'962': { code: 'JO', name: 'Ürdün' },
		'963': { code: 'SY', name: 'Suriye' },
		'964': { code: 'IQ', name: 'Irak' },
		'965': { code: 'KW', name: 'Kuveyt' },
		'966': { code: 'SA', name: 'Suudi Arabistan' },
		'967': { code: 'YE', name: 'Yemen' },
		'968': { code: 'OM', name: 'Umman' },
		'970': { code: 'PS', name: 'Filistin' },
		'971': { code: 'AE', name: 'Birleşik Arap Emirlikleri' },
		'972': { code: 'IL', name: 'İsrail' },
		'973': { code: 'BH', name: 'Bahreyn' },
		'974': { code: 'QA', name: 'Katar' },

		// Africa
		'20': { code: 'EG', name: 'Mısır' },
		'212': { code: 'MA', name: 'Fas' },
		'213': { code: 'DZ', name: 'Cezayir' },
		'216': { code: 'TN', name: 'Tunus' },
		'218': { code: 'LY', name: 'Libya' },
		'220': { code: 'GM', name: 'Gambiya' },
		'221': { code: 'SN', name: 'Senegal' },
		'222': { code: 'MR', name: 'Moritanya' },
		'223': { code: 'ML', name: 'Mali' },
		'224': { code: 'GN', name: 'Gine' },
		'225': { code: 'CI', name: 'Fildişi Sahili' },
		'226': { code: 'BF', name: 'Burkina Faso' },
		'227': { code: 'NE', name: 'Nijer' },
		'228': { code: 'TG', name: 'Togo' },
		'229': { code: 'BJ', name: 'Benin' },
		'230': { code: 'MU', name: 'Mauritius' },
		'231': { code: 'LR', name: 'Liberya' },
		'232': { code: 'SL', name: 'Sierra Leone' },
		'233': { code: 'GH', name: 'Gana' },
		'234': { code: 'NG', name: 'Nijerya' },
		'235': { code: 'TD', name: 'Çad' },
		'236': { code: 'CF', name: 'Orta Afrika Cumhuriyeti' },
		'237': { code: 'CM', name: 'Kamerun' },
		'238': { code: 'CV', name: 'Yeşil Burun Adaları' },
		'239': { code: 'ST', name: 'Sao Tome ve Principe' },
		'240': { code: 'GQ', name: 'Ekvator Ginesi' },
		'241': { code: 'GA', name: 'Gabon' },
		'242': { code: 'CG', name: 'Kongo Cumhuriyeti' },
		'243': { code: 'CD', name: 'Demokratik Kongo Cumhuriyeti' },
		'244': { code: 'AO', name: 'Angola' },
		'245': { code: 'GW', name: 'Gine-Bissau' },
		'248': { code: 'SC', name: 'Seyşeller' },
		'249': { code: 'SD', name: 'Sudan' },
		'250': { code: 'RW', name: 'Ruanda' },
		'251': { code: 'ET', name: 'Etiyopya' },
		'252': { code: 'SO', name: 'Somali' },
		'253': { code: 'DJ', name: 'Cibuti' },
		'254': { code: 'KE', name: 'Kenya' },
		'255': { code: 'TZ', name: 'Tanzanya' },
		'256': { code: 'UG', name: 'Uganda' },
		'257': { code: 'BI', name: 'Burundi' },
		'258': { code: 'MZ', name: 'Mozambik' },
		'260': { code: 'ZM', name: 'Zambiya' },
		'261': { code: 'MG', name: 'Madagaskar' },
		'263': { code: 'ZW', name: 'Zimbabve' },
		'264': { code: 'NA', name: 'Namibya' },
		'265': { code: 'MW', name: 'Malavi' },
		'266': { code: 'LS', name: 'Lesotho' },
		'267': { code: 'BW', name: 'Botsvana' },
		'268': { code: 'SZ', name: 'Esvatini' },
		'269': { code: 'KM', name: 'Komorlar' },
		'27': { code: 'ZA', name: 'Güney Afrika' },
	};

	function getCountry(phone) {
		phone = phone.replace(/\D/g, '');

		if (phone.startsWith('90')) {
			return null;
		}

		const codes = Object.keys(countries).sort((a, b) => b.length - a.length);

		for (const code of codes) {
			if (phone.startsWith(code)) {
				return {
					dialCode: code,
					...countries[code],
				};
			}
		}

		return {
			dialCode: '',
			code: 'INT',
			name: 'Uluslararası',
		};
	}

	function createMonitor() {
		let monitor = document.getElementById('foreign-monitor');

		if (monitor) return monitor;

		monitor = document.createElement('div');

		monitor.id = 'foreign-monitor';

		monitor.innerHTML = `
<div id="foreign-monitor-header">

    <span id="foreign-monitor-title">
        🌍 Yabancı Bağış Monitörü
    </span>

    <button id="foreign-monitor-toggle">
          −
    </button>

</div>

<div id="foreign-monitor-content">

    <div class="foreign-panel">

        <div
            id="foreign-cards-title"
            class="foreign-panel-header cards"
        >
            💳 Yabancı Kartlar (0)
        </div>

        <div
            id="foreign-cards-grid"
            class="foreign-panel-grid"
        ></div>

    </div>

    <div class="foreign-panel">

        <div
            id="foreign-review-title"
            class="foreign-panel-header review"
        >
            📱 İncelenecekler (0)
        </div>

        <div
            id="foreign-review-grid"
            class="foreign-panel-grid"
        ></div>

    </div>

</div>

<div id="bin-popup">

    <div id="bin-popup-box">

        <div id="bin-popup-close">
            ✕
        </div>

        <div style="
            font-size:18px;
            font-weight:bold;
            margin-bottom:15px;
        ">
            BIN Detayları
        </div>

        <div id="bin-popup-content"></div>

    </div>

</div>
`;

		document.body.appendChild(monitor);
		const popup = document.getElementById('bin-popup');

		const closeBtn = document.getElementById('bin-popup-close');

		if (closeBtn) {
			closeBtn.onclick = () => {
				popup.style.display = 'none';
			};
		}

		if (popup) {
			popup.onclick = (e) => {
				if (e.target === popup) {
					popup.style.display = 'none';
				}
			};
		}
		monitor.querySelector('#foreign-monitor-toggle').onclick = () => {
			monitorCollapsed = !monitorCollapsed;

			const content = document.getElementById('foreign-monitor-content');

			if (!content) return;

			content.style.display = monitorCollapsed ? 'none' : 'flex';

			monitor.querySelector('#foreign-monitor-toggle').innerText =
				monitorCollapsed ? '+' : '−';
		};

		return monitor;
	}

	const binCache = {};

	async function run() {
		const foreignList = [];
		const reviewList = [];
		const iframe = fmFindDonationIframe();

		if (!iframe) return;

		const doc = iframe.contentDocument || iframe.contentWindow?.document;

		if (!doc) return;

		const rows = [...doc.querySelectorAll('#record_list table tr')].filter(
			(row) =>
				row.hasAttribute('onclick') &&
				row.getAttribute('onclick')?.includes('edit_order')
		);

		for (const row of rows) {
			const td = row.querySelectorAll('td')[5];

			if (!td) continue;

			const gsmDiv = [...td.querySelectorAll('div')].find((div) =>
				div.textContent.includes('GSM')
			);

			if (!gsmDiv) continue;

			const match = gsmDiv.textContent.match(/\+?\d{8,20}/);

			if (!match) continue;

			const phone = match[0].replace(/\D/g, '');
			const country = getCountry(phone);

			if (country) {
				gsmDiv.style.position = 'relative';

				let phoneFlag = gsmDiv.querySelector('.phone-country-flag');

				if (!phoneFlag) {
					phoneFlag = document.createElement('span');

					phoneFlag.className = 'phone-country-flag';

					phoneFlag.style.cssText = `
            position:absolute;
            right:0;
            top:-2px;
            z-index:9999;
            pointer-events:none;
        `;

					gsmDiv.appendChild(phoneFlag);
				}

				phoneFlag.innerHTML = `
        <img
            src="https://flagcdn.com/16x12/${country.code.toLowerCase()}.png"
            style="
                width:16px;
                height:12px;
                border-radius:2px;
            "
        >
    `;
			}

			const isCreditCard = [...row.querySelectorAll('.eds-label')].some(
				(el) => el.innerText.trim() === 'Kredi Kartı'
			);

			if (!isCreditCard) {
				const paymentType =
					[...row.querySelectorAll('.eds-label')]
						.map((el) => el.innerText.trim())
						.find((text) => text !== 'Yeni Bağışlar') || '-';

				const phoneCountry = getCountry(phone);

				if (phoneCountry) {
					const name =
						row.querySelectorAll('td')[2]?.innerText?.split('\n')[0]?.trim() ||
						'-';

					const bgs =
						row.querySelectorAll('td')[3]?.innerText?.split('\n')[0]?.trim() ||
						'-';

					const tds = row.querySelectorAll('td');

					let amount =
						tds[14]?.innerText?.trim() || tds[13]?.innerText?.trim() || '-';

					if (amount.startsWith('0,00') || amount.startsWith('0.00')) {
						const rowText = row.innerText;

						const amounts = rowText.match(
							/\d{1,3}(?:\.\d{3})*,\d{2}\s*(?:TRY|EUR|USD|GBP)/g
						);

						if (amounts?.length) {
							amount = amounts[amounts.length - 1];
						}
					}

					reviewList.push({
						phoneCountry,
						phone,
						name,
						bgs,
						amount,
						paymentType,
						row,
					});
				}

				continue;
			}
			const cardNumber = row
				.querySelectorAll('td')[9]
				?.innerText?.trim()
				?.replace(/\s+/g, '');
			const cardTd = row.querySelectorAll('td')[9];

			if (!cardNumber) {
				continue;
			}

			const bin = cardNumber.substring(0, 6);

			if (bin.length !== 6) {
				continue;
			}

			let binData;

			if (binCache[bin]) {
				binData = binCache[bin];
			} else {
				try {
					const response = await fetch(
						'https://bin-api.aktas405.workers.dev/' + bin,
						{
							cache: 'force-cache',
						}
					);

					binData = await response.json();

					binCache[bin] = binData;
				} catch (e) {
					continue;
				}
			}

			if (!binData || !binData.ulke || binData.ulke === 'TURKEY') {
				continue;
			}
			if (cardTd) {
				const originalText = cardTd.innerText.trim();

				if (!originalText.includes(' - ' + binData.ulke)) {
					cardTd.innerText = originalText + ' - ' + binData.ulke;
				}
			}
			const name =
				row.querySelectorAll('td')[2]?.innerText?.split('\n')[0]?.trim() || '-';

			const bgs =
				row.querySelectorAll('td')[3]?.innerText?.split('\n')[0]?.trim() || '-';

			const tds = row.querySelectorAll('td');

			let amount =
				tds[14]?.innerText?.trim() || tds[13]?.innerText?.trim() || '-';

			if (amount.startsWith('0,00') || amount.startsWith('0.00')) {
				const rowText = row.innerText;

				const amounts = rowText.match(
					/\d{1,3}(?:\.\d{3})*,\d{2}\s*(?:TRY|EUR|USD|GBP)/g
				);

				if (amounts?.length) {
					amount = amounts[amounts.length - 1];
				}
			}

			const phoneCountry = getCountry(phone);

			foreignList.push({
				country: {
					code: 'INT',
					name: binData.ulke,
					dialCode: '',
				},
				phoneCountry,

				phone,
				name,
				bgs,
				amount,
				row,
				binData,
				bin,
			});
		}
		const monitor = createMonitor();

		if (!foreignList.length && !reviewList.length) {
			monitor.style.display = 'none';

			return;
		}

		const debrisRows = [...foreignList, ...reviewList];

		debrisRows.forEach((item) => {
			if (item.row.querySelector('.fm-debris')) return;

			item.row.style.position = 'relative';

			const box = document.createElement('div');
			box.className = 'fm-debris';
			box.style.cssText = `
position:absolute;
right:0;
bottom:35px;
display:flex;
align-items:center;
gap:10px;
padding:3px 10px;
background:#fff;
border:1px solid #dcdcdc;
border-radius:8px;
box-shadow:0 1px 3px rgba(0,0,0,.08);
z-index:99999;
min-width:max-content;
`;
			box.innerHTML = `
    

    <div class="fm-debris-top">

        <label class="fm-debris-check">
            <input
                type="checkbox"
                class="fm-debris-checkbox"
            >
            Debris Bildirim
        </label>

        <input
            type="text"
            class="fm-debris-date"
            placeholder="GG.AA.YYYY"
            maxlength="10"
        >

        <button
            type="button"
            class="fm-debris-save"
        >
            Kaydet
        </button>
        
         <div class="fm-file-upload">

        <input
            type="file"
            id="fm-file-18804"
            class="fm-file-input"
            accept=".pdf,.jpg,.jpeg,.png,.webp"
        >

        <label
            for="fm-file-18804"
            class="fm-file-button"
        >
            Dosya Yükle
        </label>

        <div class="fm-file-info">

            <div class="fm-file-title">

			    <span class="fm-file-name">
			        Henüz dosya seçilmedi
			    </span>
			
			    <span class="fm-file-preview">
			        👁️
			    </span>
			
			</div>

            <div class="fm-file-actions">

                <button
                    type="button"
                    class="fm-file-change"
                >
                    Değiştir
                </button>

                <button
                    type="button"
                    class="fm-file-delete"
                >
                    Sil
                </button>

            </div>

        </div>

    </div>

  <div class="fm-preview-popup" style="display:none;">

    <div class="fm-preview-box">

        <div class="fm-preview-close">✕</div>

        <div class="fm-preview-content"></div>

    </div>

</div>

   

</div>
  
`;
			const check = box.querySelector('.fm-debris-check');
			const date = box.querySelector('.fm-debris-date');
			const save = box.querySelector('.fm-debris-save');

			check.style.cssText = `
display:flex;
align-items:center;
gap:6px;
font-size:12px;
font-weight:600;
`;

			date.style.cssText = `
width:90px;
height:24px;
border:1px solid #cfcfcf;
border-radius:5px;
text-align:center;
font-size:12px;
outline:none;
`;

			date.addEventListener('focus', () => {
				date.style.borderColor = '#2dc56b';
				date.style.boxShadow = '0 0 0 3px rgba(45,197,107,.18)';
			});

			date.addEventListener('blur', () => {
				date.style.borderColor = '#cfcfcf';
				date.style.boxShadow = 'none';
			});

			save.style.cssText = `
height:28px;
padding:0 12px;
border:none;
border-radius:6px;
background:#2dc56b;
color:#fff;
font-size:12px;
font-weight:600;
cursor:pointer;
transition:.2s;
`;

			save.addEventListener('mouseenter', () => {
				save.style.background = '#23a956';
			});

			save.addEventListener('mouseleave', () => {
				save.style.background = '#2dc56b';
			});
			// BURASI ÖNEMLİ
			box.addEventListener('click', (e) => {
				e.stopPropagation();
			});

			box.addEventListener('mousedown', (e) => {
				e.stopPropagation();
			});

			box.addEventListener('mouseup', (e) => {
				e.stopPropagation();
			});

			box.querySelectorAll('input').forEach((input) => {
				input.addEventListener('click', (e) => {
					e.stopPropagation();
				});

				input.addEventListener('mousedown', (e) => {
					e.stopPropagation();
				});
			});
			const match = item.row
				.getAttribute('onclick')
				?.match(/edit_order\(\s*'(\d+)'\s*,\s*'([^']+)'\s*,\s*'([^']+)'\s*\)/);

			if (!match) return;

			const orderId = match[1];
			const orderCode = match[2];
			const customerId = match[3];

			const checkbox = box.querySelector('.fm-debris-checkbox');
			const dateInput = box.querySelector('.fm-debris-date');
			const saveBtn = box.querySelector('.fm-debris-save');

			const fileInput = box.querySelector('.fm-file-input');
			const fileName = box.querySelector('.fm-file-name');
			const uploadBtn = box.querySelector('.fm-file-button');
			const changeBtn = box.querySelector('.fm-file-change');
			const deleteBtn = box.querySelector('.fm-file-delete');

			const previewPopup = box.querySelector('.fm-preview-popup');

			const previewContent = box.querySelector('.fm-preview-content');

			const previewClose = box.querySelector('.fm-preview-close');
			const previewBtn = box.querySelector('.fm-file-preview');
			
			// =========================================
// JS STYLE FALLBACK
// =========================================

fileInput.hidden = true;

check.style.cssText = `
display:flex;
align-items:center;
gap:6px;
font-size:12px;
font-weight:600;
`;

date.style.cssText = `
width:90px;
height:24px;
border:1px solid #cfcfcf;
border-radius:5px;
text-align:center;
font-size:12px;
outline:none;
`;

date.onfocus = () => {
    date.style.borderColor = "#2dc56b";
    date.style.boxShadow = "0 0 0 3px rgba(45,197,107,.18)";
};

date.onblur = () => {
    date.style.borderColor = "#cfcfcf";
    date.style.boxShadow = "none";
};

save.style.cssText = `
height:28px;
padding:0 12px;
border:none;
border-radius:6px;
background:#2dc56b;
color:#fff;
font-size:12px;
font-weight:600;
cursor:pointer;
transition:.2s;
`;

save.onmouseenter = () => {
    save.style.background = "#23a956";
};

save.onmouseleave = () => {
    save.style.background = "#2dc56b";
};

box.querySelector(".fm-debris-top").style.cssText = `
display:flex;
align-items:center;
gap:10px;
`;

box.querySelector(".fm-file-upload").style.cssText = `
display:flex;
align-items:center;
gap:6px;
`;

uploadBtn.style.cssText = `
display:inline-flex;
align-items:center;
justify-content:center;
width:115px;
height:34px;
border-radius:6px;
background:#2d7ef7;
color:#fff;
font-size:12px;
font-weight:600;
cursor:pointer;
transition:.2s;
`;

uploadBtn.onmouseenter = () => {
    uploadBtn.style.background = "#1668df";
};

uploadBtn.onmouseleave = () => {
    uploadBtn.style.background = "#2d7ef7";
};

const fileInfo = box.querySelector(".fm-file-info");

fileInfo.style.cssText = `
display:flex;
align-items:center;
justify-content:space-between;
gap:10px;
border:1px solid #dadada;
border-radius:6px;
background:#fafafa;
padding:5px 8px;
`;

fileName.style.cssText = `
flex:1;
font-size:11px;
color:#444;
overflow:hidden;
white-space:nowrap;
text-overflow:ellipsis;
max-width:50px;
display:inline-block;
`;

const actions = box.querySelector(".fm-file-actions");

actions.style.cssText = `
display:flex;
gap:5px;
flex-shrink:0;
`;

changeBtn.style.cssText = `
height:24px;
padding:0 8px;
border:none;
border-radius:5px;
background:#ffb400;
color:#fff;
font-size:11px;
cursor:pointer;
transition:.2s;
`;

changeBtn.onmouseenter = () => {
    changeBtn.style.background = "#e59d00";
};

changeBtn.onmouseleave = () => {
    changeBtn.style.background = "#ffb400";
};

deleteBtn.style.cssText = `
height:24px;
padding:0 8px;
border:none;
border-radius:5px;
background:#ef4444;
color:#fff;
font-size:11px;
cursor:pointer;
transition:.2s;
`;

deleteBtn.onmouseenter = () => {
    deleteBtn.style.background = "#d63030";
};

deleteBtn.onmouseleave = () => {
    deleteBtn.style.background = "#ef4444";
};

previewBtn.style.cssText = `
display:none;
align-items:center;
justify-content:center;
width:24px;
height:24px;
font-size:16px;
cursor:pointer;
user-select:none;
`;

// ==============================
// Preview Popup
// ==============================

previewPopup.style.cssText = `
position:fixed;
inset:0;
display:none;
align-items:center;
justify-content:center;
background:rgba(0,0,0,.65);
backdrop-filter:blur(3px);
z-index:999999999;
`;

const previewBox =
    box.querySelector(".fm-preview-box");

previewBox.style.cssText = `
width:min(1200px,95vw);
height:min(90vh,900px);
background:#fff;
border-radius:12px;
overflow:hidden;
position:relative;
box-shadow:0 15px 50px rgba(0,0,0,.35);
`;

previewClose.style.cssText = `
position:absolute;
right:15px;
top:15px;
width:34px;
height:34px;
display:flex;
align-items:center;
justify-content:center;
border-radius:50%;
background:#f5f5f5;
border:1px solid #ddd;
cursor:pointer;
font-size:18px;
font-weight:bold;
z-index:2;
transition:.2s;
`;

previewClose.onmouseenter = () => {
    previewClose.style.background = "#d32f2f";
    previewClose.style.color = "#fff";
};

previewClose.onmouseleave = () => {
    previewClose.style.background = "#f5f5f5";
    previewClose.style.color = "#000";
};

previewContent.style.cssText = `
width:100%;
height:100%;
`;
			let currentFile = "";
			(async () => {
				uploadBtn.onclick = (e) => {
					e.preventDefault();
					e.stopPropagation();

					fileInput.click();
				};

				changeBtn.onclick = (e) => {
					e.preventDefault();
					e.stopPropagation();

					fileInput.click();
				};

				deleteBtn.onclick = async (e) => {
					e.preventDefault();
					e.stopPropagation();

					if (!confirm('Dosya silinsin mi?')) return;

					try {
						await fetch(
							'https://foreign-monitor.aktas405.workers.dev/delete-file',
							{
								method: 'POST',
								headers: {
									'Content-Type': 'application/json',
								},
								body: JSON.stringify({
									order_id: orderId,
								}),
							}
						);

						fileInput.value = '';

						fileName.textContent = 'Henüz dosya seçilmedi';

						uploadBtn.textContent = 'Dosya Yükle';
						currentFile = "";

         previewBtn.style.display = "none";

						alert('Dosya silindi.');
					} catch (err) {
						console.log(err);

						alert('Silinemedi.');
					}
				};

				fileInput.onchange = () => {
					if (!fileInput.files.length) {
						fileName.textContent = 'Henüz dosya seçilmedi';

						uploadBtn.textContent = 'Dosya Yükle';

						return;
					}

					fileName.textContent = fileInput.files[0].name;
          currentFile = fileInput.files[0].name;
					uploadBtn.textContent = 'Yüklendi ✓';
				};

				try {
					const res = await fetch(
						'https://foreign-monitor.aktas405.workers.dev/debris/' + orderId
					);

					if (res.ok) {
						
						const json = await res.json();

						checkbox.checked = json.checked == 1;
						dateInput.value = json.notify_date || '';

				if (json.file_name) {

    currentFile = json.file_name;

    fileName.textContent = json.file_name;

    uploadBtn.textContent = "Yüklendi ✓";

    previewBtn.style.display = "inline-flex";

}
				else {
				
				    fileName.textContent = "Henüz dosya seçilmedi";
				
				    uploadBtn.textContent = "Dosya Yükle";
		   		currentFile = "";

				    previewBtn.style.display = "none";
				
				}
					}
					previewBtn.onclick = () => {

    if(fileName.textContent === "Henüz dosya seçilmedi")
        return;

    previewPopup.style.display = "flex";

    previewContent.innerHTML = `
        <iframe
            src="https://foreign-monitor.aktas405.workers.dev/file/${encodeURIComponent(currentFile)}"
            style="
                width:100%;
                height:80vh;
                border:none;
            "
        ></iframe>
    `;

};

previewClose.onclick = () => {

    previewPopup.style.display = "none";

    previewContent.innerHTML = "";

};

previewPopup.onclick = e => {

    if(e.target === previewPopup){

        previewPopup.style.display = "none";
        previewContent.innerHTML = "";

    }

};

document.addEventListener("keydown",e=>{

    if(
        e.key==="Escape" &&
        previewPopup.style.display==="flex"
    ){

        previewPopup.style.display="none";
        previewContent.innerHTML="";

    }

});
				} catch (e) {
					console.log(e);
				}
			})();

			saveBtn.onclick = async (e) => {
				e.preventDefault();
				e.stopPropagation();

				saveBtn.disabled = true;
				saveBtn.innerText = 'Kaydediliyor...';

				try {
					// -------------------------------------------------
					// DOSYA SEÇİLMEDİYSE
					// -------------------------------------------------

					if (!fileInput.files.length) {
						await fetch('https://foreign-monitor.aktas405.workers.dev/debris', {
							method: 'POST',
							headers: {
								'Content-Type': 'application/json',
							},
							body: JSON.stringify({
								order_id: orderId,
								order_code: orderCode,
								customer_id: customerId,

								checked: checkbox.checked ? 1 : 0,
								notify_date: dateInput.value.trim(),
							}),
						});
					}

					// -------------------------------------------------
					// DOSYA VARSA
					// -------------------------------------------------
					else {
						const form = new FormData();

						form.append('file', fileInput.files[0]);

						form.append('order_id', orderId);

						form.append('order_code', orderCode);

						form.append('customer_id', customerId);

						form.append('checked', checkbox.checked ? '1' : '0');

						form.append('notify_date', dateInput.value.trim());

						const res = await fetch(
							'https://foreign-monitor.aktas405.workers.dev/upload',

							{
								method: 'POST',

								body: form,
							}
						);

						const json = await res.json();

						if (!json.success) {
							throw new Error(json.message);
						}
						currentFile = json.file;

fileName.textContent = json.file;

previewBtn.style.display = "inline-flex";
uploadBtn.textContent = "Yüklendi ✓";
					}

					saveBtn.innerText = 'Kaydedildi';
				} catch (err) {
					console.log(err);

					alert(err.message);

					saveBtn.innerText = 'Hata';
				}

				setTimeout(() => {
					saveBtn.disabled = false;

					saveBtn.innerText = 'Kaydet';
				}, 1500);
			};
			item.row.appendChild(box);
		});

		monitor.style.display = 'block';
		const content = document.getElementById('foreign-monitor-content');

		if (content) {
			content.style.display = monitorCollapsed ? 'none' : 'flex';
		}

		document.getElementById('foreign-monitor-title').innerHTML =
			'🌍 Sayfada Yabancı (' + foreignList.length + ') Bağış Bulunmaktadır';

		const cardsGrid = document.getElementById('foreign-cards-grid');

		const reviewGrid = document.getElementById('foreign-review-grid');

		cardsGrid.innerHTML = '';
		reviewGrid.innerHTML = '';

		foreignList.forEach((item) => {
			const card = document.createElement('div');

			card.className = 'foreign-card';

			card.innerHTML = `
    <div class="foreign-top">
    <div class="foreign-bin">

    <b>BIN Kodu:</b>

    ${item.bin}

    <img
        class="foreign-bin-info"
        data-bin='${JSON.stringify(item.binData).replace(/'/g, '&#39;')}'
        src="https://cdn.shopify.com/s/files/1/1006/3288/7661/files/question-circle-svgrepo-com.svg?v=1781882042"
    >

</div>

        <div class="foreign-country">


    <b>Ülke:</b>

    ${item.country.name}

</div>

</div>

        <div class="foreign-arrow">
            ›
        </div>

    </div>

    <div class="foreign-name">
        <b>İsim:</b>
        ${item.name}
    </div>


<div class="foreign-phone">

    <b>Telefon:</b>

    <span style="
        display:flex;
        align-items:center;
        gap:5px;
        white-space:nowrap;
    ">

        ${
					item.phoneCountry
						? `<img
                    src="https://flagcdn.com/16x12/${item.phoneCountry.code.toLowerCase()}.png"
                    style="
                        width:16px;
                        height:12px;
                        border-radius:2px;
                        flex-shrink:0;
                    "
                >`
						: ''
				}

        <span>${item.phone}</span>

    </span>

</div>

    <div class="foreign-bgs">
        <b>Bağış Kodu:</b>
        ${item.bgs}
    </div>

    <div class="foreign-amount">
        <b>Miktar:</b>
        ${item.amount}
    </div>
`;

			card.style.cursor = 'pointer';

			card.onclick = () => {
				item.row.scrollIntoView({
					behavior: 'smooth',
					block: 'center',
				});

				const cells = item.row.querySelectorAll('td');

				cells.forEach((td) => {
					td.style.transition = 'background .5s';

					td.style.background = '#fff59d';
				});

				setTimeout(() => {
					cells.forEach((td) => {
						td.style.background = '';
					});
				}, 3000);
			};
			document.getElementById('foreign-cards-title').innerHTML =
				'💳 Yabancı Kartlar (' + foreignList.length + ')';

			document.getElementById('foreign-review-title').innerHTML =
				'📱 İncelenecekler (0)';
			const infoBtn = card.querySelector('.foreign-bin-info');

			if (infoBtn) {
				infoBtn.onclick = (e) => {
					e.stopPropagation();

					const data = JSON.parse(infoBtn.dataset.bin);

					const popup = document.getElementById('bin-popup');

					const content = document.getElementById('bin-popup-content');

					content.innerHTML = `

            <div class="bin-row">
                <div class="bin-label">Kart Otoritesi</div>
                <div class="bin-value">${data.marka || '-'}</div>
            </div>

            <div class="bin-row">
                <div class="bin-label">Kart Tür</div>
                <div class="bin-value">${data.tur || '-'}</div>
            </div>

            <div class="bin-row">
                <div class="bin-label">Kart Kategori</div>
                <div class="bin-value">${data.kategori || '-'}</div>
            </div>

            <div class="bin-row">
                <div class="bin-label">Banka İsmi</div>
                <div class="bin-value">${data.banka || '-'}</div>
            </div>

            <div class="bin-row">
                <div class="bin-label">Kart Ülke</div>
                <div class="bin-value">${data.ulke || '-'}</div>
            </div>

        `;

					popup.style.display = 'flex';
				};
			}
			cardsGrid.appendChild(card);
		});

		document.getElementById('foreign-review-title').innerHTML =
			'📱 İncelenecekler (' + reviewList.length + ')';

		reviewList.forEach((item) => {
			const card = document.createElement('div');

			card.className = 'foreign-card';

			card.innerHTML = `

        <div class="foreign-top">

            <div class="foreign-country">

                <b>Telefon Ülke:</b>

                ${item.phoneCountry.name}

            </div>

            <div class="foreign-arrow">
                ›
            </div>

        </div>

        <div class="foreign-name">
            <b>İsim:</b>
            ${item.name}
        </div>

        <div class="foreign-phone">

            <b>Telefon:</b>

            <span style="
                display:flex;
                align-items:center;
                gap:5px;
                white-space:nowrap;
            ">

                <img
                    src="https://flagcdn.com/16x12/${item.phoneCountry.code.toLowerCase()}.png"
                    style="
                        width:16px;
                        height:12px;
                        border-radius:2px;
                    "
                >

                <span>${item.phone}</span>

            </span>

        </div>

        <div class="foreign-bgs">
            <b>Bağış Kodu:</b>
            ${item.bgs}
        </div>

        <div class="foreign-payment">
            <b>Ödeme Türü:</b>
            ${item.paymentType}
        </div>

        <div class="foreign-amount">
            <b>Miktar:</b>
            ${item.amount}
        </div>

    `;

			card.onclick = () => {
				item.row.scrollIntoView({
					behavior: 'smooth',
					block: 'center',
				});

				const cells = item.row.querySelectorAll('td');

				cells.forEach((td) => {
					td.style.transition = 'background .5s';

					td.style.setProperty('background', '#fff59d', 'important');
				});

				setTimeout(() => {
					cells.forEach((td) => {
						td.style.removeProperty('background');
					});
				}, 3000);
			};

			reviewGrid.appendChild(card);
		});
	}

	run();

	window.__countryDetector = setInterval(run, 5000);
	console.log('SCRIPT BITTI');
})();

/*  bağış kalemi yazdırma*/

async function run() {
	const iframe = fmFindDonationIframe();

	if (!iframe) return;

	const doc = iframe.contentDocument || iframe.contentWindow?.document;

	if (!doc) return;

	doc.querySelectorAll('tr[onclick*="edit_order"]').forEach((row) => {
		if (row.querySelector('.fm-test')) return;

		const detail = row.nextElementSibling;

		if (!detail || !detail.id?.startsWith('order-detail-')) return;

		const tags = [...detail.querySelectorAll('li')]
			.map((li) => {
				const t = li.textContent.trim();
				return t.includes('→') ? t.split('→')[1].trim() : null;
			})
			.filter(Boolean);

		if (!tags.length) return;

		const number =
			row
				.querySelector('td:first-child b')
				?.textContent.replace('.', '')
				.trim() || '';

		row.style.position = 'relative';
		row.style.height = '78px';

		const div = doc.createElement('div');

		div.className = 'fm-test';

		div.style.cssText = `
            position:absolute;
            left:40px;
            right:20px;
            bottom:2px;
            display:flex;
            gap:6px;
            flex-wrap:wrap;
            align-items:center;
            z-index:2;
            padding:3px 0;
            pointer-events:none;
        `;

		const uniqueTags = [...new Set(tags)];

		div.innerHTML = uniqueTags
			.map(
				(tag, index) => `
    <span style="
        display:inline-flex;
        align-items:center;
        justify-content:center;
        height:22px;
        padding:0 10px 0 0;
        background:linear-gradient(180deg,#ffffff,#f4f4f4);
        color:#333;
        border:1px solid #d7d7d7;
        border-radius:999px;
        box-shadow:
            0 1px 2px rgba(0,0,0,.08),
            inset 0 1px 0 rgba(255,255,255,.8);
        font-size:11px;
        font-weight:600;
        white-space:nowrap;
        overflow:hidden;
    ">
        <span style="
            width:22px;
            height:22px;
            margin-right:8px;
            border-radius:50%;
            background:#2dc56b;
            color:#fff;
            display:flex;
            align-items:center;
            justify-content:center;
            font-size:11px;
            font-weight:700;
            flex:none;
        ">${index + 1}</span>

        ${tag}
    </span>
`
			)
			.join('');

		row.appendChild(div);
	});
}

setInterval(run, 1000);
run();

/*  yorumları bulma */

async function runDonationNotes() {
	const iframe = fmFindDonationIframe();

	if (!iframe) return;

	const doc = iframe.contentDocument || iframe.contentWindow?.document;

	if (!doc) return;

	doc.querySelectorAll('tr[onclick*="edit_order"]').forEach((row) => {
		if (row.querySelector('.fm-note')) return;

		const payment = [...row.querySelectorAll('span.eds-label')].find(
			(x) => x.textContent.trim() === 'Kredi Kartı'
		);

		if (!payment) return;

		const detail = row.nextElementSibling;

		if (!detail) return;

		const note = detail.querySelector('[id^="donation-detail-"]');

		if (!note) return;

		const text = note.textContent.trim();

		if (!text || text === 'Açıklama bulunmuyor.') return;

		row.style.position = 'relative';

		const div = doc.createElement('div');

		div.className = 'fm-note';

		div.style.cssText = `
           position: absolute;
    right: 20px;
    bottom: 2px;
    max-width: 520px;
    padding: 5px 10px;
    background: firebrick;
    border: 1px solid rgb(229, 214, 123);
    border-radius: 6px;
    font-size: 11px;
    color: rgb(255 255 255);
    line-height: 1.35;
    text-align: right;
    z-index: 999999;
    pointer-events: none;
    box-shadow: rgba(0, 0, 0, 0.08) 0px 1px 3px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
        `;

		div.innerHTML = `
            <b>📝 Açıklama:</b> ${text}
        `;

		row.appendChild(div);
	});
}

setInterval(runDonationNotes, 1000);
runDonationNotes();

/*  satır yüksekliği arttırma*/

async function fixDonationRows() {
	const iframe = fmFindDonationIframe();

	if (!iframe) return;

	const doc = iframe.contentDocument || iframe.contentWindow?.document;

	if (!doc) return;

	doc.querySelectorAll('tr[onclick*="edit_order"]').forEach((row) => {
		if (row.dataset.fmSpacing) return;

		row.dataset.fmSpacing = '1';

		row.style.height = '120px';

		row.querySelectorAll('td').forEach((td) => {
			td.style.verticalAlign = 'top';
			td.style.paddingBottom = '28px';
		});
	});
}

setInterval(fixDonationRows, 1000);
fixDonationRows();




(function () {
	const KurbanStats = {
		iframe: null,
		doc: null,
		data: [],
		summary: {},
		chartData: [],

		init() {
			this.createHtml();
		},

		findIframe() {
			this.iframe = fmFindDonationIframe();

			this.doc = null;

			if (!this.iframe) return;

			this.doc =
				this.iframe.contentDocument || this.iframe.contentWindow.document;
		},

		createHtml() {
			if (document.getElementById('fm-kurban-button')) return;

			const addHtml = () => {
				if (document.getElementById('fm-kurban-button')) return;

				document.body.insertAdjacentHTML('beforeend', this.html());

				// HTML eklendikten sonra eventleri bağla
				this.bindEvents();
			};

			if (document.body) {
				addHtml();
			} else {
				window.addEventListener('DOMContentLoaded', addHtml, { once: true });
			}
		},

		bindEvents() {
			const button = document.getElementById('fm-kurban-button');
			const popup = document.getElementById('fm-kurban-popup');
			const close = document.querySelector('.fm-kurban-close');
			const pdf = document.getElementById('fm-download-pdf');
			if (!button || !popup || !close) {
				return;
			}

			button.onclick = () => {
				this.findIframe();

				if (!this.doc) {
					alert('Bağış ekranı henüz yüklenmedi.');

					return;
				}

				this.loadData();

				this.calculate();
				this.prepareChartData();
				this.renderCharts();
				this.renderCards();

				popup.style.display = 'flex';

				popup.style.display = 'flex';
			};
			if (pdf) {
				pdf.onclick = async () => {
					console.log('PDF butonuna basıldı');

					try {
						await this.loadPdfLibraries();

						console.log('Kütüphaneler yüklendi');

						await this.exportPdf();

						console.log('PDF oluşturuldu');
					} catch (e) {
						console.error(e);

						alert(e.message);
					}
				};
			}
			close.onclick = () => {
				popup.style.display = 'none';
			};

			popup.onclick = (e) => {
				if (e.target === popup) popup.style.display = 'none';
			};

			document.addEventListener('keydown', (e) => {
				if (e.key === 'Escape') popup.style.display = 'none';
			});

			document.querySelectorAll('.fm-chart-filter button').forEach((btn) => {
				btn.onclick = () => {
					const wrap = btn.closest('.fm-chart-filter');

					wrap
						.querySelectorAll('button')
						.forEach((b) => b.classList.remove('active'));

					btn.classList.add('active');

					const day = btn.dataset.day;

					if (wrap.dataset.type == 'count') {
						this.renderBarChart('fm-chart-count', 'adet', day);
					} else {
						this.renderBarChart('fm-chart-money', 'tutar', day);
					}
				};
			});
		},

		loadData() {
			this.data = [];

			this.findIframe();

			if (!this.doc) {
				return;
			}

			this.doc.querySelectorAll('tr[onclick*="edit_order"]').forEach((row) => {
				const detail = row.nextElementSibling;

				if (!detail || !detail.id?.startsWith('order-detail-')) return;

				// Bu siparişte Küçükbaş Kurban var mı?
				const isKurban = [...detail.querySelectorAll('li')].some((li) =>
					li.textContent.includes('Küçükbaş Kurban')
				);

				if (!isKurban) return;

				// Küçükbaş Kurban satırını bul
				const listPart =
					[...detail.querySelectorAll('.list-part')].find((div) =>
						div.textContent.includes('Küçükbaş Kurban')
					)?.textContent || '';

				// Adet
				let adet = 1;

				const adetMatch = listPart.match(/(\d+)\s*×/);

				if (adetMatch) adet = parseInt(adetMatch[1], 10);

				// Tarih
				const tarihText =
					detail.querySelector('td.tcenter')?.innerText.trim() || '';

				const tarih = tarihText.split(' ')[0];

				// Tutar
				const tutarText =
					detail.querySelector('td.tright')?.innerText?.trim() || '';

				const tutar =
					parseFloat(
						tutarText
							.replace(/\./g, '')
							.replace(',', '.')
							.replace(/[^\d.]/g, '')
					) || 0;

				// Order ID
				const orderId = detail.id.replace('order-detail-', '');

				this.data.push({
					orderId,

					tarih,

					adet,

					tutar,

					row,

					detail,
				});
			});
		},

		calculate() {
			let totalMoney = 0;
			let totalCount = 0;

			const days = {};

			this.data.forEach((item) => {
				totalMoney += item.tutar;
				totalCount += item.adet;

				if (!days[item.tarih]) {
					days[item.tarih] = {
						adet: 0,
						tutar: 0,
					};
				}

				days[item.tarih].adet += item.adet;
				days[item.tarih].tutar += item.tutar;
			});

			const dayCount = Object.keys(days).length || 1;

			const average = totalCount / dayCount;

			let bestDay = '-';
			let bestCount = 0;

			Object.entries(days).forEach(([tarih, info]) => {
				if (info.adet > bestCount) {
					bestDay = tarih;
					bestCount = info.adet;
				}
			});

			this.summary = {
				totalMoney,

				totalCount,

				average,

				bestDay,

				bestCount,

				days,
			};
		},

		renderCards() {
			document.getElementById('fm-total-money').textContent =
				this.summary.totalMoney.toLocaleString('tr-TR') + ' TRY';

			document.getElementById('fm-total-count').textContent =
				this.summary.totalCount.toLocaleString('tr-TR');

			document.getElementById('fm-average').textContent =
				this.summary.average.toFixed(1);

			document.getElementById('fm-best-day').textContent = this.summary.bestDay;

			document.getElementById('fm-best-count').textContent =
				this.summary.bestCount + ' Adet';

			const firstDate = this.chartData[0]?.tarih || '-';

			const lastDate = this.chartData[this.chartData.length - 1]?.tarih || '-';

			document.querySelectorAll('.fm-card-desc')[2].textContent =
				`${firstDate} - ${lastDate}`;

			document.querySelector('.fm-kurban-subtitle').textContent =
				`${this.summary.totalCount} Küçükbaş Kurban Bağışı • ${firstDate} - ${lastDate}`;
		},
		renderCharts() {
			this.renderBarChart('fm-chart-count', 'adet', 'all');

			this.renderBarChart('fm-chart-money', 'tutar', 'all');
		},
		renderBarChart(containerId, field, day = 'all') {
			const container = document.getElementById(containerId);

			if (!container) return;

			container.innerHTML = '';

			const data = this.getFilteredData(day);

			if (!data.length) return;

			const padding = {
				top: 20,
				right: 15,
				bottom: 32,
				left: 35,
			};

			const space = 46;

			const width = Math.max(
				data.length * space + padding.left + padding.right,
				container.clientWidth
			);

			const height = 300;

			const chartHeight = height - padding.top - padding.bottom;

			const maxValue = Math.max(...data.map((x) => x[field]), 1);

			const step = Math.ceil(maxValue / 5);

			const graphMax = step * 5;

			const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');

			svg.setAttribute('viewBox', `0 0 ${width} ${height}`);

			svg.setAttribute('width', width + 'px');

			svg.setAttribute('height', '100%');

			container.appendChild(svg);

			// SOL EKSEN + GRID

			for (let i = 0; i <= 5; i++) {
				const value = graphMax - (graphMax / 5) * i;

				const y = padding.top + (chartHeight / 5) * i;

				const grid = document.createElementNS(
					'http://www.w3.org/2000/svg',
					'line'
				);

				grid.setAttribute('x1', padding.left);

				grid.setAttribute('x2', width - padding.right);

				grid.setAttribute('y1', y);

				grid.setAttribute('y2', y);

				grid.setAttribute('stroke', '#e9ecef');

				svg.appendChild(grid);

				const txt = document.createElementNS(
					'http://www.w3.org/2000/svg',
					'text'
				);

				txt.setAttribute('x', padding.left - 8);

				txt.setAttribute('y', y + 4);

				txt.setAttribute('text-anchor', 'end');

				txt.setAttribute('font-size', '9');

				txt.setAttribute('fill', '#888');

				txt.textContent =
					field == 'tutar'
						? Math.round(value).toLocaleString('tr-TR')
						: Math.round(value);

				svg.appendChild(txt);
			}

			// BARLAR

			const barWidth = 18;

			const best = Math.max(...data.map((x) => x[field]));

			data.forEach((item, index) => {
				const value = item[field];

				const h = (value / graphMax) * chartHeight;

				const x = padding.left + index * space + (space - barWidth) / 2;

				const y = padding.top + chartHeight - h;

				// BAR

				const rect = document.createElementNS(
					'http://www.w3.org/2000/svg',
					'rect'
				);

				rect.setAttribute('x', x);

				rect.setAttribute('y', y);

				rect.setAttribute('width', barWidth);

				rect.setAttribute('height', h);

				rect.setAttribute('rx', '5');

				rect.setAttribute('fill', value == best ? '#2E7D32' : '#B9E6B4');

				svg.appendChild(rect);

				// ÜST DEĞER

				const txt = document.createElementNS(
					'http://www.w3.org/2000/svg',
					'text'
				);

				txt.setAttribute('x', x + barWidth / 2);

				txt.setAttribute('y', y - 8);

				txt.setAttribute('text-anchor', 'middle');

				txt.setAttribute('font-size', '9');

				txt.setAttribute('font-weight', '700');

				txt.textContent =
					field == 'tutar' ? value.toLocaleString('tr-TR') : value;

				svg.appendChild(txt);

				// TARİH

				const date = document.createElementNS(
					'http://www.w3.org/2000/svg',
					'text'
				);

				date.setAttribute('x', x + barWidth / 2);

				date.setAttribute('y', height - 15);

				date.setAttribute('text-anchor', 'middle');

				date.setAttribute('font-size', '9');

				date.setAttribute('fill', '#666');

				date.textContent = item.tarih.substring(0, 5);

				svg.appendChild(date);
			});

			const scrollBox = container.closest('.fm-chart-scroll');

			requestAnimationFrame(() => {
				scrollBox.scrollLeft = scrollBox.scrollWidth - scrollBox.clientWidth;
			});
		},

		prepareChartData() {
			this.chartData = Object.entries(this.summary.days)

				.map(([tarih, info]) => ({
					tarih,

					adet: info.adet,

					tutar: info.tutar,
				}))

				.sort((a, b) => {
					const da = a.tarih.split('.');
					const db = b.tarih.split('.');

					return (
						new Date(da[2], da[1] - 1, da[0]) -
						new Date(db[2], db[1] - 1, db[0])
					);
				});
		},

		loadPdfLibraries() {
			return new Promise(async (resolve, reject) => {
				if (window.html2canvas && window.jspdf) {
					resolve();

					return;
				}

				const load = (url) =>
					new Promise((res, rej) => {
						const s = document.createElement('script');

						s.src = url;

						s.onload = res;

						s.onerror = rej;

						document.head.appendChild(s);
					});

				try {
					await load(
						'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js'
					);

					await load(
						'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'
					);

					resolve();
				} catch (e) {
					reject(e);
				}
			});
		},
		fixTR(text) {
			return String(text)
				.replace(/Ğ/g, 'G')
				.replace(/ğ/g, 'g')
				.replace(/Ü/g, 'U')
				.replace(/ü/g, 'u')
				.replace(/Ş/g, 'S')
				.replace(/ş/g, 's')
				.replace(/İ/g, 'I')
				.replace(/ı/g, 'i')
				.replace(/Ö/g, 'O')
				.replace(/ö/g, 'o')
				.replace(/Ç/g, 'C')
				.replace(/ç/g, 'c');
		},
		async exportPdf() {
			const { jsPDF } = window.jspdf;

			const pdf = new jsPDF({
				orientation: 'landscape',
				unit: 'mm',
				format: 'a4',
			});

			const pad = (n) => String(n).padStart(2, '0');

			const now = new Date();

			const reportDate = `${pad(now.getDate())}.${pad(now.getMonth() + 1)}.${now.getFullYear()} ${pad(now.getHours())}:${pad(now.getMinutes())}`;

			const fileName = `Kurban-Raporu-${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}_${pad(now.getHours())}-${pad(now.getMinutes())}.pdf`;

			const firstDate = this.chartData[0]?.tarih || '-';
			const lastDate = this.chartData[this.chartData.length - 1]?.tarih || '-';

			// Logo (geçici)

			// Yeşil daire
			pdf.setFillColor(187, 28, 35);
			pdf.circle(20, 17, 8, 'F');

			// Beyaz hilal
			pdf.setFillColor(255, 255, 255);
			pdf.circle(18, 17, 5, 'F');

			// İç boşluğu oluşturan yeşil daire
			pdf.setFillColor(187, 28, 35);
			pdf.circle(20.5, 17, 5, 'F');

			// Başlığın soluna küçük yazı
			pdf.setFontSize(10);
			pdf.setTextColor(39, 174, 96);
			pdf.text('Hilal Insani Yardim', 32, 14);

			pdf.setFontSize(10);
			pdf.setTextColor(90, 90, 90);
			pdf.text('Dernegi', 32, 20);

			// Başlık

			pdf.setFontSize(18);

			pdf.text(this.fixTR('Kurban Bağış Raporu'), 148, 16, { align: 'center' });

			// RAPOR TARİHİ

			pdf.setFontSize(10);

			pdf.setTextColor(120);

			pdf.text(this.fixTR(reportDate), 285, 16, { align: 'right' });

			// ANALİZ ARALIĞI

			pdf.text(
				this.fixTR(`Rapor Araligi : ${firstDate} - ${lastDate}`),
				285,
				23,
				{ align: 'right' }
			);

			// ==========================
			// KARTLAR
			// ==========================

			const cards = [
				{
					title: 'Toplam Bagis',
					value: this.summary.totalMoney.toLocaleString('tr-TR') + ' TRY',
				},

				{
					title: 'Toplam Kurban',
					value: this.summary.totalCount.toString(),
				},

				{
					title: 'Gunluk Ortalama',
					value: this.summary.average.toFixed(1),
				},

				{
					title: 'En Yogun Gun',
					value: this.summary.bestDay,
				},
			];

			let x = 12;

			cards.forEach((card) => {
				pdf.setFillColor(250, 250, 250);

				pdf.setDrawColor(225);

				pdf.roundedRect(x, 32, 65, 26, 3, 3, 'FD');

				pdf.setFontSize(9);

				pdf.setTextColor(120);

				pdf.text(this.fixTR(card.title), x + 5, 40);

				pdf.setFontSize(17);

				pdf.setTextColor(35);

				pdf.text(this.fixTR(card.value), x + 5, 51);

				x += 69;
			});
			// ------------------------------------------------
			// GÜNLÜK KURBAN ADEDİ
			// ------------------------------------------------

			let y = 72;
const pageHeight = pdf.internal.pageSize.getHeight();
		// ------------------------------------------------
// GÜNLÜK KURBAN ADEDİ
// ------------------------------------------------

pdf.setFontSize(13);
pdf.setTextColor(30);
pdf.text(this.fixTR("Gunluk Kurban Adedi"),12,y);

y+=8;

const maxAdet=Math.max(...this.chartData.map(x=>x.adet));

this.chartData.forEach(item=>{
if (y + 8 > pageHeight - 15) {

    pdf.addPage();

    y = 20;

    pdf.setFontSize(13);
    pdf.setTextColor(30);

    pdf.text(
        this.fixTR("Gunluk Kurban Adedi (Devam)"),
        12,
        y
    );

    y += 8;
}
const chartX = 75;
const chartWidth = 150;

const w = (item.adet / maxAdet) * chartWidth;
    pdf.setFontSize(8);
    pdf.setTextColor(90);

pdf.text(item.tarih,18,y+3);
    pdf.setFillColor(
        item.adet===maxAdet
            ? 46
            : 184,

        item.adet===maxAdet
            ? 125
            : 230,

        item.adet===maxAdet
            ? 50
            : 184
    );

    pdf.roundedRect(chartX,y,w,4,1,1,"F");

    pdf.setTextColor(20);

    pdf.text(
        String(item.adet),
        chartX + chartWidth + 8,
        y+3
    );

    y+=6;

});

y+=6;

// ------------------------------------------------
// GÜNLÜK KURBAN TUTARI
// ------------------------------------------------

pdf.setFontSize(13);
pdf.setTextColor(30);

pdf.text(this.fixTR("Gunluk Kurban Tutari"),12,y);

y+=8;

const maxMoney=Math.max(...this.chartData.map(x=>x.tutar));

this.chartData.forEach(item=>{
if (y + 8 > pageHeight - 15) {

    pdf.addPage();

    y = 20;

    pdf.setFontSize(13);
    pdf.setTextColor(30);

    pdf.text(
        this.fixTR("Gunluk Kurban Tutari (Devam)"),
        12,
        y
    );

    y += 8;
}
    const chartX = 75;
const chartWidth = 150;

const w = (item.tutar / maxMoney) * chartWidth;

    pdf.setFontSize(8);
    pdf.setTextColor(90);

    pdf.text(item.tarih,18,y+3);

    pdf.setFillColor(
        item.tutar===maxMoney
            ? 46
            : 184,

        item.tutar===maxMoney
            ? 125
            : 230,

        item.tutar===maxMoney
            ? 50
            : 184
    );

   pdf.roundedRect(chartX,y,w,4,1,1,"F");

    pdf.setTextColor(20);

    pdf.text(
        item.tutar.toLocaleString("tr-TR")+" TRY",
        chartX + chartWidth + 8,
        y+3
    );

    y+=6;

});

		// ------------------------------------------------
// GÜNLÜK DETAYLAR
// ------------------------------------------------

y += 15;

pdf.setFontSize(13);

pdf.setTextColor(30);

pdf.text(
    this.fixTR("Gunluk Detaylar"),
    12,
    y
);

y += 10;

// Başlık satırı

pdf.setFillColor(245);

pdf.setDrawColor(220);

pdf.roundedRect(12, y - 5, 270, 8, 1, 1, "FD");

pdf.setFontSize(9);

pdf.setTextColor(70);

pdf.text("Tarih", 18, y);

pdf.text("Kurban Adedi", 70, y);

pdf.text("Toplam Bagis", 140, y);

y += 8;

// Veriler

this.chartData.forEach(item => {

    if (y > 190) {

        pdf.addPage();

        y = 20;

        pdf.setFillColor(245);

        pdf.setDrawColor(220);

        pdf.roundedRect(12, y - 5, 270, 8, 1, 1, "FD");

        pdf.setFontSize(9);

        pdf.setTextColor(70);

        pdf.text("Tarih", 18, y);

        pdf.text("Kurban Adedi", 70, y);

        pdf.text("Toplam Bagis", 140, y);

        y += 8;
    }

    pdf.setDrawColor(235);

    pdf.line(12, y + 2, 282, y + 2);

    pdf.setFontSize(9);

    pdf.setTextColor(30);

    pdf.text(item.tarih, 18, y);

    pdf.text(
        item.adet.toLocaleString("tr-TR"),
        70,
        y
    );

    pdf.text(
        item.tutar.toLocaleString("tr-TR") + " TRY",
        140,
        y
    );

    y += 7;

});

			pdf.save(fileName);
		},


		getFilteredData(day) {
			if (day == 'all') return [...this.chartData];

			const last = this.chartData[this.chartData.length - 1];

			const d = last.tarih.split('.');

			const lastDate = new Date(d[2], d[1] - 1, d[0]);

			const start = new Date(lastDate);

			start.setDate(start.getDate() - parseInt(day) + 1);

			return this.chartData.filter((item) => {
				const p = item.tarih.split('.');

				const date = new Date(p[2], p[1] - 1, p[0]);

				return date >= start;
			});
		},
		html() {
			return `
<div id="fm-kurban-button">

    <i class="fa fa-bar-chart"></i>

    <span>
        Kurban
    </span>

</div>

<div id="fm-kurban-popup">

<div class="fm-kurban-window">

<div class="fm-kurban-header">

<div>

<div class="fm-kurban-title">
<i class="fa fa-sheep"></i>
Kurban Bağış İstatistikleri
</div>

<div class="fm-kurban-subtitle">
</div>

</div>

<div class="fm-kurban-actions">

    <button id="fm-download-pdf">
        <i class="fa fa-download"></i>
        PDF İndir
    </button>

</div>
<div class="fm-kurban-close">
<i class="fa fa-times"></i>
</div>

</div>

<div class="fm-kurban-cards">

<div class="fm-card">

<div class="fm-card-icon green">
<i class="fa fa-sheep"></i>
</div>

<div class="fm-card-right">

<div class="fm-card-title">
Toplam Kurban
</div>

<div
id="fm-total-money"
class="fm-card-value">
0 TRY
</div>

<div class="fm-card-desc">
Toplam Bağış
</div>

</div>

</div>



<div class="fm-card">

<div class="fm-card-icon blue">
<i class="fa fa-gift"></i>
</div>

<div class="fm-card-right">

<div class="fm-card-title">
Toplam Adet
</div>

<div
id="fm-total-count"
class="fm-card-value">
0
</div>

<div class="fm-card-desc">
Küçükbaş
</div>

</div>

</div>



<div class="fm-card">

<div class="fm-card-icon purple">
<i class="fa fa-line-chart"></i>
</div>

<div class="fm-card-right">

<div class="fm-card-title">
Günlük Ortalama
</div>

<div
id="fm-average"
class="fm-card-value">
0
</div>

<div class="fm-card-desc">
Adet
</div>

</div>

</div>



<div class="fm-card">

<div class="fm-card-icon orange">
<i class="fa fa-bolt"></i>
</div>

<div class="fm-card-right">

<div class="fm-card-title">
En Yüksek Gün
</div>

<div
id="fm-best-day"
class="fm-card-value">
-
</div>

<div
id="fm-best-count"
class="fm-card-desc">
0 Adet
</div>

</div>

</div>

</div>

<div class="fm-chart-row">

    <div class="fm-chart">

        <div class="fm-chart-title-row">

            <div class="fm-chart-title">
                Günlük Kurban Adedi
            </div>

            <div class="fm-chart-filter" data-type="count">

                <button class="active" data-day="all">Hepsi</button>
                <button data-day="7">7 Gün</button>
                <button data-day="14">14 Gün</button>
                <button data-day="30">1 Ay</button>

            </div>

        </div>

        <div class="fm-chart-scroll">
    <div id="fm-chart-count"></div>
</div>

    </div>


    <div class="fm-chart">

        <div class="fm-chart-title-row">

            <div class="fm-chart-title">
                Günlük Kurban Tutarı
            </div>

            <div class="fm-chart-filter" data-type="money">

                <button class="active" data-day="all">Hepsi</button>
                <button data-day="7">7 Gün</button>
                <button data-day="14">14 Gün</button>
                <button data-day="30">1 Ay</button>

            </div>

        </div>

        <div class="fm-chart-scroll">
    <div id="fm-chart-money"></div>
</div>

    </div>

</div>

</div>

</div>
`;
		},
	};

	KurbanStats.init();
})();




(function () {

    const WP_ICON = "https://www.hilalinsaniyardim.org/files/2024/05/wp.png";

    function createError(doc, text) {

        const span = doc.createElement("span");

        span.className = "fm-wa-error";

        span.textContent = text;

        span.style.cssText = `
            margin-left:8px;
            display:inline-flex;
            align-items:center;
            justify-content:center;
            height:22px;
            padding:0 10px;
            border-radius:999px;
            background:#d93025;
            color:#fff;
            font-size:11px;
            font-weight:700;
            white-space:nowrap;
        `;

        return span;

    }

    function addWhatsapp() {

        const iframe = fmFindDonationIframe();

        if (!iframe) return;

        const doc =
            iframe.contentDocument ||
            iframe.contentWindow.document;

        if (!doc) return;

        doc.querySelectorAll('tr[onclick*="edit_order"]').forEach(tr => {

            // Daha önce işlendi mi?
            if (tr.dataset.fmWhatsapp == "1") return;

            tr.dataset.fmWhatsapp = "1";

            // GSM alanını bul
            const gsmDiv = [...tr.querySelectorAll("div")]
                .find(div => div.textContent.includes("GSM (Kişisel)"));

            // GSM alanı yoksa, sadece GSM sütunundaki --- için hata göster
            if (!gsmDiv) {

                const tdList = tr.querySelectorAll("td");

                tdList.forEach(td => {

                    if (td.textContent.trim() === "---" &&
                        !td.querySelector(".fm-wa-error")) {

                        td.appendChild(
                            createError(doc, "WhatsApp Yok")
                        );

                    }

                });

                return;

            }

            let text = gsmDiv.textContent
                .replace("GSM (Kişisel)", "")
                .replace(":", "")
                .trim();

            if (text === "" || text === "---") {

                gsmDiv.appendChild(
                    createError(doc, "WhatsApp Yok")
                );

                return;

            }

            let phone = text.replace(/\D/g, "");

            // Türkiye numarası düzelt
            if (phone.startsWith("90")) {

                phone = phone.substring(2);

            } else if (phone.startsWith("0")) {

                phone = phone.substring(1);

            }

            const isTurkish = /^[5]/.test(phone);

            if (isTurkish) {

                if (phone.length !== 10) {

                    gsmDiv.appendChild(
                        createError(doc, "Hatali Numara")
                    );

                    return;

                }

                phone = "90" + phone;

            }

            const a = doc.createElement("a");

            a.href = "https://wa.me/" + phone;
            a.target = "_blank";
            a.className = "fm-wa";

            a.style.cssText = `
                margin-left:8px;
                display:inline-flex;
                vertical-align:middle;
            `;

            a.addEventListener("click", function (e) {

                e.preventDefault();
                e.stopPropagation();
                e.stopImmediatePropagation();

                window.open(this.href, "_blank");

            }, true);

            const img = doc.createElement("img");

            img.src = WP_ICON;

            img.style.cssText = `
                width:45px;
                height:45px;
                cursor:pointer;
                display:block;
            `;

            img.addEventListener("click", function (e) {

                e.preventDefault();
                e.stopPropagation();
                e.stopImmediatePropagation();

                window.open(a.href, "_blank");

            }, true);

            a.appendChild(img);

            gsmDiv.appendChild(a);

        });

    }

    addWhatsapp();

    setInterval(addWhatsapp, 4000);

})();


/* Hilal browser certificate module */
(function () {
    'use strict';
    window.__fmCertificates?.destroy();

    const ASSET_BASE = 'https://raw.githubusercontent.com/lastpavel/foreign-monitor/main/assets/certificate/';
    const ORIGINAL_BASE = 'https://bagis.digitalmedya.net/wp-content/uploads/2026/12/';
    const STORAGE_KEY = 'hilal-certificate-design-v1';
    const defaults = {
        background: ORIGINAL_BASE + 'sertifika-yeni.webp',
        logo: ORIGINAL_BASE + 'logo-sertifika-hilal.webp',
        left: ORIGINAL_BASE + 'sol-serfika-icon.webp',
        right: ORIGINAL_BASE + 'sag-serfika-icon.webp',
        footerImage: ORIGINAL_BASE + 'sertifika-footer.webp',
        title: 'Bağış Sertifikası',
        body: 'Sayın {isim}, {tutar} bağışınızla projemize katkı sunduğunuz için çok teşekkür ederiz.',
        footer: 'Hep daha iyiye - {kurum}',
        institution: 'Hilal İnsani Yardım Derneği'
    };
    const defaultMessage = 'Sayın {isim},\n{kurum} için yaptığınız {tarih} tarihli {tutar} bağışınız için teşekkür ederiz.\nBağış kodu: {bagis_no}\nBağış tarihi: {tarih}\nBağış sertifikanız ektedir.\nAllah Hayrınızı İzzeti İkramında Kabul Eylesin.\nwww.hilalinsaniyardim.org';
    let settings = { ...defaults };
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
        if (saved && typeof saved === 'object') {
            for (const key of Object.keys(defaults)) {
                if (typeof saved[key] === 'string') settings[key] = saved[key];
            }
        }
    } catch { /* Storage may be disabled. */ }

    const imageCache = new Map();
    let fontsPromise, pdfLibraryPromise;
    let currentRow = null;
    let pdfFile = null;
    let pdfUrl = '';
    let pdfFields = null;
    let generation = 0;
    let busy = false;
    let previousFocus = null;
    let designDialog, manualDialog, designForm, manualForm, status;
    let designWarning, manualWarning;
    let calendar, calendarButton, calendarView;
    const ownedButtons = new Set();
    const escapePattern = /\{(isim|tutar|kurum|bagis_no|tarih)\}/g;
    const replaceFields = (text, fields) => text.replace(escapePattern, (_, key) => fields[key] || '');

    function cleanCell(cell) {
        if (!cell) return '';
        const copy = cell.cloneNode(true);
        copy.querySelectorAll('.small, .fm-cert-open, .fm-wa, .fm-wa-error').forEach(node => node.remove());
        return copy.textContent.replace(/\s+/g, ' ').trim();
    }

    function normalizeAmount(value) {
        const amount = String(value).trim().replace(/\s/g, '');
        if (/^\d+$/.test(amount)) return amount;
        if (/^\d{1,3}(?:\.\d{3})+,\d{1,2}$/.test(amount)) return amount.replace(/\./g, '').replace(',', '.');
        if (/^\d{1,3}(?:,\d{3})+\.\d{1,2}$/.test(amount)) return amount.replace(/,/g, '');
        if (/^\d+[.,]\d{1,2}$/.test(amount)) return amount.replace(',', '.');
        if (/^\d{1,3}(?:\.\d{3})+$/.test(amount)) return amount.replace(/\./g, '');
        if (/^\d{1,3}(?:,\d{3})+$/.test(amount)) return amount.replace(/,/g, '');
        return '';
    }

    function parseMoney(text) {
        const match = text.replace(/\u00a0/g, ' ').trim().match(/^(?:₺|€|\$|£)?\s*([\d][\d.,\s]*)\s*(TRY|TL|EUR|USD|GBP|₺|€|\$|£)?$/i);
        if (!match) return null;
        const amount = normalizeAmount(match[1]);
        const currencyMatch = text.match(/TRY|TL|EUR|USD|GBP|₺|€|\$|£/i);
        const currency = ({ TL: 'TRY', '₺': 'TRY', '€': 'EUR', '$': 'USD', '£': 'GBP' })[currencyMatch?.[0].toUpperCase()] || currencyMatch?.[0].toUpperCase() || '';
        if (!/^\d+(?:\.\d{1,2})?$/.test(amount) || !currency) return null;
        return { amount, currency };
    }

    function rowData(row) {
        const cells = [...row.cells];
        const nameCell = cells[2];
        const boldNames = [...(nameCell?.querySelectorAll('.bold') || [])].map(cleanCell).filter(Boolean);
        const name = boldNames.at(-1) || cleanCell(nameCell?.querySelector(':scope > div:not(.small):not(.bold)') || nameCell);
        const finalCell = cells.find(cell => cell.classList.contains('money')) || cells[cells.length - 1];
        const paymentMismatch = /Miktar\s+uyuşmazlığı/i.test(finalCell?.textContent || '');
        const paymentCopy = finalCell?.cloneNode(true);
        paymentCopy?.querySelectorAll('.eds-label').forEach(label => label.remove());
        const paidMoney = parseMoney(cleanCell(paymentCopy));
        const donationMoney = !paidMoney && paymentMismatch ? parseMoney(cleanCell(finalCell?.previousElementSibling)) : null;
        const money = paidMoney || donationMoney;
        const warning = donationMoney
            ? 'Ödemeler alanında miktar uyuşmazlığı var. Sertifika, ödeme tutarı doğrulanamadığı için bağış tutarıyla hazırlanıyor. Tutarı kontrol edin.'
            : paymentMismatch ? 'Ödemeler alanında miktar uyuşmazlığı var. Sertifikayı oluşturmadan önce tutarı kontrol edin.' : '';
        const dateCell = finalCell?.previousElementSibling?.previousElementSibling;
        const date = cleanCell(dateCell).match(/\b\d{2}\.\d{2}\.\d{4}\b/)?.[0] || '';
        const phoneContainer = cells[5]?.querySelector('a.fm-wa')?.parentElement ||
            [...(cells[5]?.querySelectorAll('div') || [])].find(div => div.querySelector('b')?.textContent.includes('GSM'));
        const phoneText = [...(phoneContainer?.childNodes || [])].filter(node => node.nodeType === 3).map(node => node.textContent).join(' ');
        let phone = phoneText.replace(/[^\d+]/g, '');
        if (!phone) {
            const link = row.querySelector('a.fm-wa');
            try { phone = new URL(link.href).pathname.replace(/\D/g, ''); } catch { /* Leave editable. */ }
        }
        if (phone.startsWith('00')) phone = '+' + phone.slice(2);
        else if (/^05\d{9}$/.test(phone)) phone = '+90' + phone.slice(1);
        else if (/^5\d{9}$/.test(phone)) phone = '+90' + phone;
        else if (phone && !phone.startsWith('+')) phone = '+' + phone;
        return {
            name,
            number: cleanCell(cells[3]),
            date,
            amount: money?.amount || '',
            currency: money?.currency || '',
            warning,
            amountSource: donationMoney ? 'donation' : paidMoney ? 'payment' : '',
            phone
        };
    }

    function safeUrl(value) {
        const url = new URL(value.trim());
        if (url.protocol !== 'https:' || url.username || url.password) throw new Error('Görsel bağlantısı HTTPS olmalıdır.');
        return url.href;
    }

    function assetUrl(value) {
        const url = safeUrl(value);
        for (const key of ['background', 'logo', 'left', 'right', 'footerImage']) {
            if (url === defaults[key]) return ASSET_BASE + url.split('/').pop();
        }
        return url;
    }

    function loadImage(value) {
        const url = assetUrl(value);
        if (imageCache.has(url)) return imageCache.get(url);
        const request = new Promise((resolve, reject) => {
            const image = new Image();
            image.crossOrigin = 'anonymous';
            const timeout = setTimeout(() => { image.src = ''; reject(new Error('Görsel yükleme süresi doldu.')); }, 20000);
            image.onload = () => {
                clearTimeout(timeout);
                if (!image.naturalWidth || image.naturalWidth * image.naturalHeight > 24000000) {
                    reject(new Error('Görsel boyutu geçersiz veya çok büyük.'));
                } else resolve(image);
            };
            image.onerror = () => { clearTimeout(timeout); reject(new Error('Görsel yüklenemedi. Bağlantıyı ve sitenin CORS iznini kontrol edin.')); };
            image.src = url;
        });
        imageCache.set(url, request);
        request.catch(() => imageCache.delete(url));
        return request;
    }

    function loadFonts() {
        if (!fontsPromise) {
            fontsPromise = Promise.all([
                ['Regular', '400', 'normal'], ['Bold', '700', 'normal'],
                ['Italic', '400', 'italic'], ['BoldItalic', '700', 'italic']
            ].map(async ([name, weight, style]) => {
                const face = new FontFace('HilalCertificateSerif', `url("${ASSET_BASE}PT_Serif-Web-${name}.ttf")`, { weight, style });
                await face.load();
                document.fonts.add(face);
            })).catch(error => { fontsPromise = null; throw new Error('Sertifika yazı tipi yüklenemedi. ' + error.message); });
        }
        return fontsPromise;
    }

    function loadPdfLibrary() {
        if (window.jspdf?.jsPDF) return Promise.resolve();
        if (!pdfLibraryPromise) {
            pdfLibraryPromise = new Promise((resolve, reject) => {
                const script = document.createElement('script');
                const timeout = setTimeout(() => { script.remove(); reject(new Error('PDF kitaplığı yükleme süresi doldu.')); }, 20000);
                script.src = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
                script.onload = () => { clearTimeout(timeout); if (window.jspdf?.jsPDF) resolve(); else reject(new Error('PDF kitaplığı başlatılamadı.')); };
                script.onerror = () => { clearTimeout(timeout); script.remove(); reject(new Error('PDF kitaplığı yüklenemedi.')); };
                document.head.appendChild(script);
            }).catch(error => { pdfLibraryPromise = null; throw error; });
        }
        return pdfLibraryPromise;
    }

    function validDate(value) {
        const parts = /^(\d{2})\.(\d{2})\.(\d{4})$/.exec(value);
        if (!parts) return null;
        const date = new Date(0);
        date.setHours(12, 0, 0, 0);
        date.setFullYear(+parts[3], +parts[2] - 1, +parts[1]);
        return date.getDate() === +parts[1] && date.getMonth() === +parts[2] - 1 && date.getFullYear() === +parts[3] ? date : null;
    }

    function documentFields(values) {
        const fields = values || Object.fromEntries(
            ['name', 'number', 'date', 'amount', 'currency'].map(key => [key, manualForm.elements[key].value])
        );
        const name = fields.name.trim();
        const number = fields.number.trim();
        const date = fields.date.trim();
        const rawAmount = normalizeAmount(fields.amount);
        if (!name || !number || !validDate(date)) throw new Error('İsim, bağış kodu ve geçerli bir tarih girin.');
        if (!/^\d+(?:\.\d{1,2})?$/.test(rawAmount) || !Number.isFinite(Number(rawAmount)) || Number(rawAmount) <= 0) {
            if (values && !rawAmount) throw new Error('Bu satırda kullanılabilir bir tutar bulunamadı. Manuel sertifika / WhatsApp bölümünden tutarı kontrol edip girin.');
            throw new Error('Sıfırdan büyük, en fazla iki ondalıklı bir tutar girin.');
        }
        if (!['TRY', 'EUR', 'USD', 'GBP'].includes(fields.currency)) throw new Error('Para birimini seçin.');
        const amount = Number(rawAmount).toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' ' + fields.currency;
        return { isim: name, bagis_no: number, tarih: date, tutar: amount, kurum: settings.institution };
    }

    function say(message, error = false) {
        status.textContent = message;
        status.classList.toggle('is-error', error);
    }

    function clearPdf() {
        generation++;
        if (pdfUrl) URL.revokeObjectURL(pdfUrl);
        pdfUrl = '';
        pdfFile = null;
        pdfFields = null;
        if (manualDialog) {
            for (const action of ['download', 'whatsapp', 'share']) manualDialog.querySelector(`[data-action="${action}"]`).disabled = true;
        }
    }

    function wrapText(ctx, text, width) {
        const lines = [];
        for (const paragraph of text.split('\n')) {
            let line = '';
            for (const word of paragraph.split(/\s+/).filter(Boolean)) {
                if (ctx.measureText(word).width > width) {
                    if (line) { lines.push(line); line = ''; }
                    for (const char of word) {
                        if (line && ctx.measureText(line + char).width > width) { lines.push(line); line = char; }
                        else line += char;
                    }
                } else if (line && ctx.measureText(line + ' ' + word).width > width) { lines.push(line); line = word; }
                else line += (line ? ' ' : '') + word;
            }
            lines.push(line);
        }
        return lines;
    }

    async function renderCertificate(fields, body) {
        const [background, logo, left, right, footerImage] = await Promise.all([
            ...['background', 'logo', 'left', 'right', 'footerImage'].map(key => loadImage(settings[key])),
            loadFonts(), loadPdfLibrary()
        ]);
        const canvas = document.createElement('canvas');
        const scale = 200 / 25.4;
        canvas.width = 2339;
        canvas.height = 1654;
        const ctx = canvas.getContext('2d');
        if (!ctx) throw new Error('Tarayıcı sertifika çizimini desteklemiyor.');
        ctx.scale(scale, scale);
        ctx.fillStyle = '#fff6e9';
        ctx.fillRect(0, 0, 297, 210);
        ctx.drawImage(background, 0, 0, 297, 210);

        function imageContain(image, x, y, w, h) {
            const factor = Math.min(w / image.naturalWidth, h / image.naturalHeight);
            const iw = image.naturalWidth * factor, ih = image.naturalHeight * factor;
            ctx.drawImage(image, x + (w - iw) / 2, y + (h - ih) / 2, iw, ih);
        }
        function text(value, x, y, w, h, size, weight = '400', style = 'normal', color = '#75131b', maxLines = 1, boldAmount = false) {
            let fontSize = size * 25.4 / 72;
            let lines;
            const setFont = (fontWeight = weight) => { ctx.font = `${style} ${fontWeight} ${fontSize}px HilalCertificateSerif`; };
            const measure = line => {
                if (!boldAmount) { setFont(); return ctx.measureText(line).width; }
                return line.split(fields.tutar).reduce((sum, part, index) => {
                    setFont(); sum += ctx.measureText(part).width;
                    if (index) { setFont('700'); sum += ctx.measureText(fields.tutar).width; }
                    return sum;
                }, 0);
            };
            for (; fontSize >= 1.8; fontSize -= 0.15) {
                setFont();
                lines = wrapText(ctx, value, w);
                if (lines.length <= maxLines && lines.length * fontSize * 1.2 <= h && lines.every(line => measure(line) <= w)) break;
            }
            if (fontSize < 1.8) throw new Error('Sertifika metni ayrılan alana sığmıyor. Metni kısaltın.');
            ctx.fillStyle = color;
            ctx.textAlign = 'left';
            ctx.textBaseline = 'middle';
            lines.forEach((line, index) => {
                const lineY = y + h / 2 + (index - (lines.length - 1) / 2) * fontSize * 1.2;
                let lineX = x + (w - measure(line)) / 2;
                if (!boldAmount) { setFont(); ctx.fillText(line, lineX, lineY); }
                else {
                    const chunks = line.split(fields.tutar);
                    chunks.forEach((chunk, part) => {
                        if (part) { setFont('700'); ctx.fillText(fields.tutar, lineX, lineY); lineX += ctx.measureText(fields.tutar).width; }
                        setFont(); ctx.fillText(chunk, lineX, lineY); lineX += ctx.measureText(chunk).width;
                    });
                }
            });
        }
        function line(x1, y1, x2, y2, width = 0.15) {
            ctx.beginPath(); ctx.strokeStyle = '#c59144'; ctx.lineWidth = width;
            ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
        }
        imageContain(logo, 124, 60, 49, 35);
        imageContain(left, 62, 92, 24, 23);
        imageContain(right, 211, 92, 24, 23);
        text(replaceFields(settings.title, fields), 86, 94.5, 125, 20, 45, '700', 'italic');
        text(fields.isim, 91, 119.2, 115, 16, 35.5, '700', 'normal', '#75131b', 2);
        for (const [x, value, label] of [[37, fields.bagis_no, 'Bağış Numarası'], [218, fields.tarih, 'Bağış Tarihi']]) {
            text(value, x, 121, 42, 7.5, 16, '700');
            line(x, 129.8, x + 42, 129.8);
            text(label, x, 131, 42, 5, 10, '400', 'normal', '#311911');
        }
        line(88.5, 122.5, 88.5, 135);
        line(208.5, 122.5, 208.5, 135);
        for (let pixel = 0; pixel < Math.round(13 * scale); pixel++) {
            const t = pixel / (13 * scale);
            const inset = 5 * (1 - Math.sin(Math.PI * t));
            ctx.fillStyle = `rgb(${246 - Math.floor(5 * t)},${224 - Math.floor(8 * t)},${189 - Math.floor(9 * t)})`;
            ctx.fillRect(94 + inset, 137.5 + pixel / scale, 109 - 2 * inset, 1 / scale + 0.02);
        }
        // The amount ribbon deliberately contains no institution name.
        text(fields.tutar, 99, 139.2, 99, 10, 19, '700');
        text(replaceFields(body, fields), 44, 154.5, 209, 15, 16, '400', 'italic', '#301913', 2, true);
        imageContain(footerImage, 88, 168, 121, 17);
        text(replaceFields(settings.footer, fields), 88, 190, 121, 11, 19, '400', 'italic', '#fff6e7');
        line(65, 195, 87, 195, 0.35); line(210, 195, 232, 195, 0.35);
        const pdf = new window.jspdf.jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
        pdf.addImage(canvas.toDataURL('image/jpeg', 0.92), 'JPEG', 0, 0, 297, 210);
        pdf.setProperties({ title: 'Bağış Sertifikası', author: settings.institution });
        const safeNumber = fields.bagis_no.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 60) || 'bagis';
        return new File([pdf.output('blob')], `Hilal-Sertifika-${safeNumber}.pdf`, { type: 'application/pdf' });
    }

    function download(file) {
        const url = URL.createObjectURL(file);
        const link = document.createElement('a');
        link.href = url; link.download = file.name;
        document.body.appendChild(link); link.click(); link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 60000);
    }

    function button(label, action, className = '') {
        const node = document.createElement('button');
        node.type = 'button'; node.textContent = label; node.dataset.action = action;
        node.className = className;
        return node;
    }

    function field(form, name, labelText, value, options = {}) {
        const label = document.createElement('label');
        label.className = 'fm-cert-field';
        const title = document.createElement('span'); title.textContent = labelText;
        const input = document.createElement(options.multiline ? 'textarea' : 'input');
        input.name = name; input.value = value; input.maxLength = options.max || 300;
        if (options.multiline) input.rows = options.rows || 3;
        else input.type = options.type || 'text';
        input.required = !!options.required;
        if (options.inputMode) input.inputMode = options.inputMode;
        label.append(title, input); form.appendChild(label);
        return input;
    }

    function paragraph(text, className = 'fm-cert-help') {
        const node = document.createElement('p'); node.textContent = text; node.className = className; return node;
    }

    function makeDialog(title) {
        const dialog = document.createElement('dialog');
        dialog.className = 'fm-cert-dialog';
        const heading = document.createElement('header');
        const name = document.createElement('h2'); name.textContent = title;
        const close = button('×', 'close', 'fm-cert-close'); close.setAttribute('aria-label', 'Kapat');
        heading.append(name, close); dialog.appendChild(heading);
        close.onclick = () => dialog.close();
        dialog.addEventListener('click', event => {
            if (event.target !== dialog) return;
            const rect = dialog.getBoundingClientRect();
            if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
        });
        document.body.appendChild(dialog);
        return dialog;
    }

    function readDesign() {
        if (!designForm.reportValidity()) return null;
        const next = {};
        for (const key of Object.keys(defaults)) next[key] = designForm.elements[key].value.trim();
        for (const key of ['background', 'logo', 'left', 'right', 'footerImage']) safeUrl(next[key]);
        settings = next;
        return next;
    }

    function saveDesign() {
        if (!readDesign()) return false;
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(settings)); }
        catch { /* A session can still use the design without persistent storage. */ }
        return true;
    }

    function buildPanels() {
        if (designDialog) return;
        designDialog = makeDialog('Bağış sertifikası tasarımı');
        designDialog.classList.add('fm-cert-design-dialog', 'fm-cert-toolbar-dialog');
        designDialog.appendChild(paragraph('Tasarım ayarları bu tarayıcıda saklanır. Bağışçı bilgileri ve PDF sunucuya gönderilmez.'));
        designWarning = paragraph('', 'fm-cert-warning'); designWarning.hidden = true;
        designDialog.appendChild(designWarning);
        designForm = document.createElement('form'); designForm.className = 'fm-cert-design-form';
        const grid = document.createElement('div'); grid.className = 'fm-cert-assets';
        for (const [key, label] of [['background', 'Arka plan'], ['logo', 'Hilal logosu'], ['left', 'Sol ikon'], ['right', 'Sağ ikon'], ['footerImage', 'Alt süsleme görseli']]) {
            const card = document.createElement('div');
            if (key === 'footerImage') card.className = 'fm-cert-asset-footer';
            const image = document.createElement('img'); image.alt = label; image.loading = 'lazy'; image.referrerPolicy = 'no-referrer';
            const input = field(card, key, label + ' bağlantısı', settings[key], { max: 2000, type: 'url', required: true });
            card.prepend(image); grid.appendChild(card);
            const update = () => {
                try { image.src = safeUrl(input.value); image.hidden = false; }
                catch { image.removeAttribute('src'); image.hidden = true; }
            };
            input.addEventListener('change', update); update();
        }
        designForm.appendChild(grid);
        field(designForm, 'institution', 'Kurum adı', settings.institution, { max: 120, required: true });
        field(designForm, 'title', 'Sertifika başlığı', settings.title, { max: 70, required: true });
        field(designForm, 'body', 'Destek açıklaması', settings.body, { multiline: true, max: 300 });
        field(designForm, 'footer', 'Alt satır', settings.footer, { max: 120 });
        designForm.appendChild(paragraph('Kısa kodlar: {isim}  {tutar}  {kurum}  {bagis_no}  {tarih}. Ortadaki şeritte yalnızca tutar ve para birimi yer alır.'));
        const actions = document.createElement('div'); actions.className = 'fm-cert-actions';
        const save = button('Tasarımı kaydet', 'save-design', 'fm-cert-primary');
        const preview = button('Tasarımı PDF olarak önizle / indir', 'preview');
        const manual = button('Manuel sertifika / WhatsApp', 'manual');
        actions.append(save, preview, manual);
        const header = designDialog.querySelector('header');
        header.insertBefore(actions, header.querySelector('.fm-cert-close'));
        const designStatus = paragraph('', 'fm-cert-status'); designStatus.setAttribute('role', 'status'); designForm.prepend(designStatus);
        designDialog.appendChild(designForm);
        designForm.onsubmit = event => event.preventDefault();
        save.onclick = () => {
            try { if (saveDesign()) designStatus.textContent = 'Tasarım kaydedildi. Bağışçı bilgileri saklanmadı.'; }
            catch (error) { designStatus.textContent = error.message; }
        };
        manual.onclick = () => {
            try { if (saveDesign()) openManual(); }
            catch (error) { designStatus.textContent = error.message; }
        };
        preview.onclick = async () => {
            if (preview.disabled) return;
            try {
                if (!saveDesign()) return;
                const fields = documentFields(rowData(currentRow));
                preview.disabled = true; designStatus.textContent = 'Seçili bağışın sertifikası hazırlanıyor…';
                const file = await renderCertificate(fields, settings.body);
                if (!designDialog.isConnected || !designDialog.open) return;
                download(file); designStatus.textContent = fields.bagis_no + ' sertifikası indirildi.';
            } catch (error) { designStatus.textContent = error.message; }
            finally { preview.disabled = false; }
        };
        designDialog.addEventListener('close', () => { if (!manualDialog.open) previousFocus?.focus(); });

        manualDialog = makeDialog('Manuel sertifika / WhatsApp');
        manualDialog.classList.add('fm-cert-toolbar-dialog');
        manualDialog.appendChild(paragraph('Bilgiler seçtiğiniz bağış satırından alınır. Oluşturmadan önce kontrol edebilir ve değiştirebilirsiniz.'));
        manualWarning = paragraph('', 'fm-cert-warning'); manualWarning.hidden = true;
        manualDialog.appendChild(manualWarning);
        manualForm = document.createElement('form'); manualForm.className = 'fm-cert-manual-form';
        manualForm.id = 'fm-cert-manual-form';
        const dataGrid = document.createElement('div'); dataGrid.className = 'fm-cert-grid';
        field(dataGrid, 'number', 'Bağış kodu', '', { max: 40, required: true });
        const dateInput = field(dataGrid, 'date', 'Ödeme tarihi', '', { max: 10, required: true, inputMode: 'numeric' });
        dateInput.placeholder = 'GG.AA.YYYY';
        const dateLabel = dateInput.parentElement; dateLabel.classList.add('fm-cert-date-field');
        calendarButton = button('Takvim', 'calendar'); calendarButton.setAttribute('aria-expanded', 'false');
        calendar = document.createElement('div'); calendar.className = 'fm-cert-calendar'; calendar.hidden = true;
        calendar.setAttribute('role', 'group'); calendar.setAttribute('aria-label', 'Türkçe takvim');
        dateLabel.append(calendarButton, calendar);
        field(dataGrid, 'name', 'Bağışçının adı soyadı', '', { max: 120, required: true });
        field(dataGrid, 'amount', 'Ödenen son tutar', '', { max: 25, required: true, inputMode: 'decimal' });
        const currencyLabel = document.createElement('label'); currencyLabel.className = 'fm-cert-field';
        const currencyTitle = document.createElement('span'); currencyTitle.textContent = 'Para birimi';
        const currency = document.createElement('select'); currency.name = 'currency'; currency.required = true;
        for (const code of ['', 'TRY', 'EUR', 'USD', 'GBP']) currency.add(new Option(code || 'Seçin', code));
        currencyLabel.append(currencyTitle, currency); dataGrid.appendChild(currencyLabel);
        manualForm.appendChild(dataGrid);
        field(manualForm, 'body', 'Sertifika destek açıklaması', settings.body, { multiline: true, max: 300 });
        manualForm.appendChild(paragraph('Kısa kodlar: {isim}  {tutar}  {kurum}  {bagis_no}  {tarih}'));
        const recipientTitle = document.createElement('h3'); recipientTitle.textContent = 'WhatsApp alıcısı ve mesajı'; manualForm.appendChild(recipientTitle);
        field(manualForm, 'phone', 'WhatsApp numarası — ülke koduyla birlikte', '', { max: 25, type: 'tel' });
        field(manualForm, 'message', 'WhatsApp mesajı', defaultMessage, { multiline: true, max: 1000, rows: 7 });
        manualForm.appendChild(paragraph('WhatsApp’ta Aç, hazır metni seçili numaraya açar; PDF’yi sohbete siz eklersiniz. PDF ve Metni Paylaş, desteklenen cihazlarda uygulama ve alıcı seçimini açar. Bu düğmeler mesaj göndermez ve numaranın WhatsApp hesabı olduğunu doğrulamaz.'));
        const manualActions = document.createElement('div'); manualActions.className = 'fm-cert-actions';
        const generate = button('Sertifikayı oluştur', 'generate', 'fm-cert-primary'); generate.type = 'submit';
        generate.setAttribute('form', manualForm.id);
        const downloadButton = button('İndir', 'download');
        const whatsapp = button('WhatsApp’ta Aç', 'whatsapp');
        const share = button('PDF ve Metni Paylaş', 'share');
        manualActions.append(generate, downloadButton, whatsapp, share);
        const manualHeader = manualDialog.querySelector('header');
        manualHeader.insertBefore(manualActions, manualHeader.querySelector('.fm-cert-close'));
        status = paragraph('', 'fm-cert-status'); status.setAttribute('role', 'status'); status.setAttribute('aria-live', 'polite'); manualForm.appendChild(status);
        manualDialog.appendChild(manualForm); clearPdf();
        manualDialog.addEventListener('close', () => { clearPdf(); hideCalendar(); designDialog.querySelector('[data-action="manual"]').focus(); });
        manualDialog.addEventListener('cancel', event => { if (!calendar.hidden) { event.preventDefault(); hideCalendar(); } });
        calendarButton.onclick = () => {
            if (!calendar.hidden) return hideCalendar();
            calendarView = validDate(dateInput.value) || new Date(); calendarView.setDate(1);
            drawCalendar(); calendar.hidden = false; calendarButton.setAttribute('aria-expanded', 'true');
        };
        manualDialog.addEventListener('click', event => { if (!dateLabel.contains(event.target)) hideCalendar(); });
        manualForm.addEventListener('input', event => {
            if (['name', 'number', 'date', 'amount', 'currency', 'body'].includes(event.target.name)) {
                clearPdf(); say('Bilgiler değişti; sertifikayı yeniden oluşturun.');
            }
        });
        manualForm.addEventListener('submit', async event => {
            event.preventDefault();
            if (busy || !manualForm.reportValidity()) return;
            clearPdf(); const token = generation;
            busy = true; generate.disabled = true; say('Sertifika hazırlanıyor…');
            try {
                const fields = documentFields();
                const file = await renderCertificate(fields, manualForm.elements.body.value);
                if (token !== generation || !manualDialog.open) return;
                pdfFile = file; pdfFields = fields; pdfUrl = URL.createObjectURL(file);
                downloadButton.disabled = false; whatsapp.disabled = false;
                let canShare = false;
                try { canShare = !!navigator.canShare?.({ files: [file] }); } catch { /* File sharing unsupported. */ }
                share.disabled = !canShare;
                share.title = canShare ? '' : 'Bu tarayıcı dosya paylaşımını desteklemiyor. PDF’yi indirip sohbete ekleyin.';
                say('Sertifika hazır. PDF sunucuda saklanmadı.');
            } catch (error) { if (token === generation) say(error.message, true); }
            finally { busy = false; generate.disabled = false; }
        });
        downloadButton.onclick = () => {
            if (!pdfFile || !pdfUrl) return;
            const link = document.createElement('a'); link.href = pdfUrl; link.download = pdfFile.name;
            document.body.appendChild(link); link.click(); link.remove();
        };
        whatsapp.onclick = () => {
            if (!pdfFile || !pdfFields) return;
            let phone = manualForm.elements.phone.value.trim();
            if (!/^[+\d\s()-]+$/.test(phone)) return say('Telefon numarasını ülke koduyla girin.', true);
            phone = phone.replace(/\D/g, '');
            if (phone.startsWith('00')) phone = phone.slice(2);
            if (!/^[1-9]\d{6,14}$/.test(phone)) return say('Telefon numarasını ülke koduyla birlikte kontrol edin.', true);
            window.open('https://wa.me/' + phone + '?text=' + encodeURIComponent(replaceFields(manualForm.elements.message.value, pdfFields)), '_blank', 'noopener,noreferrer');
            say('Hazır mesaj WhatsApp’ta açıldı. İndirdiğiniz PDF’yi sohbete ekleyip gönderin.');
        };
        share.onclick = async () => {
            if (!pdfFile || !pdfFields || !navigator.share) return;
            try {
                await navigator.share({ files: [pdfFile], title: 'Bağış Sertifikası', text: replaceFields(manualForm.elements.message.value, pdfFields) });
                say('Paylaşım ekranı kapandı. Gönderim durumunu seçtiğiniz uygulamadan kontrol edin.');
            } catch (error) { say(error.name === 'AbortError' ? 'Paylaşım iptal edildi; PDF hazır kalır.' : 'Paylaşım açılamadı. PDF’yi indirip sohbete ekleyebilirsiniz.', error.name !== 'AbortError'); }
        };
    }

    function hideCalendar() {
        if (calendar) calendar.hidden = true;
        calendarButton?.setAttribute('aria-expanded', 'false');
    }

    function drawCalendar() {
        const months = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
        calendar.replaceChildren();
        const head = document.createElement('div'); head.className = 'fm-cert-calendar-head';
        const prev = button('‹', 'prev-month'), next = button('›', 'next-month');
        prev.setAttribute('aria-label', 'Önceki ay'); next.setAttribute('aria-label', 'Sonraki ay');
        const month = document.createElement('select'); month.setAttribute('aria-label', 'Ay');
        months.forEach((label, index) => month.add(new Option(label, index))); month.value = calendarView.getMonth();
        const year = document.createElement('select'); year.setAttribute('aria-label', 'Yıl');
        for (let value = calendarView.getFullYear() - 100; value <= calendarView.getFullYear() + 20; value++) year.add(new Option(value, value));
        year.value = calendarView.getFullYear();
        prev.onclick = () => { calendarView.setMonth(calendarView.getMonth() - 1); drawCalendar(); };
        next.onclick = () => { calendarView.setMonth(calendarView.getMonth() + 1); drawCalendar(); };
        month.onchange = () => { calendarView.setMonth(+month.value); drawCalendar(); };
        year.onchange = () => { calendarView.setFullYear(+year.value); drawCalendar(); };
        head.append(prev, month, year, next); calendar.appendChild(head);
        const grid = document.createElement('div'); grid.className = 'fm-cert-calendar-grid';
        for (const label of ['Pt', 'Sa', 'Ça', 'Pe', 'Cu', 'Ct', 'Pz']) { const cell = document.createElement('strong'); cell.textContent = label; grid.appendChild(cell); }
        const first = new Date(calendarView); first.setDate(1);
        const offset = (first.getDay() + 6) % 7;
        for (let index = 0; index < 42; index++) {
            const date = new Date(first); date.setDate(index - offset + 1);
            const value = `${String(date.getDate()).padStart(2, '0')}.${String(date.getMonth() + 1).padStart(2, '0')}.${date.getFullYear()}`;
            const cell = button(String(date.getDate()), 'choose-date'); cell.dataset.date = value;
            cell.setAttribute('aria-label', `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`);
            cell.classList.toggle('is-other-month', date.getMonth() !== first.getMonth());
            cell.classList.toggle('is-selected', value === manualForm.elements.date.value);
            cell.onclick = () => {
                manualForm.elements.date.value = value;
                manualForm.elements.date.dispatchEvent(new Event('input', { bubbles: true }));
                hideCalendar(); calendarButton.focus();
            };
            grid.appendChild(cell);
        }
        calendar.appendChild(grid);
    }

    function openManual() {
        clearPdf(); hideCalendar(); manualForm.reset();
        const values = rowData(currentRow);
        updateRowWarnings(values);
        for (const key of ['name', 'number', 'date', 'amount', 'currency', 'phone']) manualForm.elements[key].value = values[key];
        manualForm.elements.amount.parentElement.querySelector('span').textContent = values.amountSource === 'donation' ? 'Bağış tutarı (ödeme uyuşmazlığı)' : 'Ödenen son tutar';
        manualForm.elements.body.value = settings.body;
        manualForm.elements.message.value = defaultMessage;
        say('Satır bilgilerini kontrol edip sertifikayı oluşturun.');
        manualDialog.showModal();
    }

    function updateRowWarnings(values) {
        for (const node of [designWarning, manualWarning]) {
            node.textContent = values.warning;
            node.hidden = !values.warning;
        }
    }

    function scan() {
        const iframe = fmFindDonationIframe();
        if (!iframe) return;
        let doc;
        try { doc = iframe.contentDocument || iframe.contentWindow.document; } catch { return; }
        doc.querySelectorAll('a.fm-wa').forEach(link => {
            const row = link.closest('tr[onclick*="edit_order"]');
            if (!row || link.parentElement.querySelector('.fm-cert-open')) return;
            const node = doc.createElement('button');
            node.type = 'button'; node.className = 'fm-cert-open'; node.title = 'Bağış sertifikası / WhatsApp';
            node.setAttribute('aria-label', 'PDF bağış sertifikası hazırla');
            node.style.cssText = 'display:inline-flex;align-items:center;justify-content:center;vertical-align:middle;margin-left:7px;width:38px;height:42px;border:1px solid #d4ded6;border-radius:6px;background:rgb(242 242 247);color:#7b1720;cursor:pointer;padding:4px;';
            node.innerHTML = '<svg width="27" height="32" viewBox="0 0 27 32" aria-hidden="true"><path d="M5 1h11l7 7v22H5z" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M16 1v8h7" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="1" y="16" width="25" height="11" rx="2" fill="currentColor"/><text x="13.5" y="24" text-anchor="middle" fill="white" font-size="9" font-family="Arial" font-weight="bold">PDF</text></svg>';
            node.addEventListener('click', event => {
                event.preventDefault(); event.stopPropagation(); event.stopImmediatePropagation();
                currentRow = row; previousFocus = node; buildPanels();
                updateRowWarnings(rowData(row));
                if (!designDialog.open) designDialog.showModal();
            }, true);
            link.insertAdjacentElement('afterend', node); ownedButtons.add(node);
        });
        for (const node of ownedButtons) if (!node.isConnected) ownedButtons.delete(node);
    }

    const timer = setInterval(scan, 4000);
    window.__fmCertificates = {
        destroy() {
            clearInterval(timer); clearPdf(); generation++;
            designDialog?.remove(); manualDialog?.remove();
            for (const node of ownedButtons) node.remove();
            ownedButtons.clear(); imageCache.clear();
        }
    };
    scan();
})();
