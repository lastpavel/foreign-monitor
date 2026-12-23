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
