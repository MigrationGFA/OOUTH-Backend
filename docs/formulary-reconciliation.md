# Formulary reconciliation (dry run)

Generated 2026-12-02.

Source: Workbook C:\Users\ADMIN\Downloads\EMR_Full_Formulary_Nigeria_Cursor.xlsx.

Catalogue: seed 263 presentations. Live catalogue read: 263 rows. No rows were written.

No catalogue, stock, dispense, or prescription row was inserted, updated, or deleted. Running this script again only rewrites this report.

## Summary

- Workbook generics: 467 (354 adult, 113 paediatric).
- Presentations parsed: 1175.
- Already present: 337 (243 adult, 94 paediatric).
- Genuinely missing: 650 (517 adult, 133 paediatric). 471 of these would stay inactive until a pharmacist approves them.
- Duplicates and code collisions: 68.
- Pharmacist review: 766. These are not activated.

Existing rows have no adult or paediatric flag. A matching strength and form is reported as already present and is not copied into a second row.

## Already present

### Adult · Paracetamol

- Paracetamol — Tablet, 125 mg, Oral. Existing code `PARACETAMOL-TABL-125MG` (database). Workbook adult_paracetamol. No second row proposed.
- Paracetamol — Tablet, 500 mg, Oral. Existing code `PARA-500` (database). Workbook adult_paracetamol. No second row proposed.
- Paracetamol — Oral Liquid, 125 mg/5 mL, Oral. Existing code `PARACETAMOL-ORAL-125MG5ML` (database). Workbook adult_paracetamol. No second row proposed.
- Paracetamol — Injection, 150 mg/mL, Intravenous. Existing code `PARACETAMOL-INJE-150MGML` (database). Workbook adult_paracetamol. No second row proposed.
- Paracetamol — Suppository, 100 mg, Rectal. Existing code `PARACETAMOL-SUPP-100MG` (database). Workbook adult_paracetamol. No second row proposed.

### Adult · Acetylsalicylic acid (aspirin)

- Acetylsalicylic acid (aspirin) — Capsule, 300 mg, Oral. Existing code `ACETYLSALICY-CAPS-300MG` (database). Workbook adult_acetylsalicylic_acid_aspirin. No second row proposed.
- Acetylsalicylic acid (aspirin) — Tablet, 300 mg, Oral. Existing code `ACETYLSALICY-TABL-300MG` (database). Workbook adult_acetylsalicylic_acid_aspirin. No second row proposed.

### Adult · Ibuprofen

- Ibuprofen — Capsule, 200 mg, Oral. Existing code `IBUPROFEN-CAPS-200MG` (database). Workbook adult_ibuprofen. No second row proposed.
- Ibuprofen — Capsule, 400 mg, Oral. Existing code `IBUPROFEN-CAPS-400MG` (database). Workbook adult_ibuprofen. No second row proposed.
- Ibuprofen — Tablet, 200 mg, Oral. Existing code `IBUPROFEN-TABL-200MG` (database). Workbook adult_ibuprofen. No second row proposed.
- Ibuprofen — Tablet, 400 mg, Oral. Existing code `IBU-400` (database). Workbook adult_ibuprofen. No second row proposed.

### Adult · Naproxen

- Naproxen — Tablet, 250 mg, Oral. Existing code `NAPROXEN-TABL-250MG` (database). Workbook adult_naproxen. No second row proposed.
- Naproxen — Tablet, 500 mg, Oral. Existing code `NAPROXEN-TABL-500MG` (database). Workbook adult_naproxen. No second row proposed.

### Adult · Ketorolac

- Ketorolac — Injection, 30 mg/mL, Intravenous or intramuscular. Existing code `KETOROLAC-INJE-30MGML` (database). Workbook adult_ketorolac. No second row proposed.

### Adult · Tramadol

- Tramadol — Capsule, 50 mg, Oral. Existing code `TRAMADOL-CAPS-50MG` (database). Workbook adult_tramadol. No second row proposed.
- Tramadol — Capsule, 100 mg, Oral. Existing code `TRAMADOL-CAPS-100MG` (database). Workbook adult_tramadol. No second row proposed.
- Tramadol — Injection, 50 mg/mL, Intravenous or intramuscular. Existing code `TRAMADOL-INJE-50MGML` (database). Workbook adult_tramadol. No second row proposed.
- Tramadol — Injection, 100 mg/2 mL, Intravenous or intramuscular. Existing code `TRAMADOL-INJE-100MG2ML` (database). Workbook adult_tramadol. No second row proposed.

### Adult · Morphine

- Morphine — Oral Liquid, 10 mg/5 mL, Oral. Existing code `MORPHINE-ORAL-10MG5ML` (database). Workbook adult_morphine. No second row proposed.
- Morphine — Modified-Release Tablet, 10 mg, Oral. Existing code `MORPHINE-MODI-10MG` (database). Workbook adult_morphine. No second row proposed.
- Morphine — Modified-Release Tablet, 30 mg, Oral. Existing code `MORPHINE-MODI-30MG` (database). Workbook adult_morphine. No second row proposed.
- Morphine — Modified-Release Tablet, 60 mg, Oral. Existing code `MORPHINE-MODI-60MG` (database). Workbook adult_morphine. No second row proposed.

### Adult · Amoxicillin

- Amoxicillin — Capsule, 250 mg, Oral. Existing code `AMOXICILLIN-CAPS-250MG` (database). Workbook adult_amoxicillin. No second row proposed.
- Amoxicillin — Capsule, 500 mg, Oral. Existing code `AMOX-500` (database). Workbook adult_amoxicillin. No second row proposed.
- Amoxicillin — Tablet, 250 mg, Oral. Existing code `AMOXICILLIN-TABL-250MG` (database). Workbook adult_amoxicillin. No second row proposed.
- Amoxicillin — Tablet, 500 mg, Oral. Existing code `AMOXICILLIN-TABL-500MG` (database). Workbook adult_amoxicillin. No second row proposed.
- Amoxicillin — Oral Liquid, 125 mg/5 mL, Oral. Existing code `AMOXICILLIN-ORAL-125MG5ML` (database). Workbook adult_amoxicillin. No second row proposed.
- Amoxicillin — Oral Liquid, 250 mg/5 mL, Oral. Existing code `AMOXICILLIN-ORAL-250MG5ML` (database). Workbook adult_amoxicillin. No second row proposed.
- Amoxicillin — Injection, 250 mg, Intravenous or intramuscular. Existing code `AMOXICILLIN-INJE-250MG` (database). Workbook adult_amoxicillin. No second row proposed.
- Amoxicillin — Injection, 500 mg, Intravenous or intramuscular. Existing code `AMOXICILLIN-INJE-500MG` (database). Workbook adult_amoxicillin. No second row proposed.
- Amoxicillin — Injection, 1 g, Intravenous or intramuscular. Existing code `AMOXICILLIN-INJE-1G` (database). Workbook adult_amoxicillin. No second row proposed.

### Adult · Amoxicillin + clavulanic acid

- Amoxicillin + clavulanic acid — Tablet, 250 mg + 125 mg, Oral. Existing code `AMOXICILLINC-TABL-250MG125MG` (database). Workbook adult_amoxicillin_clavulanic_acid. No second row proposed.
- Amoxicillin + clavulanic acid — Tablet, 500 mg + 125 mg, Oral. Existing code `COAMOX-625` (database). Workbook adult_amoxicillin_clavulanic_acid. No second row proposed.
- Amoxicillin + clavulanic acid — Tablet, 875 mg + 125 mg, Oral. Existing code `AMOXICILLINC-TABL-875MG125MG` (database). Workbook adult_amoxicillin_clavulanic_acid. No second row proposed.
- Amoxicillin + clavulanic acid — Oral Liquid, 125 mg + 31.25 mg/5 mL, Oral. Existing code `AMOXICILLINC-ORAL-125MG3125MG5ML` (database). Workbook adult_amoxicillin_clavulanic_acid. No second row proposed.
- Amoxicillin + clavulanic acid — Oral Liquid, 250 mg + 62.5 mg/5 mL, Oral. Existing code `AMOXICILLINC-ORAL-250MG625MG5ML` (database). Workbook adult_amoxicillin_clavulanic_acid. No second row proposed.
- Amoxicillin + clavulanic acid — Injection, 500 mg + 100 mg, Intravenous. Existing code `AMOXICILLINC-INJE-500MG100MG` (database). Workbook adult_amoxicillin_clavulanic_acid. No second row proposed.
- Amoxicillin + clavulanic acid — Injection, 1 g + 200 mg, Intravenous. Existing code `AMOXICILLINC-INJE-1G200MG` (database). Workbook adult_amoxicillin_clavulanic_acid. No second row proposed.
- Amoxicillin + clavulanic acid — Tablet, 500/125 mg, Oral. Existing code `COAMOX-625` (database). Workbook adult_amoxicillin_clavulanic_acid. No second row proposed.
- Amoxicillin + clavulanic acid — Tablet, 875/125 mg, Oral. Existing code `AMOXICILLINC-TABL-875MG125MG` (database). Workbook adult_amoxicillin_clavulanic_acid. No second row proposed.
- Amoxicillin + clavulanic acid — Injection, 500/100 mg, Intravenous. Existing code `AMOXICILLINC-INJE-500MG100MG` (database). Workbook adult_amoxicillin_clavulanic_acid. No second row proposed.
- Amoxicillin + clavulanic acid — Injection, 1 g/200 mg, Intravenous. Existing code `AMOXICILLINC-INJE-1G200MG` (database). Workbook adult_amoxicillin_clavulanic_acid. No second row proposed.

### Adult · Ampicillin

- Ampicillin — Capsule, 250 mg, Oral. Existing code `AMPICILLIN-CAPS-250MG` (database). Workbook adult_ampicillin. No second row proposed.
- Ampicillin — Capsule, 500 mg, Oral. Existing code `AMPICILLIN-CAPS-500MG` (database). Workbook adult_ampicillin. No second row proposed.
- Ampicillin — Injection, 500 mg, Intravenous or intramuscular. Existing code `AMPICILLIN-INJE-500MG` (database). Workbook adult_ampicillin. No second row proposed.
- Ampicillin — Injection, 1 g, Intravenous or intramuscular. Existing code `AMPICILLIN-INJE-1G` (database). Workbook adult_ampicillin. No second row proposed.

### Adult · Benzylpenicillin

- Benzylpenicillin — Injection, 600 mg (1 million units), Intravenous or intramuscular. Existing code `BENZYLPENICI-INJE-600MG1MILLIONUNITS` (database). Workbook adult_benzylpenicillin. No second row proposed.
- Benzylpenicillin — Injection, 3 g (5 million units), Intravenous or intramuscular. Existing code `BENZYLPENICI-INJE-3G5MILLIONUNITS` (database). Workbook adult_benzylpenicillin. No second row proposed.

### Adult · Cephalexin

- Cephalexin — Capsule, 250 mg, Oral. Existing code `CEPHALEXIN-CAPS-250MG` (database). Workbook adult_cephalexin. No second row proposed.
- Cephalexin — Capsule, 500 mg, Oral. Existing code `CEPHALEXIN-CAPS-500MG` (database). Workbook adult_cephalexin. No second row proposed.
- Cephalexin — Oral Liquid, 125 mg/5 mL, Oral. Existing code `CEPHALEXIN-ORAL-125MG5ML` (database). Workbook adult_cephalexin. No second row proposed.
- Cephalexin — Oral Liquid, 250 mg/5 mL, Oral. Existing code `CEPHALEXIN-ORAL-250MG5ML` (database). Workbook adult_cephalexin. No second row proposed.

### Adult · Clindamycin

- Clindamycin — Capsule, 150 mg, Oral. Existing code `CLINDAMYCIN-CAPS-150MG` (database). Workbook adult_clindamycin. No second row proposed.
- Clindamycin — Capsule, 300 mg, Oral. Existing code `CLINDAMYCIN-CAPS-300MG` (database). Workbook adult_clindamycin. No second row proposed.
- Clindamycin — Injection, 150 mg/mL, Intravenous or intramuscular. Existing code `CLINDAMYCIN-INJE-150MGML` (database). Workbook adult_clindamycin. No second row proposed.

### Adult · Cloxacillin

- Cloxacillin — Capsule, 250 mg, Oral. Existing code `CLOXACILLIN-CAPS-250MG` (database). Workbook adult_cloxacillin. No second row proposed.
- Cloxacillin — Capsule, 500 mg, Oral. Existing code `CLOXACILLIN-CAPS-500MG` (database). Workbook adult_cloxacillin. No second row proposed.
- Cloxacillin — Oral Liquid, 125 mg/5 mL, Oral. Existing code `CLOXACILLIN-ORAL-125MG5ML` (database). Workbook adult_cloxacillin. No second row proposed.
- Cloxacillin — Injection, 500 mg, Intravenous or intramuscular. Existing code `CLOXACILLIN-INJE-500MG` (database). Workbook adult_cloxacillin. No second row proposed.

### Adult · Doxycycline

- Doxycycline — Capsule, 100 mg, Oral. Existing code `DOXYCYCLINE-CAPS-100MG` (database). Workbook adult_doxycycline. No second row proposed.

### Adult · Flucloxacillin

- Flucloxacillin — Capsule, 250 mg, Oral. Existing code `FLUCLOXACILL-CAPS-250MG` (database). Workbook adult_flucloxacillin. No second row proposed.
- Flucloxacillin — Capsule, 500 mg, Oral. Existing code `FLUCLOXACILL-CAPS-500MG` (database). Workbook adult_flucloxacillin. No second row proposed.
- Flucloxacillin — Oral Liquid, 125 mg/5 mL, Oral. Existing code `FLUCLOXACILL-ORAL-125MG5ML` (database). Workbook adult_flucloxacillin. No second row proposed.

### Adult · Gentamicin

- Gentamicin — Injection, 40 mg/mL (2 mL ampoule), Intravenous or intramuscular. Existing code `GENTAMICIN-INJE-40MGML2ML` (database). Workbook adult_gentamicin. No second row proposed.

### Adult · Metronidazole

- Metronidazole — Tablet, 200 mg, Oral. Existing code `METRONIDAZOL-TABL-200MG` (database). Workbook adult_metronidazole. No second row proposed.
- Metronidazole — Tablet, 400 mg, Oral. Existing code `METRONIDAZOL-TABL-400MG` (database). Workbook adult_metronidazole. No second row proposed.
- Metronidazole — Infusion, 500 mg/100 mL, Intravenous. Existing code `METRONIDAZOL-INFU-500MG100ML` (database). Workbook adult_metronidazole. No second row proposed.

### Adult · Nitrofurantoin

- Nitrofurantoin — Tablet, 50 mg, Oral. Existing code `NITROFURANTO-TABL-50MG` (database). Workbook adult_nitrofurantoin. No second row proposed.
- Nitrofurantoin — Tablet, 100 mg, Oral. Existing code `NITROFURANTO-TABL-100MG` (database). Workbook adult_nitrofurantoin. No second row proposed.

### Adult · Sulfamethoxazole + trimethoprim (co-trimoxazole)

- Sulfamethoxazole + trimethoprim (co-trimoxazole) — Tablet, 100 mg + 20 mg, Oral. Existing code `SULFAMETHOXA-TABL-100MG20MG` (database). Workbook adult_sulfamethoxazole_trimethoprim_co_trimoxazole. No second row proposed.
- Sulfamethoxazole + trimethoprim (co-trimoxazole) — Tablet, 400 mg + 80 mg, Oral. Existing code `SULFAMETHOXA-TABL-400MG80MG` (database). Workbook adult_sulfamethoxazole_trimethoprim_co_trimoxazole. No second row proposed.
- Sulfamethoxazole + trimethoprim (co-trimoxazole) — Tablet, 800 mg + 160 mg, Oral. Existing code `SULFAMETHOXA-TABL-800MG160MG` (database). Workbook adult_sulfamethoxazole_trimethoprim_co_trimoxazole. No second row proposed.
- Sulfamethoxazole + trimethoprim (co-trimoxazole) — Oral Liquid, 200 mg + 40 mg/5 mL, Oral. Existing code `SULFAMETHOXA-ORAL-200MG40MG5ML` (database). Workbook adult_sulfamethoxazole_trimethoprim_co_trimoxazole. No second row proposed.
- Sulfamethoxazole + trimethoprim (co-trimoxazole) — Injection, 80 mg + 16 mg/mL, Intravenous. Existing code `SULFAMETHOXA-INJE-80MG16MGML` (database). Workbook adult_sulfamethoxazole_trimethoprim_co_trimoxazole. No second row proposed.
- Sulfamethoxazole + trimethoprim (co-trimoxazole) — Tablet, 100/20 mg, Oral. Existing code `SULFAMETHOXA-TABL-100MG20MG` (database). Workbook adult_sulfamethoxazole_trimethoprim_co_trimoxazole. No second row proposed.
- Sulfamethoxazole + trimethoprim (co-trimoxazole) — Tablet, 400/80 mg, Oral. Existing code `SULFAMETHOXA-TABL-400MG80MG` (database). Workbook adult_sulfamethoxazole_trimethoprim_co_trimoxazole. No second row proposed.
- Sulfamethoxazole + trimethoprim (co-trimoxazole) — Tablet, 800/160 mg, Oral. Existing code `SULFAMETHOXA-TABL-800MG160MG` (database). Workbook adult_sulfamethoxazole_trimethoprim_co_trimoxazole. No second row proposed.
- Sulfamethoxazole + trimethoprim (co-trimoxazole) — Oral Liquid, 200/40 mg per 5 mL, Oral. Existing code `SULFAMETHOXA-ORAL-200MG40MG5ML` (database). Workbook adult_sulfamethoxazole_trimethoprim_co_trimoxazole. No second row proposed.

### Adult · Azithromycin

- Azithromycin — Tablet, 250 mg, Oral. Existing code `AZITHROMYCIN-TABL-250MG` (database). Workbook adult_azithromycin. No second row proposed.
- Azithromycin — Tablet, 500 mg, Oral. Existing code `AZITHROMYCIN-TABL-500MG` (database). Workbook adult_azithromycin. No second row proposed.
- Azithromycin — Oral Liquid, 200 mg/5 mL, Oral. Existing code `AZITHROMYCIN-ORAL-200MG5ML` (database). Workbook adult_azithromycin. No second row proposed.

### Adult · Cefixime

- Cefixime — Capsule, 200 mg, Oral. Existing code `CEFIXIME-CAPS-200MG` (database). Workbook adult_cefixime. No second row proposed.
- Cefixime — Capsule, 400 mg, Oral. Existing code `CEFIXIME-CAPS-400MG` (database). Workbook adult_cefixime. No second row proposed.
- Cefixime — Tablet, 200 mg, Oral. Existing code `CEFIXIME-TABL-200MG` (database). Workbook adult_cefixime. No second row proposed.
- Cefixime — Tablet, 400 mg, Oral. Existing code `CEFIXIME-TABL-400MG` (database). Workbook adult_cefixime. No second row proposed.
- Cefixime — Oral Liquid, 100 mg/5 mL, Oral. Existing code `CEFIXIME-ORAL-100MG5ML` (database). Workbook adult_cefixime. No second row proposed.

### Adult · Ceftriaxone

- Ceftriaxone — Injection, 250 mg, Intravenous or intramuscular. Existing code `CEFTRIAXONE-INJE-250MG` (database). Workbook adult_ceftriaxone. No second row proposed.
- Ceftriaxone — Injection, 500 mg, Intravenous or intramuscular. Existing code `CEFTRIAXONE-INJE-500MG` (database). Workbook adult_ceftriaxone. No second row proposed.
- Ceftriaxone — Injection, 1 g, Intravenous or intramuscular. Existing code `CEFTRIAXONE-INJE-1G` (database). Workbook adult_ceftriaxone. No second row proposed.
- Ceftriaxone — Injection, 1 g vial (other market presentations require local label validation), Intravenous or intramuscular. Existing code `CEFTRIAXONE-INJE-1G` (database). Workbook adult_ceftriaxone. No second row proposed.

### Adult · Cefuroxime

- Cefuroxime — Tablet, 250 mg, Oral. Existing code `CEFUROXIME-TABL-250MG` (database). Workbook adult_cefuroxime. No second row proposed.
- Cefuroxime — Tablet, 500 mg, Oral. Existing code `CEFUROXIME-TABL-500MG` (database). Workbook adult_cefuroxime. No second row proposed.
- Cefuroxime — Injection, 750 mg, Intravenous or intramuscular. Existing code `CEFUROXIME-INJE-750MG` (database). Workbook adult_cefuroxime. No second row proposed.
- Cefuroxime — Injection, 1.5 g, Intravenous or intramuscular. Existing code `CEFUROXIME-INJE-15G` (database). Workbook adult_cefuroxime. No second row proposed.

### Adult · Ciprofloxacin

- Ciprofloxacin — Tablet, 250 mg, Oral. Existing code `CIPROFLOXACI-TABL-250MG` (database). Workbook adult_ciprofloxacin. No second row proposed.
- Ciprofloxacin — Tablet, 500 mg, Oral. Existing code `CIPRO-500` (database). Workbook adult_ciprofloxacin. No second row proposed.
- Ciprofloxacin — Infusion, 2 mg/mL (50 mL or 100 mL), Intravenous. Existing code `CIPROFLOXACI-INFU-2MGMLIN50ML` (database). Workbook adult_ciprofloxacin. No second row proposed.

### Adult · Artemether + lumefantrine

- Artemether + lumefantrine — Tablet, 20 mg + 120 mg, Oral. Existing code `ARTEMETHERLU-TABL-20MG120MG` (database). Workbook adult_artemether_lumefantrine. No second row proposed.
- Artemether + lumefantrine — Tablet, 40 mg + 240 mg, Oral. Existing code `ARTEMETHERLU-TABL-40MG240MG` (database). Workbook adult_artemether_lumefantrine. No second row proposed.
- Artemether + lumefantrine — Tablet, 80 mg + 480 mg, Oral. Existing code `AL-80-480` (database). Workbook adult_artemether_lumefantrine. No second row proposed.
- Artemether + lumefantrine — Tablet, 20/120 mg, Oral. Existing code `ARTEMETHERLU-TABL-20MG120MG` (database). Workbook adult_artemether_lumefantrine. No second row proposed.
- Artemether + lumefantrine — Tablet, 40/240 mg, Oral. Existing code `ARTEMETHERLU-TABL-40MG240MG` (database). Workbook adult_artemether_lumefantrine. No second row proposed.
- Artemether + lumefantrine — Tablet, 80/480 mg, Oral. Existing code `AL-80-480` (database). Workbook adult_artemether_lumefantrine. No second row proposed.

### Adult · Artesunate

- Artesunate — Injection, 60 mg vial (reconstitute exactly as product instructions specify), Intravenous or intramuscular. Existing code `ART-60` (database). Workbook adult_artesunate. No second row proposed.

### Adult · Artesunate + amodiaquine

- Artesunate + amodiaquine — Tablet, 25 mg + 67.5 mg, Oral. Existing code `ARTESUNATEAM-TABL-25MG675MG` (database). Workbook adult_artesunate_amodiaquine. No second row proposed.
- Artesunate + amodiaquine — Tablet, 50 mg + 135 mg, Oral. Existing code `ARTESUNATEAM-TABL-50MG135MG` (database). Workbook adult_artesunate_amodiaquine. No second row proposed.
- Artesunate + amodiaquine — Tablet, 100 mg + 270 mg, Oral. Existing code `ARTESUNATEAM-TABL-100MG270MG` (database). Workbook adult_artesunate_amodiaquine. No second row proposed.
- Artesunate + amodiaquine — Tablet, 25/67.5 mg, Oral. Existing code `ARTESUNATEAM-TABL-25MG675MG` (database). Workbook adult_artesunate_amodiaquine. No second row proposed.
- Artesunate + amodiaquine — Tablet, 50/135 mg, Oral. Existing code `ARTESUNATEAM-TABL-50MG135MG` (database). Workbook adult_artesunate_amodiaquine. No second row proposed.
- Artesunate + amodiaquine — Tablet, 100/270 mg, Oral. Existing code `ARTESUNATEAM-TABL-100MG270MG` (database). Workbook adult_artesunate_amodiaquine. No second row proposed.

### Adult · Dihydroartemisinin + piperaquine

- Dihydroartemisinin + piperaquine — Tablet, 20 mg + 160 mg, Oral. Existing code `DIHYDROARTEM-TABL-20MG160MG` (database). Workbook adult_dihydroartemisinin_piperaquine. No second row proposed.
- Dihydroartemisinin + piperaquine — Tablet, 40 mg + 320 mg, Oral. Existing code `DIHYDROARTEM-TABL-40MG320MG` (database). Workbook adult_dihydroartemisinin_piperaquine. No second row proposed.
- Dihydroartemisinin + piperaquine — Tablet, 20/160 mg, Oral. Existing code `DIHYDROARTEM-TABL-20MG160MG` (database). Workbook adult_dihydroartemisinin_piperaquine. No second row proposed.
- Dihydroartemisinin + piperaquine — Tablet, 40/320 mg, Oral. Existing code `DIHYDROARTEM-TABL-40MG320MG` (database). Workbook adult_dihydroartemisinin_piperaquine. No second row proposed.

### Adult · Amlodipine

- Amlodipine — Tablet, 5 mg, Oral. Existing code `AML-5` (database). Workbook adult_amlodipine. No second row proposed.
- Amlodipine — Tablet, 10 mg, Oral. Existing code `AMLODIPINE-TABL-10MG` (database). Workbook adult_amlodipine. No second row proposed.

### Adult · Atenolol

- Atenolol — Tablet, 25 mg, Oral. Existing code `ATENOLOL-TABL-25MG` (database). Workbook adult_atenolol. No second row proposed.
- Atenolol — Tablet, 50 mg, Oral. Existing code `ATENOLOL-TABL-50MG` (database). Workbook adult_atenolol. No second row proposed.
- Atenolol — Tablet, 100 mg, Oral. Existing code `ATENOLOL-TABL-100MG` (database). Workbook adult_atenolol. No second row proposed.

### Adult · Bisoprolol

- Bisoprolol — Tablet, 1.25 mg, Oral. Existing code `BISOPROLOL-TABL-125MG` (database). Workbook adult_bisoprolol. No second row proposed.
- Bisoprolol — Tablet, 5 mg, Oral. Existing code `BISOPROLOL-TABL-5MG` (database). Workbook adult_bisoprolol. No second row proposed.

### Adult · Captopril

- Captopril — Tablet, 12.5 mg, Oral. Existing code `CAPTOPRIL-TABL-125MG` (database). Workbook adult_captopril. No second row proposed.
- Captopril — Tablet, 25 mg, Oral. Existing code `CAPTOPRIL-TABL-25MG` (database). Workbook adult_captopril. No second row proposed.
- Captopril — Tablet, 50 mg, Oral. Existing code `CAPTOPRIL-TABL-50MG` (database). Workbook adult_captopril. No second row proposed.

### Adult · Enalapril

- Enalapril — Tablet, 5 mg, Oral. Existing code `ENALAPRIL-TABL-5MG` (database). Workbook adult_enalapril. No second row proposed.
- Enalapril — Tablet, 10 mg, Oral. Existing code `ENALAPRIL-TABL-10MG` (database). Workbook adult_enalapril. No second row proposed.

### Adult · Lisinopril

- Lisinopril — Tablet, 5 mg, Oral. Existing code `LISINOPRIL-TABL-5MG` (database). Workbook adult_lisinopril. No second row proposed.
- Lisinopril — Tablet, 10 mg, Oral. Existing code `LISINOPRIL-TABL-10MG` (database). Workbook adult_lisinopril. No second row proposed.

### Adult · Losartan

- Losartan — Tablet, 25 mg, Oral. Existing code `LOSARTAN-TABL-25MG` (database). Workbook adult_losartan. No second row proposed.
- Losartan — Tablet, 50 mg, Oral. Existing code `LOS-50` (database). Workbook adult_losartan. No second row proposed.

### Adult · Losartan + hydrochlorothiazide

- Losartan + hydrochlorothiazide — Tablet, 50 mg + 12.5 mg, Oral. Existing code `LOSARTANHYDR-TABL-50MG125MG` (database). Workbook adult_losartan_hydrochlorothiazide. No second row proposed.
- Losartan + hydrochlorothiazide — Tablet, 100 mg + 12.5 mg, Oral. Existing code `LOSARTANHYDR-TABL-100MG125MG` (database). Workbook adult_losartan_hydrochlorothiazide. No second row proposed.
- Losartan + hydrochlorothiazide — Tablet, 100 mg + 25 mg, Oral. Existing code `LOSARTANHYDR-TABL-100MG25MG` (database). Workbook adult_losartan_hydrochlorothiazide. No second row proposed.

### Adult · Hydrochlorothiazide

- Hydrochlorothiazide — Tablet, 12.5 mg, Oral. Existing code `HYDROCHLOROT-TABL-125MG` (database). Workbook adult_hydrochlorothiazide. No second row proposed.
- Hydrochlorothiazide — Tablet, 25 mg, Oral. Existing code `HYDROCHLOROT-TABL-25MG` (database). Workbook adult_hydrochlorothiazide. No second row proposed.

### Adult · Nifedipine

- Nifedipine — Tablet, 20 mg (record immediate/modified-release status from exact product), Oral. Existing code `NIFEDIPINE-TABL-20MG` (database). Workbook adult_nifedipine. No second row proposed.

### Adult · Furosemide

- Furosemide — Tablet, 20 mg, Oral. Existing code `FUROSEMIDE-TABL-20MG` (database). Workbook adult_furosemide. No second row proposed.
- Furosemide — Tablet, 40 mg, Oral. Existing code `FUROSEMIDE-TABL-40MG` (database). Workbook adult_furosemide. No second row proposed.

### Adult · Spironolactone

- Spironolactone — Tablet, 25 mg, Oral. Existing code `SPIRONOLACTO-TABL-25MG` (database). Workbook adult_spironolactone. No second row proposed.

### Adult · Warfarin

- Warfarin — Tablet, 1 mg, Oral. Existing code `WARFARIN-TABL-1MG` (database). Workbook adult_warfarin. No second row proposed.
- Warfarin — Tablet, 2 mg, Oral. Existing code `WARFARIN-TABL-2MG` (database). Workbook adult_warfarin. No second row proposed.
- Warfarin — Tablet, 5 mg, Oral. Existing code `WARFARIN-TABL-5MG` (database). Workbook adult_warfarin. No second row proposed.

### Adult · Metformin

- Metformin — Tablet, 500 mg, Oral. Existing code `MET-500` (database). Workbook adult_metformin. No second row proposed.
- Metformin — Tablet, 1 g, Oral. Existing code `METFORMIN-TABL-1G` (database). Workbook adult_metformin. No second row proposed.

### Adult · Glibenclamide

- Glibenclamide — Tablet, 5 mg, Oral. Existing code `GLIBENCLAMID-TABL-5MG` (database). Workbook adult_glibenclamide. No second row proposed.

### Adult · Gliclazide

- Gliclazide — Tablet, 60 mg, Oral. Existing code `GLICLAZIDE-TABL-60MG` (database). Workbook adult_gliclazide. No second row proposed.
- Gliclazide — Tablet, 80 mg, Oral. Existing code `GLICLAZIDE-TABL-80MG` (database). Workbook adult_gliclazide. No second row proposed.

### Adult · Glimepiride

- Glimepiride — Tablet, 1 mg, Oral. Existing code `GLIMEPIRIDE-TABL-1MG` (database). Workbook adult_glimepiride. No second row proposed.
- Glimepiride — Tablet, 2 mg, Oral. Existing code `GLIMEPIRIDE-TABL-2MG` (database). Workbook adult_glimepiride. No second row proposed.
- Glimepiride — Tablet, 3 mg, Oral. Existing code `GLIMEPIRIDE-TABL-3MG` (database). Workbook adult_glimepiride. No second row proposed.
- Glimepiride — Tablet, 4 mg, Oral. Existing code `GLIMEPIRIDE-TABL-4MG` (database). Workbook adult_glimepiride. No second row proposed.

### Adult · Dapagliflozin

- Dapagliflozin — Tablet, 5 mg, Oral. Existing code `DAPAGLIFLOZI-TABL-5MG` (database). Workbook adult_dapagliflozin. No second row proposed.
- Dapagliflozin — Tablet, 10 mg, Oral. Existing code `DAPAGLIFLOZI-TABL-10MG` (database). Workbook adult_dapagliflozin. No second row proposed.

### Adult · Sitagliptin

- Sitagliptin — Tablet, 50 mg, Oral. Existing code `SITAGLIPTIN-TABL-50MG` (database). Workbook adult_sitagliptin. No second row proposed.
- Sitagliptin — Tablet, 100 mg, Oral. Existing code `SITAGLIPTIN-TABL-100MG` (database). Workbook adult_sitagliptin. No second row proposed.

### Adult · Insulin (soluble / regular)

- Insulin (soluble / regular) — Injection, 100 units/mL (10 mL vial), Subcutaneous or Intravenous. Existing code `INSULINSOLUB-INJE-100UNITSML` (database). Workbook adult_insulin_soluble_regular. No second row proposed.
- Insulin (soluble / regular) — Injection, 100 units/mL vial, Subcutaneous or Intravenous. Existing code `INSULINSOLUB-INJE-100UNITSML` (database). Workbook adult_insulin_soluble_regular. No second row proposed.

### Adult · Isophane insulin (NPH)

- Isophane insulin (NPH) — Injection, 100 units/mL (10 mL vial), Subcutaneous. Existing code `ISOPHANEINSU-INJE-100UNITSML` (database). Workbook adult_isophane_insulin_nph. No second row proposed.

### Adult · Biphasic isophane insulin 30/70

- Biphasic isophane insulin 30/70 — Injection, 100 units/mL (30% soluble + 70% isophane), Subcutaneous. Existing code `BIPHASICISOP-INJE-100UNITSML30SOLUBL` (database). Workbook adult_biphasic_isophane_insulin_30_70. No second row proposed.

### Adult · Insulin glargine

- Insulin glargine — Injection, 100 units/mL (10 mL vial), Subcutaneous. Existing code `INSULINGLARG-INJE-100UNITSML` (database). Workbook adult_insulin_glargine. No second row proposed.
- Insulin glargine — Injection, 100 units/mL vial / pen, Subcutaneous. Existing code `INSULINGLARG-INJE-100UNITSML` (database). Workbook adult_insulin_glargine. No second row proposed.

### Adult · Insulin aspart

- Insulin aspart — Injection, 100 units/mL (prefilled presentation), Subcutaneous. Existing code `INSULINASPAR-INJE-100UNITSML` (database). Workbook adult_insulin_aspart. No second row proposed.
- Insulin aspart — Injection, 100 units/mL prefilled pen/cartridge, Subcutaneous. Existing code `INSULINASPAR-INJE-100UNITSML` (database). Workbook adult_insulin_aspart. No second row proposed.

### Adult · Metoclopramide

- Metoclopramide — Tablet, 10 mg, Oral. Existing code `METOCLOPRAMI-TABL-10MG` (database). Workbook adult_metoclopramide. No second row proposed.
- Metoclopramide — Oral Liquid, 5 mg/5 mL, Oral. Existing code `METOCLOPRAMI-ORAL-5MG5ML` (database). Workbook adult_metoclopramide. No second row proposed.
- Metoclopramide — Injection, 5 mg/mL, Intravenous or intramuscular. Existing code `METOCLOPRAMI-INJE-5MGML` (database). Workbook adult_metoclopramide. No second row proposed.

### Adult · Ondansetron

- Ondansetron — Tablet, 4 mg, Oral. Existing code `ONDANSETRON-TABL-4MG` (database). Workbook adult_ondansetron. No second row proposed.
- Ondansetron — Tablet, 8 mg, Oral. Existing code `ONDANSETRON-TABL-8MG` (database). Workbook adult_ondansetron. No second row proposed.
- Ondansetron — Oral Liquid, 4 mg/5 mL, Oral. Existing code `ONDANSETRON-ORAL-4MG5ML` (database). Workbook adult_ondansetron. No second row proposed.
- Ondansetron — Injection, 2 mg/mL, Intravenous or intramuscular. Existing code `ONDANSETRON-INJE-2MGML` (database). Workbook adult_ondansetron. No second row proposed.

### Adult · Omeprazole

- Omeprazole — Capsule, 10 mg, Oral. Existing code `OMEPRAZOLE-CAPS-10MG` (database). Workbook adult_omeprazole. No second row proposed.
- Omeprazole — Capsule, 20 mg, Oral. Existing code `OMEP-20` (database). Workbook adult_omeprazole. No second row proposed.
- Omeprazole — Injection, 40 mg, Intravenous. Existing code `OMEPRAZOLE-INJE-40MG` (database). Workbook adult_omeprazole. No second row proposed.

### Adult · Rabeprazole

- Rabeprazole — Tablet, 20 mg, Oral. Existing code `RABEPRAZOLE-TABL-20MG` (database). Workbook adult_rabeprazole. No second row proposed.

### Adult · Aluminium hydroxide + magnesium hydroxide

- Aluminium hydroxide + magnesium hydroxide — Oral Liquid, 200 mg + 200 mg/5 mL, Oral. Existing code `ALUMINIUMHYD-ORAL-200MG200MG5ML` (database). Workbook adult_aluminium_hydroxide_magnesium_hydroxide. No second row proposed.

### Adult · Bisacodyl

- Bisacodyl — Tablet, 5 mg, Oral. Existing code `BISACODYL-TABL-5MG` (database). Workbook adult_bisacodyl. No second row proposed.
- Bisacodyl — Suppository, 5 mg, Rectal. Existing code `BISACODYL-SUPP-5MG` (database). Workbook adult_bisacodyl. No second row proposed.
- Bisacodyl — Suppository, 10 mg, Rectal. Existing code `BISACODYL-SUPP-10MG` (database). Workbook adult_bisacodyl. No second row proposed.

### Adult · Lactulose

- Lactulose — Oral Liquid, 68%, Oral. Existing code `LACTULOSE-ORAL-68` (database). Workbook adult_lactulose. No second row proposed.

### Adult · Salbutamol

- Salbutamol — Nebuliser Solution, 5 mg/mL, Inhaled. Existing code `SALBUTAMOL-NEBU-5MGML` (database). Workbook adult_salbutamol. No second row proposed.
- Salbutamol — Tablet, 2 mg, Oral. Existing code `SALBUTAMOL-TABL-2MG` (database). Workbook adult_salbutamol. No second row proposed.

### Adult · Ipratropium bromide

- Ipratropium bromide — Nebuliser Solution, 0.02%, Inhaled. Existing code `IPRATROPIUMB-NEBU-002` (database). Workbook adult_ipratropium_bromide. No second row proposed.

### Adult · Chlorphenamine

- Chlorphenamine — Oral Liquid, 2 mg/5 mL, Oral. Existing code `CHLORPHENAMI-ORAL-2MG5ML` (database). Workbook adult_chlorphenamine. No second row proposed.
- Chlorphenamine — Injection, 10 mg/mL, Intravenous or intramuscular. Existing code `CHLORPHENAMI-INJE-10MGML` (database). Workbook adult_chlorphenamine. No second row proposed.

### Adult · Loratadine

- Loratadine — Tablet, 10 mg, Oral. Existing code `LORATADINE-TABL-10MG` (database). Workbook adult_loratadine. No second row proposed.
- Loratadine — Oral Liquid, 1 mg/mL, Oral. Existing code `LORATADINE-ORAL-1MGML` (database). Workbook adult_loratadine. No second row proposed.

### Adult · Prednisolone

- Prednisolone — Tablet, 5 mg, Oral. Existing code `PREDNISOLONE-TABL-5MG` (database). Workbook adult_prednisolone. No second row proposed.
- Prednisolone — Tablet, 25 mg, Oral. Existing code `PREDNISOLONE-TABL-25MG` (database). Workbook adult_prednisolone. No second row proposed.

### Adult · Dexamethasone

- Dexamethasone — Tablet, 0.5 mg, Oral. Existing code `DEXAMETHASON-TABL-05MG` (database). Workbook adult_dexamethasone. No second row proposed.
- Dexamethasone — Tablet, 1 mg, Oral. Existing code `DEXAMETHASON-TABL-1MG` (database). Workbook adult_dexamethasone. No second row proposed.
- Dexamethasone — Tablet, 2 mg, Oral. Existing code `DEXAMETHASON-TABL-2MG` (database). Workbook adult_dexamethasone. No second row proposed.
- Dexamethasone — Tablet, 4 mg, Oral. Existing code `DEXAMETHASON-TABL-4MG` (database). Workbook adult_dexamethasone. No second row proposed.
- Dexamethasone — Oral Liquid, 2 mg/5 mL, Oral. Existing code `DEXAMETHASON-ORAL-2MG5ML` (database). Workbook adult_dexamethasone. No second row proposed.
- Dexamethasone — Injection, 4 mg/mL, Intravenous or intramuscular. Existing code `DEXAMETHASON-INJE-4MGML` (database). Workbook adult_dexamethasone. No second row proposed.

### Adult · Hydrocortisone

- Hydrocortisone — Injection, 100 mg vial (sodium succinate), Intravenous or intramuscular. Existing code `HYDROCORTISO-INJE-100MG` (database). Workbook adult_hydrocortisone. No second row proposed.

### Adult · Carbamazepine

- Carbamazepine — Tablet, 100 mg, Oral. Existing code `CARBAMAZEPIN-TABL-100MG` (database). Workbook adult_carbamazepine. No second row proposed.
- Carbamazepine — Tablet, 200 mg, Oral. Existing code `CARBAMAZEPIN-TABL-200MG` (database). Workbook adult_carbamazepine. No second row proposed.
- Carbamazepine — Tablet, 400 mg, Oral. Existing code `CARBAMAZEPIN-TABL-400MG` (database). Workbook adult_carbamazepine. No second row proposed.

### Adult · Levetiracetam

- Levetiracetam — Tablet, 250 mg, Oral. Existing code `LEVETIRACETA-TABL-250MG` (database). Workbook adult_levetiracetam. No second row proposed.
- Levetiracetam — Tablet, 500 mg, Oral. Existing code `LEVETIRACETA-TABL-500MG` (database). Workbook adult_levetiracetam. No second row proposed.
- Levetiracetam — Tablet, 750 mg, Oral. Existing code `LEVETIRACETA-TABL-750MG` (database). Workbook adult_levetiracetam. No second row proposed.
- Levetiracetam — Tablet, 1,000 mg, Oral. Existing code `LEVETIRACETA-TABL-1000MG` (database). Workbook adult_levetiracetam. No second row proposed.
- Levetiracetam — Oral Liquid, 100 mg/mL, Oral. Existing code `LEVETIRACETA-ORAL-100MGML` (database). Workbook adult_levetiracetam. No second row proposed.

### Adult · Sodium valproate (valproic acid)

- Sodium valproate (valproic acid) — Tablet, 200 mg, Oral. Existing code `SODIUMVALPRO-TABL-200MG` (database). Workbook adult_sodium_valproate_valproic_acid. No second row proposed.
- Sodium valproate (valproic acid) — Tablet, 500 mg, Oral. Existing code `SODIUMVALPRO-TABL-500MG` (database). Workbook adult_sodium_valproate_valproic_acid. No second row proposed.

### Adult · Diazepam

- Diazepam — Tablet, 2 mg, Oral. Existing code `DIAZEPAM-TABL-2MG` (database). Workbook adult_diazepam. No second row proposed.
- Diazepam — Tablet, 5 mg, Oral. Existing code `DIAZEPAM-TABL-5MG` (database). Workbook adult_diazepam. No second row proposed.
- Diazepam — Tablet, 10 mg, Oral. Existing code `DIAZEPAM-TABL-10MG` (database). Workbook adult_diazepam. No second row proposed.
- Diazepam — Oral Liquid, 2 mg/5 mL, Oral. Existing code `DIAZEPAM-ORAL-2MG5ML` (database). Workbook adult_diazepam. No second row proposed.

### Adult · Lorazepam

- Lorazepam — Tablet, 1 mg, Oral. Existing code `LORAZEPAM-TABL-1MG` (database). Workbook adult_lorazepam. No second row proposed.
- Lorazepam — Tablet, 2 mg, Oral. Existing code `LORAZEPAM-TABL-2MG` (database). Workbook adult_lorazepam. No second row proposed.

### Adult · Amitriptyline

- Amitriptyline — Tablet, 10 mg, Oral. Existing code `AMITRIPTYLIN-TABL-10MG` (database). Workbook adult_amitriptyline. No second row proposed.
- Amitriptyline — Tablet, 25 mg, Oral. Existing code `AMITRIPTYLIN-TABL-25MG` (database). Workbook adult_amitriptyline. No second row proposed.
- Amitriptyline — Tablet, 50 mg, Oral. Existing code `AMITRIPTYLIN-TABL-50MG` (database). Workbook adult_amitriptyline. No second row proposed.
- Amitriptyline — Tablet, 100 mg, Oral. Existing code `AMITRIPTYLIN-TABL-100MG` (database). Workbook adult_amitriptyline. No second row proposed.

### Adult · Fluoxetine

- Fluoxetine — Tablet, 20 mg, Oral. Existing code `FLUOXETINE-TABL-20MG` (database). Workbook adult_fluoxetine. No second row proposed.
- Fluoxetine — Capsule, 20 mg, Oral. Existing code `FLUOXETINE-CAPS-20MG` (database). Workbook adult_fluoxetine. No second row proposed.

### Adult · Olanzapine

- Olanzapine — Tablet, 5 mg, Oral. Existing code `OLANZAPINE-TABL-5MG` (database). Workbook adult_olanzapine. No second row proposed.
- Olanzapine — Tablet, 10 mg, Oral. Existing code `OLANZAPINE-TABL-10MG` (database). Workbook adult_olanzapine. No second row proposed.

### Adult · Risperidone

- Risperidone — Tablet, 0.5 mg, Oral. Existing code `RISPERIDONE-TABL-05MG` (database). Workbook adult_risperidone. No second row proposed.
- Risperidone — Tablet, 2 mg, Oral. Existing code `RISPERIDONE-TABL-2MG` (database). Workbook adult_risperidone. No second row proposed.
- Risperidone — Tablet, 4 mg, Oral. Existing code `RISPERIDONE-TABL-4MG` (database). Workbook adult_risperidone. No second row proposed.

### Adult · Oxytocin

- Oxytocin — Injection, 10 units/mL (1 mL ampoule), Intravenous or intramuscular. Existing code `OXYTOCIN-INJE-10UNITSML` (database). Workbook adult_oxytocin. No second row proposed.

### Adult · Magnesium sulfate

- Magnesium sulfate — Injection, 50% in 2 mL, Intravenous or intramuscular. Existing code `MAGNESIUMSUL-INJE-50IN2ML` (database). Workbook adult_magnesium_sulfate. No second row proposed.

### Adult · Epinephrine (adrenaline)

- Epinephrine (adrenaline) — Injection, 1 mg/mL (1 mL ampoule), Intravenous or intramuscular. Existing code `EPINEPHRINEA-INJE-1MGML` (database). Workbook adult_epinephrine_adrenaline. No second row proposed.

### Adult · Atropine

- Atropine — Injection, 1 mg/mL, Intravenous or intramuscular. Existing code `ATROPINE-INJE-1MGML` (database). Workbook adult_atropine. No second row proposed.
- Atropine — Injection, 2 mg/0.7 mL (product presentations differ), Intravenous or intramuscular. Existing code `ATROPINE-INJE-2MG07ML` (database). Workbook adult_atropine. No second row proposed.

### Adult · Sodium chloride 0.9%

- Sodium chloride 0.9% — Infusion, 0.9%, Intravenous. Existing code `NS-500` (database). Workbook adult_sodium_chloride_0_9. No second row proposed.

### Adult · Sodium chloride 0.45%

- Sodium chloride 0.45% — Infusion, 0.45%, Intravenous. Existing code `SODIUMCHLORI-INFU-045` (database). Workbook adult_sodium_chloride_0_45. No second row proposed.

### Adult · Glucose (dextrose)

- Glucose (dextrose) — Infusion, 5%, Intravenous. Existing code `GLUCOSEDEXTR-INFU-5` (database). Workbook adult_glucose_dextrose. No second row proposed.
- Glucose (dextrose) — Infusion, 10%, Intravenous. Existing code `GLUCOSEDEXTR-INFU-10` (database). Workbook adult_glucose_dextrose. No second row proposed.
- Glucose (dextrose) — Infusion, 50%, Intravenous. Existing code `GLUCOSEDEXTR-INFU-50` (database). Workbook adult_glucose_dextrose. No second row proposed.

### Adult · Potassium chloride

- Potassium chloride — Injection, 20 mEq, Intravenous. Existing code `POTASSIUMCHL-INJE-20MEQ` (database). Workbook adult_potassium_chloride. No second row proposed.
- Potassium chloride — Injection, 40 mEq, Intravenous. Existing code `POTASSIUMCHL-INJE-40MEQ` (database). Workbook adult_potassium_chloride. No second row proposed.
- Potassium chloride — Tablet, 600 mg, Oral. Existing code `POTASSIUMCHL-TABL-600MG` (database). Workbook adult_potassium_chloride. No second row proposed.

### Adult · Lidocaine (lignocaine)

- Lidocaine (lignocaine) — Injection, 1%, Topical. Existing code `LIDOCAINELIG-INJE-1` (database). Workbook adult_lidocaine_lignocaine. No second row proposed.
- Lidocaine (lignocaine) — Injection, 2%, Topical. Existing code `LIDOCAINELIG-INJE-2` (database). Workbook adult_lidocaine_lignocaine. No second row proposed.
- Lidocaine (lignocaine) — Cream, 2%, Topical. Existing code `LIDOCAINELIG-CREA-2` (database). Workbook adult_lidocaine_lignocaine. No second row proposed.
- Lidocaine (lignocaine) — Cream, 4%, Topical. Existing code `LIDOCAINELIG-CREA-4` (database). Workbook adult_lidocaine_lignocaine. No second row proposed.

### Adult · Bupivacaine

- Bupivacaine — Injection, 0.25%. Existing code `BUPIVACAINE-INJE-025` (database). Workbook adult_bupivacaine. No second row proposed.
- Bupivacaine — Injection, 0.5%. Existing code `BUPIVACAINE-INJE-05` (database). Workbook adult_bupivacaine. No second row proposed.

### Adult · Chlorphenamine (chlorpheniramine)

- Chlorphenamine (chlorpheniramine) — Oral Liquid, 2 mg/5 mL, Oral. Existing code `CHLORPHENAMI-ORAL-2MG5ML` (database). Workbook adult_chlorphenamine_chlorpheniramine. No second row proposed.
- Chlorphenamine (chlorpheniramine) — Injection, 10 mg/mL, Intravenous or intramuscular. Existing code `CHLORPHENAMI-INJE-10MGML` (database). Workbook adult_chlorphenamine_chlorpheniramine. No second row proposed.

### Paediatric · Ibuprofen

- Ibuprofen — Capsule, 200 mg, Oral. Existing code `IBUPROFEN-CAPS-200MG` (database). Workbook paediatric_ibuprofen. No second row proposed.
- Ibuprofen — Capsule, 400 mg, Oral. Existing code `IBUPROFEN-CAPS-400MG` (database). Workbook paediatric_ibuprofen. No second row proposed.
- Ibuprofen — Tablet, 200 mg, Oral. Existing code `IBUPROFEN-TABL-200MG` (database). Workbook paediatric_ibuprofen. No second row proposed.
- Ibuprofen — Tablet, 400 mg, Oral. Existing code `IBU-400` (database). Workbook paediatric_ibuprofen. No second row proposed.

### Paediatric · Paracetamol

- Paracetamol — Oral Liquid, 125 mg/5 mL, Oral. Existing code `PARACETAMOL-ORAL-125MG5ML` (database). Workbook paediatric_paracetamol. No second row proposed.
- Paracetamol — Suppository, 100 mg, Rectal. Existing code `PARACETAMOL-SUPP-100MG` (database). Workbook paediatric_paracetamol. No second row proposed.
- Paracetamol — Tablet, 125 mg, Oral. Existing code `PARACETAMOL-TABL-125MG` (database). Workbook paediatric_paracetamol. No second row proposed.
- Paracetamol — Tablet, 500 mg, Oral. Existing code `PARA-500` (database). Workbook paediatric_paracetamol. No second row proposed.
- Paracetamol — Injection, 150 mg/mL, Intravenous. Existing code `PARACETAMOL-INJE-150MGML` (database). Workbook paediatric_paracetamol. No second row proposed.

### Paediatric · Acetylsalicylic acid (aspirin)

- Acetylsalicylic acid (aspirin) — Tablet, 300 mg, Oral. Existing code `ACETYLSALICY-TABL-300MG` (database). Workbook paediatric_acetylsalicylic_acid_aspirin. No second row proposed.

### Paediatric · Epinephrine (adrenaline)

- Epinephrine (adrenaline) — Injection, 1 mg/mL (1 mL ampoule), Intravenous or intramuscular. Existing code `EPINEPHRINEA-INJE-1MGML` (database). Workbook paediatric_epinephrine_adrenaline. No second row proposed.

### Paediatric · Dexamethasone

- Dexamethasone — Injection, 4 mg/mL, Intravenous or intramuscular. Existing code `DEXAMETHASON-INJE-4MGML` (database). Workbook paediatric_dexamethasone. No second row proposed.

### Paediatric · Prednisolone

- Prednisolone — Oral Liquid, 5 mg/mL, Oral. Existing code `PREDNISOLONE-ORAL-5MGML` (database). Workbook paediatric_prednisolone. No second row proposed.
- Prednisolone — Tablet, 5 mg, Oral. Existing code `PREDNISOLONE-TABL-5MG` (database). Workbook paediatric_prednisolone. No second row proposed.

### Paediatric · Chlorphenamine

- Chlorphenamine — Oral Liquid, 2 mg/5 mL, Oral. Existing code `CHLORPHENAMI-ORAL-2MG5ML` (database). Workbook paediatric_chlorphenamine. No second row proposed.
- Chlorphenamine — Injection, 10 mg/mL, Intravenous or intramuscular. Existing code `CHLORPHENAMI-INJE-10MGML` (database). Workbook paediatric_chlorphenamine. No second row proposed.

### Paediatric · Ondansetron

- Ondansetron — Tablet, 4 mg, Oral. Existing code `ONDANSETRON-TABL-4MG` (database). Workbook paediatric_ondansetron. No second row proposed.
- Ondansetron — Tablet, 8 mg, Oral. Existing code `ONDANSETRON-TABL-8MG` (database). Workbook paediatric_ondansetron. No second row proposed.
- Ondansetron — Oral Liquid, 4 mg/5 mL, Oral. Existing code `ONDANSETRON-ORAL-4MG5ML` (database). Workbook paediatric_ondansetron. No second row proposed.
- Ondansetron — Injection, 2 mg/mL, Intravenous. Existing code `ONDANSETRON-INJE-2MGML` (database). Workbook paediatric_ondansetron. No second row proposed.

### Paediatric · Metoclopramide

- Metoclopramide — Tablet, 10 mg, Oral. Existing code `METOCLOPRAMI-TABL-10MG` (database). Workbook paediatric_metoclopramide. No second row proposed.

### Paediatric · Ipratropium bromide

- Ipratropium bromide — Nebuliser Solution, 0.02%, Inhaled. Existing code `IPRATROPIUMB-NEBU-002` (database). Workbook paediatric_ipratropium_bromide. No second row proposed.

### Paediatric · Amoxicillin

- Amoxicillin — Capsule, 250 mg, Oral. Existing code `AMOXICILLIN-CAPS-250MG` (database). Workbook paediatric_amoxicillin. No second row proposed.
- Amoxicillin — Capsule, 500 mg, Oral. Existing code `AMOX-500` (database). Workbook paediatric_amoxicillin. No second row proposed.

### Paediatric · Amoxicillin + clavulanic acid

- Amoxicillin + clavulanic acid — Oral Liquid, 125/31.25 mg per 5 mL, Oral. Existing code `AMOXICILLINC-ORAL-125MG3125MG5ML` (database). Workbook paediatric_amoxicillin_clavulanic_acid. No second row proposed.
- Amoxicillin + clavulanic acid — Oral Liquid, 250/62.5 mg per 5 mL, Oral. Existing code `AMOXICILLINC-ORAL-250MG625MG5ML` (database). Workbook paediatric_amoxicillin_clavulanic_acid. No second row proposed.
- Amoxicillin + clavulanic acid — Tablet, 250/125 mg, Oral. Existing code `AMOXICILLINC-TABL-250MG125MG` (database). Workbook paediatric_amoxicillin_clavulanic_acid. No second row proposed.
- Amoxicillin + clavulanic acid — Tablet, 500/125 mg, Oral. Existing code `COAMOX-625` (database). Workbook paediatric_amoxicillin_clavulanic_acid. No second row proposed.
- Amoxicillin + clavulanic acid — Tablet, 875/125 mg, Oral. Existing code `AMOXICILLINC-TABL-875MG125MG` (database). Workbook paediatric_amoxicillin_clavulanic_acid. No second row proposed.
- Amoxicillin + clavulanic acid — Injection, 500/100 mg, Intravenous. Existing code `AMOXICILLINC-INJE-500MG100MG` (database). Workbook paediatric_amoxicillin_clavulanic_acid. No second row proposed.
- Amoxicillin + clavulanic acid — Injection, 1 g/200 mg, Intravenous. Existing code `AMOXICILLINC-INJE-1G200MG` (database). Workbook paediatric_amoxicillin_clavulanic_acid. No second row proposed.

### Paediatric · Ampicillin

- Ampicillin — Capsule, 250 mg, Oral. Existing code `AMPICILLIN-CAPS-250MG` (database). Workbook paediatric_ampicillin. No second row proposed.
- Ampicillin — Capsule, 500 mg, Oral. Existing code `AMPICILLIN-CAPS-500MG` (database). Workbook paediatric_ampicillin. No second row proposed.
- Ampicillin — Injection, 500 mg, Intravenous or intramuscular. Existing code `AMPICILLIN-INJE-500MG` (database). Workbook paediatric_ampicillin. No second row proposed.
- Ampicillin — Injection, 1 g, Intravenous or intramuscular. Existing code `AMPICILLIN-INJE-1G` (database). Workbook paediatric_ampicillin. No second row proposed.

### Paediatric · Benzylpenicillin

- Benzylpenicillin — Injection, 600 mg (1 million IU), Intravenous or intramuscular. Existing code `BENZYLPENICI-INJE-600MG1MILLIONUNITS` (database). Workbook paediatric_benzylpenicillin. No second row proposed.
- Benzylpenicillin — Injection, 3 g (5 million IU), Intravenous or intramuscular. Existing code `BENZYLPENICI-INJE-3G5MILLIONUNITS` (database). Workbook paediatric_benzylpenicillin. No second row proposed.

### Paediatric · Ceftriaxone

- Ceftriaxone — Injection, 250 mg, Intravenous or intramuscular. Existing code `CEFTRIAXONE-INJE-250MG` (database). Workbook paediatric_ceftriaxone. No second row proposed.
- Ceftriaxone — Injection, 500 mg, Intravenous or intramuscular. Existing code `CEFTRIAXONE-INJE-500MG` (database). Workbook paediatric_ceftriaxone. No second row proposed.
- Ceftriaxone — Injection, 1 g (confirm NEMLc strength), Intravenous or intramuscular. Existing code `CEFTRIAXONE-INJE-1G` (database). Workbook paediatric_ceftriaxone. No second row proposed.

### Paediatric · Cefixime

- Cefixime — Capsule, 200 mg, Oral. Existing code `CEFIXIME-CAPS-200MG` (database). Workbook paediatric_cefixime. No second row proposed.
- Cefixime — Capsule, 400 mg, Oral. Existing code `CEFIXIME-CAPS-400MG` (database). Workbook paediatric_cefixime. No second row proposed.
- Cefixime — Tablet, 200 mg, Oral. Existing code `CEFIXIME-TABL-200MG` (database). Workbook paediatric_cefixime. No second row proposed.
- Cefixime — Tablet, 400 mg, Oral. Existing code `CEFIXIME-TABL-400MG` (database). Workbook paediatric_cefixime. No second row proposed.
- Cefixime — Oral Liquid, 100 mg/5 mL, Oral. Existing code `CEFIXIME-ORAL-100MG5ML` (database). Workbook paediatric_cefixime. No second row proposed.

### Paediatric · Cephalexin

- Cephalexin — Capsule, 250 mg, Oral. Existing code `CEPHALEXIN-CAPS-250MG` (database). Workbook paediatric_cephalexin. No second row proposed.
- Cephalexin — Capsule, 500 mg, Oral. Existing code `CEPHALEXIN-CAPS-500MG` (database). Workbook paediatric_cephalexin. No second row proposed.
- Cephalexin — Oral Liquid, 125 mg/5 mL, Oral. Existing code `CEPHALEXIN-ORAL-125MG5ML` (database). Workbook paediatric_cephalexin. No second row proposed.
- Cephalexin — Oral Liquid, 250 mg/5 mL, Oral. Existing code `CEPHALEXIN-ORAL-250MG5ML` (database). Workbook paediatric_cephalexin. No second row proposed.

### Paediatric · Cloxacillin

- Cloxacillin — Capsule, 250 mg, Oral. Existing code `CLOXACILLIN-CAPS-250MG` (database). Workbook paediatric_cloxacillin. No second row proposed.
- Cloxacillin — Capsule, 500 mg, Oral. Existing code `CLOXACILLIN-CAPS-500MG` (database). Workbook paediatric_cloxacillin. No second row proposed.
- Cloxacillin — Injection, 500 mg, Intravenous or intramuscular. Existing code `CLOXACILLIN-INJE-500MG` (database). Workbook paediatric_cloxacillin. No second row proposed.
- Cloxacillin — Oral Liquid, 125 mg/5 mL, Oral. Existing code `CLOXACILLIN-ORAL-125MG5ML` (database). Workbook paediatric_cloxacillin. No second row proposed.

### Paediatric · Clindamycin

- Clindamycin — Capsule, 150 mg, Oral. Existing code `CLINDAMYCIN-CAPS-150MG` (database). Workbook paediatric_clindamycin. No second row proposed.
- Clindamycin — Injection, 150 mg/mL, Intravenous. Existing code `CLINDAMYCIN-INJE-150MGML` (database). Workbook paediatric_clindamycin. No second row proposed.

### Paediatric · Metronidazole

- Metronidazole — Tablet, 200 mg, Oral. Existing code `METRONIDAZOL-TABL-200MG` (database). Workbook paediatric_metronidazole. No second row proposed.
- Metronidazole — Tablet, 400 mg, Oral. Existing code `METRONIDAZOL-TABL-400MG` (database). Workbook paediatric_metronidazole. No second row proposed.

### Paediatric · Azithromycin

- Azithromycin — Tablet, 250 mg, Oral. Existing code `AZITHROMYCIN-TABL-250MG` (database). Workbook paediatric_azithromycin. No second row proposed.
- Azithromycin — Tablet, 500 mg, Oral. Existing code `AZITHROMYCIN-TABL-500MG` (database). Workbook paediatric_azithromycin. No second row proposed.
- Azithromycin — Oral Liquid, 200 mg/5 mL, Oral. Existing code `AZITHROMYCIN-ORAL-200MG5ML` (database). Workbook paediatric_azithromycin. No second row proposed.

### Paediatric · Nitrofurantoin

- Nitrofurantoin — Tablet, 50 mg, Oral. Existing code `NITROFURANTO-TABL-50MG` (database). Workbook paediatric_nitrofurantoin. No second row proposed.
- Nitrofurantoin — Tablet, 100 mg, Oral. Existing code `NITROFURANTO-TABL-100MG` (database). Workbook paediatric_nitrofurantoin. No second row proposed.

### Paediatric · Artemether + lumefantrine

- Artemether + lumefantrine — Tablet, 40 mg + 240 mg, Oral. Existing code `ARTEMETHERLU-TABL-40MG240MG` (database). Workbook paediatric_artemether_lumefantrine. No second row proposed.
- Artemether + lumefantrine — Tablet, 80 mg + 480 mg, Oral. Existing code `AL-80-480` (database). Workbook paediatric_artemether_lumefantrine. No second row proposed.

### Paediatric · Artesunate + amodiaquine

- Artesunate + amodiaquine — Tablet, 25/67.5 mg, Oral. Existing code `ARTESUNATEAM-TABL-25MG675MG` (database). Workbook paediatric_artesunate_amodiaquine. No second row proposed.
- Artesunate + amodiaquine — Tablet, 50/135 mg, Oral. Existing code `ARTESUNATEAM-TABL-50MG135MG` (database). Workbook paediatric_artesunate_amodiaquine. No second row proposed.
- Artesunate + amodiaquine — Tablet, 100/270 mg, Oral. Existing code `ARTESUNATEAM-TABL-100MG270MG` (database). Workbook paediatric_artesunate_amodiaquine. No second row proposed.

### Paediatric · Omeprazole

- Omeprazole — Capsule, 10 mg, Oral. Existing code `OMEPRAZOLE-CAPS-10MG` (database). Workbook paediatric_omeprazole. No second row proposed.
- Omeprazole — Capsule, 20 mg, Oral. Existing code `OMEP-20` (database). Workbook paediatric_omeprazole. No second row proposed.

### Paediatric · Rabeprazole

- Rabeprazole — Tablet, 20 mg, Oral. Existing code `RABEPRAZOLE-TABL-20MG` (database). Workbook paediatric_rabeprazole. No second row proposed.

### Paediatric · Bisacodyl

- Bisacodyl — Tablet, 5 mg, Oral. Existing code `BISACODYL-TABL-5MG` (database). Workbook paediatric_bisacodyl. No second row proposed.
- Bisacodyl — Suppository, 5 mg, Rectal. Existing code `BISACODYL-SUPP-5MG` (database). Workbook paediatric_bisacodyl. No second row proposed.
- Bisacodyl — Suppository, 10 mg, Rectal. Existing code `BISACODYL-SUPP-10MG` (database). Workbook paediatric_bisacodyl. No second row proposed.

### Paediatric · Sodium chloride 0.9%

- Sodium chloride 0.9% — Infusion, 0.9%, Intravenous. Existing code `NS-500` (database). Workbook paediatric_sodium_chloride_0_9. No second row proposed.

### Paediatric · Sodium chloride 0.45%

- Sodium chloride 0.45% — Infusion, 0.45%, Intravenous. Existing code `SODIUMCHLORI-INFU-045` (database). Workbook paediatric_sodium_chloride_0_45. No second row proposed.

### Paediatric · Glucose (dextrose)

- Glucose (dextrose) — Infusion, 10%, Intravenous. Existing code `GLUCOSEDEXTR-INFU-10` (database). Workbook paediatric_glucose_dextrose. No second row proposed.
- Glucose (dextrose) — Infusion, 50%, Intravenous. Existing code `GLUCOSEDEXTR-INFU-50` (database). Workbook paediatric_glucose_dextrose. No second row proposed.

### Paediatric · Potassium chloride

- Potassium chloride — Injection, 20 mEq, Intravenous. Existing code `POTASSIUMCHL-INJE-20MEQ` (database). Workbook paediatric_potassium_chloride. No second row proposed.
- Potassium chloride — Injection, 40 mEq, Intravenous. Existing code `POTASSIUMCHL-INJE-40MEQ` (database). Workbook paediatric_potassium_chloride. No second row proposed.

### Paediatric · Magnesium sulfate

- Magnesium sulfate — Injection, 50% in 2 mL, Intravenous or intramuscular. Existing code `MAGNESIUMSUL-INJE-50IN2ML` (database). Workbook paediatric_magnesium_sulfate. No second row proposed.

### Paediatric · Furosemide

- Furosemide — Tablet, 20 mg, Oral. Existing code `FUROSEMIDE-TABL-20MG` (database). Workbook paediatric_furosemide. No second row proposed.
- Furosemide — Tablet, 40 mg, Oral. Existing code `FUROSEMIDE-TABL-40MG` (database). Workbook paediatric_furosemide. No second row proposed.

### Paediatric · Hydrochlorothiazide

- Hydrochlorothiazide — Tablet, 12.5 mg, Oral. Existing code `HYDROCHLOROT-TABL-125MG` (database). Workbook paediatric_hydrochlorothiazide. No second row proposed.
- Hydrochlorothiazide — Tablet, 25 mg, Oral. Existing code `HYDROCHLOROT-TABL-25MG` (database). Workbook paediatric_hydrochlorothiazide. No second row proposed.

### Paediatric · Spironolactone

- Spironolactone — Tablet, 25 mg, Oral. Existing code `SPIRONOLACTO-TABL-25MG` (database). Workbook paediatric_spironolactone. No second row proposed.

### Paediatric · Metformin

- Metformin — Tablet, 500 mg (hydrochloride), Oral. Existing code `MET-500` (database). Workbook paediatric_metformin. No second row proposed.

### Paediatric · Lorazepam

- Lorazepam — Injection, 2 mg/mL, Intravenous. Existing code `LORAZEPAM-INJE-2MGML` (database). Workbook paediatric_lorazepam. No second row proposed.
- Lorazepam — Injection, 4 mg/mL, Intravenous. Existing code `LORAZEPAM-INJE-4MGML` (database). Workbook paediatric_lorazepam. No second row proposed.

### Paediatric · Diazepam

- Diazepam — Injection, 5 mg/mL, Intravenous. Existing code `DIAZEPAM-INJE-5MGML` (database). Workbook paediatric_diazepam. No second row proposed.

### Paediatric · Carbamazepine

- Carbamazepine — Tablet, 100 mg, Oral. Existing code `CARBAMAZEPIN-TABL-100MG` (database). Workbook paediatric_carbamazepine. No second row proposed.
- Carbamazepine — Tablet, 200 mg, Oral. Existing code `CARBAMAZEPIN-TABL-200MG` (database). Workbook paediatric_carbamazepine. No second row proposed.

### Paediatric · Risperidone

- Risperidone — Tablet, 0.5 mg, Oral. Existing code `RISPERIDONE-TABL-05MG` (database). Workbook paediatric_risperidone. No second row proposed.
- Risperidone — Tablet, 2 mg, Oral. Existing code `RISPERIDONE-TABL-2MG` (database). Workbook paediatric_risperidone. No second row proposed.

### Paediatric · Amitriptyline

- Amitriptyline — Tablet, 25 mg, Oral. Existing code `AMITRIPTYLIN-TABL-25MG` (database). Workbook paediatric_amitriptyline. No second row proposed.

## Genuinely missing

### Adult · Morphine

- Morphine — Injection, 10 mg or 15 mg per 1 mL ampoule, Intravenous or Subcutaneous. Proposed code `MORPHINE-INJE-10MGOR15MGPER1MLAM`. Pending pharmacist approval, not for prescribing. Workbook adult_morphine.

### Adult · Amoxicillin + clavulanic acid

- Amoxicillin + clavulanic acid — Tablet, s 250/125 mg, Oral. Proposed code `AMOXICILLINC-TABL-S250125MG`. Clear presentation. Workbook adult_amoxicillin_clavulanic_acid.

### Adult · Cephalexin

- Cephalexin — Capsule, suspension 125 mg/5 mL, Oral. Proposed code `CEPHALEXIN-CAPS-SUSPENSION125MG5ML`. Clear presentation. Workbook adult_cephalexin.
- Cephalexin — Capsule, 250 mg/5 mL, Oral. Proposed code `CEPHALEXIN-CAPS-250MG5ML`. Clear presentation. Workbook adult_cephalexin.

### Adult · Clindamycin

- Clindamycin — Oral Liquid, 75 mg/5 mL, Oral. Proposed code `CLINDAMYCIN-ORAL-75MG5ML`. Clear presentation. Workbook adult_clindamycin.

### Adult · Nitrofurantoin

- Nitrofurantoin — Tablet, /capsule 50 mg, Oral. Proposed code `NITROFURANTO-TABL-CAPSULE50MG`. Clear presentation. Workbook adult_nitrofurantoin.

### Adult · Sulfamethoxazole + trimethoprim (co-trimoxazole)

- Sulfamethoxazole + trimethoprim (co-trimoxazole) — Injection, 80/16 mg per mL, Intravenous. Proposed code `SULFAMETHOXA-INJE-8016MGPERML`. Clear presentation. Workbook adult_sulfamethoxazole_trimethoprim_co_trimoxazole.

### Adult · Ciprofloxacin

- Ciprofloxacin — Infusion, 2 mg/mL in 50 mL or 100 mL bottle, Intravenous. Proposed code `CIPROFLOXACI-INFU-2MGMLIN50MLOR100ML`. Clear presentation. Workbook adult_ciprofloxacin.

### Adult · Artesunate

- Artesunate — Injection, rectal suppository 50 mg, Intravenous or intramuscular. Proposed code `ARTESUNATE-INJE-RECTALSUPPOSITORY5`. Pending pharmacist approval, not for prescribing. Workbook adult_artesunate.
- Artesunate — Injection, 100 mg, Intravenous or intramuscular. Proposed code `ARTESUNATE-INJE-100MG`. Pending pharmacist approval, not for prescribing. Workbook adult_artesunate.
- Artesunate — Injection, 200 mg, Intravenous or intramuscular. Proposed code `ARTESUNATE-INJE-200MG`. Pending pharmacist approval, not for prescribing. Workbook adult_artesunate.
- Artesunate — Tablet, 50 mg, Oral. Proposed code `ARTESUNATE-TABL-50MG`. Clear presentation. Workbook adult_artesunate.

### Adult · Furosemide

- Furosemide — Injection, 10 mg/mL in 2 mL ampoule, Intravenous or intramuscular. Proposed code `FUROSEMIDE-INJE-10MGMLIN2MLAMPOULE`. Pending pharmacist approval, not for prescribing. Workbook adult_furosemide.

### Adult · Aluminium hydroxide + magnesium hydroxide

- Aluminium hydroxide + magnesium hydroxide — Oral Liquid, Suspension: 500 mg + 500 mg/5 mL, Oral. Proposed code `ALUMINIUMHYD-ORAL-SUSPENSION500MG500`. Clear presentation. Workbook adult_aluminium_hydroxide_magnesium_hydroxide.

### Adult · Lactulose

- Lactulose — Oral Liquid, 3.35 g/5 mL (68% w/v product presentation), Oral. Proposed code `LACTULOSE-ORAL-335G5ML68WVPRODUCT`. Clear presentation. Workbook adult_lactulose.

### Adult · Oral rehydration salts (ORS)

- Oral rehydration salts (ORS) — Oral Liquid, Sachets for dilution in 200 mL, Oral. Proposed code `ORALREHYDRAT-ORAL-SACHETSFORDILUTION`. Clear presentation. Workbook adult_oral_rehydration_salts_ors.
- Oral rehydration salts (ORS) — Oral Liquid, 500 mL or 1 L, Oral. Proposed code `ORALREHYDRAT-ORAL-500MLOR1L`. Clear presentation. Workbook adult_oral_rehydration_salts_ors.
- Oral rehydration salts (ORS) — Oral Liquid, standard low-osmolarity formula: glucose 13.5 g/L, sodium chloride 2.6 g/L, potassium chloride 1.5 g/L, trisodium citrate dihydrate 2.9 g/L, Oral. Proposed code `ORALREHYDRAT-ORAL-STANDARDLOWOSMOLAR`. Clear presentation. Workbook adult_oral_rehydration_salts_ors.

### Adult · Salbutamol

- Salbutamol — Inhaler, 100 mcg/actuation, Inhaled. Proposed code `SALBUTAMOL-INHA-100MCGACTUATION`. Clear presentation. Workbook adult_salbutamol.
- Salbutamol — Injection, 50 mcg/mL, Intravenous. Proposed code `SALBUTAMOL-INJE-50MCGML`. Clear presentation. Workbook adult_salbutamol.
- Salbutamol — Inhaler, nebule/solution 5 mg/mL, Inhaled. Proposed code `SALBUTAMOL-INHA-NEBULESOLUTION5MGM`. Clear presentation. Workbook adult_salbutamol.

### Adult · Budesonide

- Budesonide — Inhaler, 100 mcg/dose, Inhaled. Proposed code `BUDESONIDE-INHA-100MCGDOSE`. Clear presentation. Workbook adult_budesonide.
- Budesonide — Inhaler, 200 mcg/dose, Inhaled. Proposed code `BUDESONIDE-INHA-200MCGDOSE`. Clear presentation. Workbook adult_budesonide.

### Adult · Ipratropium bromide

- Ipratropium bromide — Inhaler, 20 mcg/actuation, Inhaled. Proposed code `IPRATROPIUMB-INHA-20MCGACTUATION`. Clear presentation. Workbook adult_ipratropium_bromide.

### Adult · Salmeterol + fluticasone

- Salmeterol + fluticasone — Inhaler, Aerosol: 21 mcg + 45 mcg per dose, Inhaled. Proposed code `SALMETEROLFL-INHA-AEROSOL21MCG45MCGP`. Clear presentation. Workbook adult_salmeterol_fluticasone.
- Salmeterol + fluticasone — Dry Powder, 50 mcg + 100 mcg or 50 mcg + 250 mcg per dose, Inhaled. Proposed code `SALMETEROLFL-DRYP-50MCG100MCGOR50MCG`. Clear presentation. Workbook adult_salmeterol_fluticasone.
- Salmeterol + fluticasone — Inhaler, 21/45 mcg per actuation aerosol, Inhaled. Proposed code `SALMETEROLFL-INHA-2145MCGPERACTUATIO`. Clear presentation. Workbook adult_salmeterol_fluticasone.
- Salmeterol + fluticasone — Inhaler, DPI 50/100 mcg, Inhaled. Proposed code `SALMETEROLFL-INHA-DPI50100MCG`. Clear presentation. Workbook adult_salmeterol_fluticasone.
- Salmeterol + fluticasone — Inhaler, 50/250 mcg, Inhaled. Proposed code `SALMETEROLFL-INHA-50250MCG`. Clear presentation. Workbook adult_salmeterol_fluticasone.

### Adult · Prednisolone

- Prednisolone — Oral Liquid, 5 mg/mL or 15 mg/5 mL, Oral. Proposed code `PREDNISOLONE-ORAL-5MGMLOR15MG5ML`. Clear presentation. Workbook adult_prednisolone.

### Adult · Hydrocortisone

- Hydrocortisone — Injection, 100 mg sodium succinate vial, Intravenous or intramuscular. Proposed code `HYDROCORTISO-INJE-100MGSODIUMSUCCINA`. Pending pharmacist approval, not for prescribing. Workbook adult_hydrocortisone.

### Adult · Sodium valproate (valproic acid)

- Sodium valproate (valproic acid) — Tablet, syrup: 250 mg/5 mL, Oral. Proposed code `SODIUMVALPRO-TABL-SYRUP250MG5ML`. Clear presentation. Workbook adult_sodium_valproate_valproic_acid.

### Adult · Diazepam

- Diazepam — Injection, 5 mg/mL or 10 mg/2 mL, Intravenous. Proposed code `DIAZEPAM-INJE-5MGMLOR10MG2ML`. Clear presentation. Workbook adult_diazepam.

### Adult · Lorazepam

- Lorazepam — Injection, 2 mg/mL or 4 mg/mL, Intravenous. Proposed code `LORAZEPAM-INJE-2MGMLOR4MGML`. Clear presentation. Workbook adult_lorazepam.

### Adult · Clonazepam

- Clonazepam — Tablet, 500 mcg, Oral. Proposed code `CLONAZEPAM-TABL-500MCG`. Clear presentation. Workbook adult_clonazepam.
- Clonazepam — Oral Liquid, 500 mcg/5 mL, Oral. Proposed code `CLONAZEPAM-ORAL-500MCG5ML`. Clear presentation. Workbook adult_clonazepam.
- Clonazepam — Injection, 1 mg/mL for dilution, Intravenous. Proposed code `CLONAZEPAM-INJE-1MGMLFORDILUTION`. Clear presentation. Workbook adult_clonazepam.

### Adult · Olanzapine

- Olanzapine — Tablet, 2.5 mg, Oral. Proposed code `OLANZAPINE-TABL-25MG`. Pending pharmacist approval, not for prescribing. Workbook adult_olanzapine.

### Adult · Risperidone

- Risperidone — Tablet, 1 mg, Oral. Proposed code `RISPERIDONE-TABL-1MG`. Pending pharmacist approval, not for prescribing. Workbook adult_risperidone.

### Adult · Oxytocin

- Oxytocin — Injection, 10 IU/mL (1 mL ampoule), Intravenous or intramuscular. Proposed code `OXYTOCIN-INJE-10IUML1MLAMPOULE`. Pending pharmacist approval, not for prescribing. Workbook adult_oxytocin.

### Adult · Misoprostol

- Misoprostol — Tablet, 200 mcg, Oral. Proposed code `MISOPROSTOL-TABL-200MCG`. Clear presentation. Workbook adult_misoprostol.
- Misoprostol — Pessary, 25 mcg, Vaginal. Proposed code `MISOPROSTOL-PESS-25MCG`. Clear presentation. Workbook adult_misoprostol.

### Adult · Magnesium sulfate

- Magnesium sulfate — Injection, 50% in 2 mL ampoule, Intravenous or intramuscular. Proposed code `MAGNESIUMSUL-INJE-50IN2MLAMPOULE`. Pending pharmacist approval, not for prescribing. Workbook adult_magnesium_sulfate.
- Magnesium sulfate — Injection, 20% in 5 mL or 10 mL ampoule, Intravenous or intramuscular. Proposed code `MAGNESIUMSUL-INJE-20IN5MLOR10MLAMPOU`. Pending pharmacist approval, not for prescribing. Workbook adult_magnesium_sulfate.
- Magnesium sulfate — Injection, 20% in 5 mL or 10 mL, Intravenous or intramuscular. Proposed code `MAGNESIUMSUL-INJE-20IN5MLOR10ML`. Pending pharmacist approval, not for prescribing. Workbook adult_magnesium_sulfate.
- Magnesium sulfate — Injection, 50% 2 mL, Intravenous or intramuscular. Proposed code `MAGNESIUMSUL-INJE-502ML`. Pending pharmacist approval, not for prescribing. Workbook adult_magnesium_sulfate.
- Magnesium sulfate — Injection, 20% 5 mL or 10 mL, Intravenous or intramuscular. Proposed code `MAGNESIUMSUL-INJE-205MLOR10ML`. Pending pharmacist approval, not for prescribing. Workbook adult_magnesium_sulfate.

### Adult · Ergometrine

- Ergometrine — Injection, 200 mcg/mL, Intravenous or intramuscular. Proposed code `ERGOMETRINE-INJE-200MCGML`. Pending pharmacist approval, not for prescribing. Workbook adult_ergometrine.
- Ergometrine — Tablet, 250 mcg, Oral. Proposed code `ERGOMETRINE-TABL-250MCG`. Pending pharmacist approval, not for prescribing. Workbook adult_ergometrine.

### Adult · Atropine

- Atropine — Injection, 600 mcg/1 mL, Intravenous or intramuscular. Proposed code `ATROPINE-INJE-600MCG1ML`. Pending pharmacist approval, not for prescribing. Workbook adult_atropine.
- Atropine — Injection, 1 mg/1 mL, Intravenous or intramuscular. Proposed code `ATROPINE-INJE-1MG1ML`. Pending pharmacist approval, not for prescribing. Workbook adult_atropine.
- Atropine — Injection, 2 mg/0.7 mL ampoule, Intravenous or intramuscular. Proposed code `ATROPINE-INJE-2MG07MLAMPOULE`. Pending pharmacist approval, not for prescribing. Workbook adult_atropine.
- Atropine — Injection, 600 mcg/mL, Intravenous or intramuscular. Proposed code `ATROPINE-INJE-600MCGML`. Pending pharmacist approval, not for prescribing. Workbook adult_atropine.

### Adult · Tranexamic acid

- Tranexamic acid — Injection, 100 mg/mL in 10 mL ampoule, Intravenous. Proposed code `TRANEXAMICAC-INJE-100MGMLIN10MLAMPOU`. Pending pharmacist approval, not for prescribing. Workbook adult_tranexamic_acid.
- Tranexamic acid — Tablet, 500 mg candidate, Oral. Proposed code `TRANEXAMICAC-TABL-500MGCANDIDATE`. Pending pharmacist approval, not for prescribing. Workbook adult_tranexamic_acid.

### Adult · Sodium chloride 0.9%

- Sodium chloride 0.9% — Infusion, common bag sizes 100 mL, Intravenous. Proposed code `SODIUMCHLORI-INFU-COMMONBAGSIZES100M`. Clear presentation. Workbook adult_sodium_chloride_0_9.
- Sodium chloride 0.9% — Infusion, 250 mL, Intravenous. Proposed code `SODIUMCHLORI-INFU-250ML`. Clear presentation. Workbook adult_sodium_chloride_0_9.
- Sodium chloride 0.9% — Infusion, 500 mL, Intravenous. Proposed code `SODIUMCHLORI-INFU-500ML`. Clear presentation. Workbook adult_sodium_chloride_0_9.

### Adult · Glucose + sodium chloride

- Glucose + sodium chloride — Infusion, 5% glucose/0.9% sodium chloride, Intravenous. Proposed code `GLUCOSESODIU-INFU-5GLUCOSE09SODIUMCH`. Clear presentation. Workbook adult_glucose_sodium_chloride.
- Glucose + sodium chloride — Infusion, 4.3% glucose/0.18% sodium chloride, Intravenous. Proposed code `GLUCOSESODIU-INFU-43GLUCOSE018SODIUM`. Clear presentation. Workbook adult_glucose_sodium_chloride.

### Adult · Ringer's lactate

- Ringer's lactate — Infusion, Electrolytes per litre: sodium 130 mmol, chloride 112 mmol, potassium 5.4 mmol, lactate 27 mmol, calcium 1.8 mmol, Intravenous. Proposed code `RINGERSLACTA-INFU-ELECTROLYTESPERLIT`. Clear presentation. Workbook adult_ringer_s_lactate.
- Ringer's lactate — Infusion, Electrolyte composition per litre: Na 130 mmol, Cl 112 mmol, K 5.4 mmol, lactate 27 mmol, Ca 1.8 mmol, Intravenous. Proposed code `RINGERSLACTA-INFU-ELECTROLYTECOMPOSI`. Clear presentation. Workbook adult_ringer_s_lactate.

### Adult · Potassium chloride

- Potassium chloride — Solution, 7.5% or 15%, Oral or Intravenous. Proposed code `POTASSIUMCHL-SOLU-75OR15`. Pending pharmacist approval, not for prescribing. Workbook adult_potassium_chloride.
- Potassium chloride — Solution, Concentrate 7.5% or 15%, Oral or Intravenous. Proposed code `POTASSIUMCHL-SOLU-CONCENTRATE75OR15`. Pending pharmacist approval, not for prescribing. Workbook adult_potassium_chloride.
- Potassium chloride — Injection, presentations 20 mEq, Intravenous. Proposed code `POTASSIUMCHL-INJE-PRESENTATIONS20MEQ`. Clear presentation. Workbook adult_potassium_chloride.
- Potassium chloride — Injection, oral tablet 600 mg, Intravenous. Proposed code `POTASSIUMCHL-INJE-ORALTABLET600MG`. Clear presentation. Workbook adult_potassium_chloride.

### Adult · Lidocaine (lignocaine)

- Lidocaine (lignocaine) — Injection, topical cream 2%, Topical. Proposed code `LIDOCAINELIG-INJE-TOPICALCREAM2`. Clear presentation. Workbook adult_lidocaine_lignocaine.
- Lidocaine (lignocaine) — Injection, 4%, Topical. Proposed code `LIDOCAINELIG-INJE-4`. Clear presentation. Workbook adult_lidocaine_lignocaine.

### Adult · Bupivacaine

- Bupivacaine — Injection, spinal presentation: 0.5% with glucose as specified by product. Proposed code `BUPIVACAINE-INJE-SPINALPRESENTATION`. Clear presentation. Workbook adult_bupivacaine.
- Bupivacaine — Injection, spinal 0.5% with glucose (exact product). Proposed code `BUPIVACAINE-INJE-SPINAL05WITHGLUCOS`. Clear presentation. Workbook adult_bupivacaine.

### Adult · Halothane

- Halothane — Inhalation Liquid, 250 mL bottle, Inhaled. Proposed code `HALOTHANE-INHA-250MLBOTTLE`. Pending pharmacist approval, not for prescribing. Workbook adult_halothane.

### Adult · Isoflurane

- Isoflurane — Inhalation Liquid, 250 mL bottle, Inhaled. Proposed code `ISOFLURANE-INHA-250MLBOTTLE`. Pending pharmacist approval, not for prescribing. Workbook adult_isoflurane.

### Adult · Sevoflurane

- Sevoflurane — Inhalation Liquid, 250 mL bottle, Inhaled. Proposed code `SEVOFLURANE-INHA-250MLBOTTLE`. Pending pharmacist approval, not for prescribing. Workbook adult_sevoflurane.

### Adult · Propofol

- Propofol — Injection, 10 mg/mL common presentation, Intravenous. Proposed code `PROPOFOL-INJE-10MGMLCOMMONPRESEN`. Pending pharmacist approval, not for prescribing. Workbook adult_propofol.

### Adult · Midazolam

- Midazolam — Injection, 1 mg/mL or 5 mg/mL, Intravenous or intramuscular. Proposed code `MIDAZOLAM-INJE-1MGMLOR5MGML`. Pending pharmacist approval, not for prescribing. Workbook adult_midazolam.

### Adult · Atracurium

- Atracurium — Injection, 10 mg/mL common presentation, Intravenous. Proposed code `ATRACURIUM-INJE-10MGMLCOMMONPRESEN`. Pending pharmacist approval, not for prescribing. Workbook adult_atracurium.

### Adult · Benzathine benzylpenicillin

- Benzathine benzylpenicillin — Injection, 1.2 million IU, Intramuscular. Proposed code `BENZATHINEBE-INJE-12MILLIONIU`. Pending pharmacist approval, not for prescribing. Workbook adult_benzathine_benzylpenicillin.
- Benzathine benzylpenicillin — Injection, 2.4 million IU, Intramuscular. Proposed code `BENZATHINEBE-INJE-24MILLIONIU`. Pending pharmacist approval, not for prescribing. Workbook adult_benzathine_benzylpenicillin.

### Adult · Cefazolin

- Cefazolin — Injection, 500 mg, Intravenous or intramuscular. Proposed code `CEFAZOLIN-INJE-500MG`. Pending pharmacist approval, not for prescribing. Workbook adult_cefazolin.
- Cefazolin — Injection, 1 g, Intravenous or intramuscular. Proposed code `CEFAZOLIN-INJE-1G`. Pending pharmacist approval, not for prescribing. Workbook adult_cefazolin.
- Cefazolin — Injection, 2 g, Intravenous or intramuscular. Proposed code `CEFAZOLIN-INJE-2G`. Pending pharmacist approval, not for prescribing. Workbook adult_cefazolin.

### Adult · Cefpodoxime

- Cefpodoxime — Tablet, 200 mg, Oral. Proposed code `CEFPODOXIME-TABL-200MG`. Pending pharmacist approval, not for prescribing. Workbook adult_cefpodoxime.
- Cefpodoxime — Tablet, 400 mg, Oral. Proposed code `CEFPODOXIME-TABL-400MG`. Pending pharmacist approval, not for prescribing. Workbook adult_cefpodoxime.

### Adult · Ceftazidime

- Ceftazidime — Injection, 250 mg, Intravenous or intramuscular. Proposed code `CEFTAZIDIME-INJE-250MG`. Pending pharmacist approval, not for prescribing. Workbook adult_ceftazidime.
- Ceftazidime — Injection, 1 g vial (verify additional stocked sizes), Intravenous or intramuscular. Proposed code `CEFTAZIDIME-INJE-1GVIALVERIFYADDITI`. Pending pharmacist approval, not for prescribing. Workbook adult_ceftazidime.

### Adult · Levofloxacin

- Levofloxacin — Tablet, 250 mg, Oral. Proposed code `LEVOFLOXACIN-TABL-250MG`. Pending pharmacist approval, not for prescribing. Workbook adult_levofloxacin.
- Levofloxacin — Tablet, 500 mg, Oral. Proposed code `LEVOFLOXACIN-TABL-500MG`. Pending pharmacist approval, not for prescribing. Workbook adult_levofloxacin.
- Levofloxacin — Tablet, 750 mg, Oral. Proposed code `LEVOFLOXACIN-TABL-750MG`. Pending pharmacist approval, not for prescribing. Workbook adult_levofloxacin.

### Adult · Erythromycin

- Erythromycin — Tablet, 250 mg, Oral. Proposed code `ERYTHROMYCIN-TABL-250MG`. Pending pharmacist approval, not for prescribing. Workbook adult_erythromycin.
- Erythromycin — Tablet, 500 mg, Oral. Proposed code `ERYTHROMYCIN-TABL-500MG`. Pending pharmacist approval, not for prescribing. Workbook adult_erythromycin.
- Erythromycin — Oral Liquid, 125 mg/5 mL, Oral. Proposed code `ERYTHROMYCIN-ORAL-125MG5ML`. Pending pharmacist approval, not for prescribing. Workbook adult_erythromycin.
- Erythromycin — Oral Liquid, ophthalmic ointment 0.5%, Oral. Proposed code `ERYTHROMYCIN-ORAL-OPHTHALMICOINTMENT`. Pending pharmacist approval, not for prescribing. Workbook adult_erythromycin.

### Adult · Chloramphenicol

- Chloramphenicol — Capsule, 250 mg, Oral. Proposed code `CHLORAMPHENI-CAPS-250MG`. Pending pharmacist approval, not for prescribing. Workbook adult_chloramphenicol.
- Chloramphenicol — Oral Liquid, 150 mg/5 mL, Oral. Proposed code `CHLORAMPHENI-ORAL-150MG5ML`. Pending pharmacist approval, not for prescribing. Workbook adult_chloramphenicol.
- Chloramphenicol — Injection, 1 g vial, Intravenous. Proposed code `CHLORAMPHENI-INJE-1GVIAL`. Pending pharmacist approval, not for prescribing. Workbook adult_chloramphenicol.

### Adult · Piperacillin + tazobactam

- Piperacillin + tazobactam — Injection, 2 g + 250 mg, Intravenous. Proposed code `PIPERACILLIN-INJE-2G250MG`. Pending pharmacist approval, not for prescribing. Workbook adult_piperacillin_tazobactam.
- Piperacillin + tazobactam — Injection, 4 g + 500 mg, Intravenous. Proposed code `PIPERACILLIN-INJE-4G500MG`. Pending pharmacist approval, not for prescribing. Workbook adult_piperacillin_tazobactam.

### Adult · Meropenem

- Meropenem — Injection, 500 mg, Intravenous. Proposed code `MEROPENEM-INJE-500MG`. Pending pharmacist approval, not for prescribing. Workbook adult_meropenem.
- Meropenem — Injection, 1 g, Intravenous. Proposed code `MEROPENEM-INJE-1G`. Pending pharmacist approval, not for prescribing. Workbook adult_meropenem.

### Adult · Imipenem + cilastatin

- Imipenem + cilastatin — Injection, 250 mg + 250 mg, Intravenous or intramuscular. Proposed code `IMIPENEMCILA-INJE-250MG250MG`. Pending pharmacist approval, not for prescribing. Workbook adult_imipenem_cilastatin.
- Imipenem + cilastatin — Injection, 500 mg + 500 mg, Intravenous or intramuscular. Proposed code `IMIPENEMCILA-INJE-500MG500MG`. Pending pharmacist approval, not for prescribing. Workbook adult_imipenem_cilastatin.

### Adult · Colistin (colistimethate sodium)

- Colistin (colistimethate sodium) — Injection, 150 mg vial (label convention varies - retain product-specific units), Intravenous. Proposed code `COLISTINCOLI-INJE-150MGVIALLABELCONV`. Pending pharmacist approval, not for prescribing. Workbook adult_colistin_colistimethate_sodium.

### Adult · Linezolid

- Linezolid — Tablet, 600 mg, Oral. Proposed code `LINEZOLID-TABL-600MG`. Pending pharmacist approval, not for prescribing. Workbook adult_linezolid.
- Linezolid — Infusion, 2 mg/mL, Intravenous. Proposed code `LINEZOLID-INFU-2MGML`. Pending pharmacist approval, not for prescribing. Workbook adult_linezolid.

### Adult · Vancomycin

- Vancomycin — Injection, 250 mg, Intravenous. Proposed code `VANCOMYCIN-INJE-250MG`. Pending pharmacist approval, not for prescribing. Workbook adult_vancomycin.
- Vancomycin — Injection, 500 mg, Intravenous. Proposed code `VANCOMYCIN-INJE-500MG`. Pending pharmacist approval, not for prescribing. Workbook adult_vancomycin.
- Vancomycin — Injection, 1 g vials (product-specific), Intravenous. Proposed code `VANCOMYCIN-INJE-1GVIALSPRODUCTSPEC`. Pending pharmacist approval, not for prescribing. Workbook adult_vancomycin.

### Adult · Clarithromycin

- Clarithromycin — Tablet, 250 mg, Oral. Proposed code `CLARITHROMYC-TABL-250MG`. Pending pharmacist approval, not for prescribing. Workbook adult_clarithromycin.
- Clarithromycin — Tablet, 500 mg, Oral. Proposed code `CLARITHROMYC-TABL-500MG`. Pending pharmacist approval, not for prescribing. Workbook adult_clarithromycin.

### Adult · Ofloxacin

- Ofloxacin — Tablet, 200 mg, Oral. Proposed code `OFLOXACIN-TABL-200MG`. Pending pharmacist approval, not for prescribing. Workbook adult_ofloxacin.
- Ofloxacin — Tablet, eye drops 0.3%, Oral. Proposed code `OFLOXACIN-TABL-EYEDROPS03`. Pending pharmacist approval, not for prescribing. Workbook adult_ofloxacin.

### Adult · Tetracycline

- Tetracycline — Capsule, 250 mg, Oral. Proposed code `TETRACYCLINE-CAPS-250MG`. Pending pharmacist approval, not for prescribing. Workbook adult_tetracycline.
- Tetracycline — Capsule, eye ointment 1%, Oral. Proposed code `TETRACYCLINE-CAPS-EYEOINTMENT1`. Pending pharmacist approval, not for prescribing. Workbook adult_tetracycline.

### Adult · Rifampicin

- Rifampicin — Capsule, 150 mg, Oral. Proposed code `RIFAMPICIN-CAPS-150MG`. Pending pharmacist approval, not for prescribing. Workbook adult_rifampicin.
- Rifampicin — Capsule, 300 mg, Oral. Proposed code `RIFAMPICIN-CAPS-300MG`. Pending pharmacist approval, not for prescribing. Workbook adult_rifampicin.
- Rifampicin — Tablet, 150 mg, Oral. Proposed code `RIFAMPICIN-TABL-150MG`. Pending pharmacist approval, not for prescribing. Workbook adult_rifampicin.
- Rifampicin — Tablet, 300 mg, Oral. Proposed code `RIFAMPICIN-TABL-300MG`. Pending pharmacist approval, not for prescribing. Workbook adult_rifampicin.

### Adult · Isoniazid

- Isoniazid — Tablet, 100 mg, Oral. Proposed code `ISONIAZID-TABL-100MG`. Pending pharmacist approval, not for prescribing. Workbook adult_isoniazid.
- Isoniazid — Tablet, 300 mg, Oral. Proposed code `ISONIAZID-TABL-300MG`. Pending pharmacist approval, not for prescribing. Workbook adult_isoniazid.

### Adult · Pyrazinamide

- Pyrazinamide — Tablet, 400 mg, Oral. Proposed code `PYRAZINAMIDE-TABL-400MG`. Pending pharmacist approval, not for prescribing. Workbook adult_pyrazinamide.

### Adult · Ethambutol

- Ethambutol — Tablet, 100 mg, Oral. Proposed code `ETHAMBUTOL-TABL-100MG`. Pending pharmacist approval, not for prescribing. Workbook adult_ethambutol.
- Ethambutol — Tablet, 400 mg, Oral. Proposed code `ETHAMBUTOL-TABL-400MG`. Pending pharmacist approval, not for prescribing. Workbook adult_ethambutol.

### Adult · Bedaquiline

- Bedaquiline — Tablet, 100 mg tablet, Oral. Proposed code `BEDAQUILINE-TABL-100MGTABLET`. Pending pharmacist approval, not for prescribing. Workbook adult_bedaquiline.

### Adult · Pretomanid

- Pretomanid — Tablet, 200 mg tablet, Oral. Proposed code `PRETOMANID-TABL-200MGTABLET`. Pending pharmacist approval, not for prescribing. Workbook adult_pretomanid.

### Adult · Clofazimine

- Clofazimine — Capsule, 50 mg, Oral. Proposed code `CLOFAZIMINE-CAPS-50MG`. Pending pharmacist approval, not for prescribing. Workbook adult_clofazimine.
- Clofazimine — Capsule, 100 mg, Oral. Proposed code `CLOFAZIMINE-CAPS-100MG`. Pending pharmacist approval, not for prescribing. Workbook adult_clofazimine.

### Adult · Dapsone

- Dapsone — Tablet, 25 mg, Oral. Proposed code `DAPSONE-TABL-25MG`. Pending pharmacist approval, not for prescribing. Workbook adult_dapsone.
- Dapsone — Tablet, 50 mg, Oral. Proposed code `DAPSONE-TABL-50MG`. Pending pharmacist approval, not for prescribing. Workbook adult_dapsone.
- Dapsone — Tablet, 100 mg, Oral. Proposed code `DAPSONE-TABL-100MG`. Pending pharmacist approval, not for prescribing. Workbook adult_dapsone.

### Adult · Aciclovir

- Aciclovir — Tablet, 200 mg, Oral. Proposed code `ACICLOVIR-TABL-200MG`. Pending pharmacist approval, not for prescribing. Workbook adult_aciclovir.
- Aciclovir — Tablet, 400 mg, Oral. Proposed code `ACICLOVIR-TABL-400MG`. Pending pharmacist approval, not for prescribing. Workbook adult_aciclovir.
- Aciclovir — Tablet, 800 mg, Oral. Proposed code `ACICLOVIR-TABL-800MG`. Pending pharmacist approval, not for prescribing. Workbook adult_aciclovir.
- Aciclovir — Tablet, IV vial 250 mg, Oral. Proposed code `ACICLOVIR-TABL-IVVIAL250MG`. Pending pharmacist approval, not for prescribing. Workbook adult_aciclovir.
- Aciclovir — Tablet, topical cream 5%, Oral. Proposed code `ACICLOVIR-TABL-TOPICALCREAM5`. Pending pharmacist approval, not for prescribing. Workbook adult_aciclovir.

### Adult · Fluconazole

- Fluconazole — Capsule, 50 mg, Oral. Proposed code `FLUCONAZOLE-CAPS-50MG`. Pending pharmacist approval, not for prescribing. Workbook adult_fluconazole.
- Fluconazole — Capsule, 100 mg, Oral. Proposed code `FLUCONAZOLE-CAPS-100MG`. Pending pharmacist approval, not for prescribing. Workbook adult_fluconazole.
- Fluconazole — Capsule, 150 mg, Oral. Proposed code `FLUCONAZOLE-CAPS-150MG`. Pending pharmacist approval, not for prescribing. Workbook adult_fluconazole.
- Fluconazole — Capsule, 200 mg, Oral. Proposed code `FLUCONAZOLE-CAPS-200MG`. Pending pharmacist approval, not for prescribing. Workbook adult_fluconazole.
- Fluconazole — Tablet, 50 mg, Oral. Proposed code `FLUCONAZOLE-TABL-50MG`. Pending pharmacist approval, not for prescribing. Workbook adult_fluconazole.
- Fluconazole — Tablet, 100 mg, Oral. Proposed code `FLUCONAZOLE-TABL-100MG`. Pending pharmacist approval, not for prescribing. Workbook adult_fluconazole.
- Fluconazole — Tablet, 150 mg, Oral. Proposed code `FLUCONAZOLE-TABL-150MG`. Pending pharmacist approval, not for prescribing. Workbook adult_fluconazole.
- Fluconazole — Tablet, 200 mg, Oral. Proposed code `FLUCONAZOLE-TABL-200MG`. Pending pharmacist approval, not for prescribing. Workbook adult_fluconazole.
- Fluconazole — Infusion, 2 mg/mL, Intravenous. Proposed code `FLUCONAZOLE-INFU-2MGML`. Pending pharmacist approval, not for prescribing. Workbook adult_fluconazole.

### Adult · Amphotericin B

- Amphotericin B — Injection, 50 mg vial, Intravenous. Proposed code `AMPHOTERICIN-INJE-50MGVIAL`. Pending pharmacist approval, not for prescribing. Workbook adult_amphotericin_b.

### Adult · Clotrimazole

- Clotrimazole — Cream, 1%, Topical. Proposed code `CLOTRIMAZOLE-CREA-1`. Pending pharmacist approval, not for prescribing. Workbook adult_clotrimazole.
- Clotrimazole — Cream, vaginal tablet 100 mg, Topical. Proposed code `CLOTRIMAZOLE-CREA-VAGINALTABLET100MG`. Pending pharmacist approval, not for prescribing. Workbook adult_clotrimazole.
- Clotrimazole — Cream, 500 mg, Topical. Proposed code `CLOTRIMAZOLE-CREA-500MG`. Pending pharmacist approval, not for prescribing. Workbook adult_clotrimazole.

### Adult · Miconazole

- Miconazole — Cream, 2%, Topical. Proposed code `MICONAZOLE-CREA-2`. Pending pharmacist approval, not for prescribing. Workbook adult_miconazole.
- Miconazole — Cream, vaginal pessaries 200 mg, Topical. Proposed code `MICONAZOLE-CREA-VAGINALPESSARIES20`. Pending pharmacist approval, not for prescribing. Workbook adult_miconazole.
- Miconazole — Cream, 400 mg, Topical. Proposed code `MICONAZOLE-CREA-400MG`. Pending pharmacist approval, not for prescribing. Workbook adult_miconazole.

### Adult · Nystatin

- Nystatin — Oral Liquid, 100,000 units/mL, Oral. Proposed code `NYSTATIN-ORAL-100000UNITSML`. Pending pharmacist approval, not for prescribing. Workbook adult_nystatin.
- Nystatin — Oral Liquid, topical 100,000 units/g, Oral. Proposed code `NYSTATIN-ORAL-TOPICAL100000UNITS`. Pending pharmacist approval, not for prescribing. Workbook adult_nystatin.

### Adult · Terbinafine

- Terbinafine — Tablet, 250 mg, Oral. Proposed code `TERBINAFINE-TABL-250MG`. Pending pharmacist approval, not for prescribing. Workbook adult_terbinafine.
- Terbinafine — Tablet, topical cream 1%, Oral. Proposed code `TERBINAFINE-TABL-TOPICALCREAM1`. Pending pharmacist approval, not for prescribing. Workbook adult_terbinafine.

### Adult · Voriconazole

- Voriconazole — Tablet, 50 mg, Oral. Proposed code `VORICONAZOLE-TABL-50MG`. Pending pharmacist approval, not for prescribing. Workbook adult_voriconazole.
- Voriconazole — Tablet, 200 mg, Oral. Proposed code `VORICONAZOLE-TABL-200MG`. Pending pharmacist approval, not for prescribing. Workbook adult_voriconazole.
- Voriconazole — Injection, 200 mg/vial, Intravenous. Proposed code `VORICONAZOLE-INJE-200MGVIAL`. Pending pharmacist approval, not for prescribing. Workbook adult_voriconazole.
- Voriconazole — Oral Liquid, powder 40 mg/mL after reconstitution, Oral. Proposed code `VORICONAZOLE-ORAL-POWDER40MGMLAFTERR`. Pending pharmacist approval, not for prescribing. Workbook adult_voriconazole.

### Adult · Griseofulvin

- Griseofulvin — Tablet, 125 mg, Oral. Proposed code `GRISEOFULVIN-TABL-125MG`. Pending pharmacist approval, not for prescribing. Workbook adult_griseofulvin.
- Griseofulvin — Tablet, 250 mg, Oral. Proposed code `GRISEOFULVIN-TABL-250MG`. Pending pharmacist approval, not for prescribing. Workbook adult_griseofulvin.

### Adult · Artemether

- Artemether — Injection, 80 mg/mL in 1 mL ampoule, Intramuscular. Proposed code `ARTEMETHER-INJE-80MGMLIN1MLAMPOULE`. Pending pharmacist approval, not for prescribing. Workbook adult_artemether.

### Adult · Quinine

- Quinine — Injection, 300 mg/mL, Intravenous or intramuscular. Proposed code `QUININE-INJE-300MGML`. Pending pharmacist approval, not for prescribing. Workbook adult_quinine.
- Quinine — Tablet, 300 mg, Oral. Proposed code `QUININE-TABL-300MG`. Pending pharmacist approval, not for prescribing. Workbook adult_quinine.

### Adult · Proguanil

- Proguanil — Tablet, 100 mg, Oral. Proposed code `PROGUANIL-TABL-100MG`. Pending pharmacist approval, not for prescribing. Workbook adult_proguanil.

### Adult · Sulfadoxine + pyrimethamine

- Sulfadoxine + pyrimethamine — Tablet, 500 mg + 25 mg, Oral. Proposed code `SULFADOXINEP-TABL-500MG25MG`. Pending pharmacist approval, not for prescribing. Workbook adult_sulfadoxine_pyrimethamine.

### Adult · Albendazole

- Albendazole — Tablet, 200 mg, Oral. Proposed code `ALBENDAZOLE-TABL-200MG`. Pending pharmacist approval, not for prescribing. Workbook adult_albendazole.
- Albendazole — Tablet, 400 mg, Oral. Proposed code `ALBENDAZOLE-TABL-400MG`. Pending pharmacist approval, not for prescribing. Workbook adult_albendazole.
- Albendazole — Tablet, suspension 100 mg/5 mL, Oral. Proposed code `ALBENDAZOLE-TABL-SUSPENSION100MG5ML`. Pending pharmacist approval, not for prescribing. Workbook adult_albendazole.

### Adult · Mebendazole

- Mebendazole — Tablet, 100 mg, Oral. Proposed code `MEBENDAZOLE-TABL-100MG`. Pending pharmacist approval, not for prescribing. Workbook adult_mebendazole.
- Mebendazole — Tablet, 500 mg, Oral. Proposed code `MEBENDAZOLE-TABL-500MG`. Pending pharmacist approval, not for prescribing. Workbook adult_mebendazole.

### Adult · Ivermectin

- Ivermectin — Tablet, 3 mg, Oral. Proposed code `IVERMECTIN-TABL-3MG`. Pending pharmacist approval, not for prescribing. Workbook adult_ivermectin.

### Adult · Praziquantel

- Praziquantel — Tablet, 600 mg, Oral. Proposed code `PRAZIQUANTEL-TABL-600MG`. Pending pharmacist approval, not for prescribing. Workbook adult_praziquantel.

### Adult · Diethylcarbamazine

- Diethylcarbamazine — Tablet, 50 mg, Oral. Proposed code `DIETHYLCARBA-TABL-50MG`. Pending pharmacist approval, not for prescribing. Workbook adult_diethylcarbamazine.
- Diethylcarbamazine — Tablet, 100 mg, Oral. Proposed code `DIETHYLCARBA-TABL-100MG`. Pending pharmacist approval, not for prescribing. Workbook adult_diethylcarbamazine.

### Adult · Abacavir

- Abacavir — Tablet, 300 mg, Oral. Proposed code `ABACAVIR-TABL-300MG`. Pending pharmacist approval, not for prescribing. Workbook adult_abacavir.
- Abacavir — Oral Liquid, 100 mg/5 mL, Oral. Proposed code `ABACAVIR-ORAL-100MG5ML`. Pending pharmacist approval, not for prescribing. Workbook adult_abacavir.

### Adult · Lamivudine

- Lamivudine — Tablet, 100 mg, Oral. Proposed code `LAMIVUDINE-TABL-100MG`. Pending pharmacist approval, not for prescribing. Workbook adult_lamivudine.
- Lamivudine — Tablet, 150 mg, Oral. Proposed code `LAMIVUDINE-TABL-150MG`. Pending pharmacist approval, not for prescribing. Workbook adult_lamivudine.
- Lamivudine — Oral Liquid, 5 mg/mL, Oral. Proposed code `LAMIVUDINE-ORAL-5MGML`. Pending pharmacist approval, not for prescribing. Workbook adult_lamivudine.

### Adult · Zidovudine

- Zidovudine — Tablet, 300 mg, Oral. Proposed code `ZIDOVUDINE-TABL-300MG`. Pending pharmacist approval, not for prescribing. Workbook adult_zidovudine.
- Zidovudine — Oral Liquid, 50 mg/5 mL, Oral. Proposed code `ZIDOVUDINE-ORAL-50MG5ML`. Pending pharmacist approval, not for prescribing. Workbook adult_zidovudine.

### Adult · Tenofovir disoproxil fumarate

- Tenofovir disoproxil fumarate — Tablet, 300 mg, Oral. Proposed code `TENOFOVIRDIS-TABL-300MG`. Pending pharmacist approval, not for prescribing. Workbook adult_tenofovir_disoproxil_fumarate.

### Adult · Efavirenz

- Efavirenz — Tablet, 200 mg, Oral. Proposed code `EFAVIRENZ-TABL-200MG`. Pending pharmacist approval, not for prescribing. Workbook adult_efavirenz.
- Efavirenz — Tablet, 600 mg, Oral. Proposed code `EFAVIRENZ-TABL-600MG`. Pending pharmacist approval, not for prescribing. Workbook adult_efavirenz.

### Adult · Dolutegravir

- Dolutegravir — Tablet, 50 mg, Oral. Proposed code `DOLUTEGRAVIR-TABL-50MG`. Pending pharmacist approval, not for prescribing. Workbook adult_dolutegravir.

### Adult · Nevirapine

- Nevirapine — Tablet, 200 mg, Oral. Proposed code `NEVIRAPINE-TABL-200MG`. Pending pharmacist approval, not for prescribing. Workbook adult_nevirapine.
- Nevirapine — Oral Liquid, 50 mg/5 mL, Oral. Proposed code `NEVIRAPINE-ORAL-50MG5ML`. Pending pharmacist approval, not for prescribing. Workbook adult_nevirapine.

### Adult · Ritonavir

- Ritonavir — Tablet, 100 mg, Oral. Proposed code `RITONAVIR-TABL-100MG`. Pending pharmacist approval, not for prescribing. Workbook adult_ritonavir.
- Ritonavir — Oral Liquid, 80 mg/mL, Oral. Proposed code `RITONAVIR-ORAL-80MGML`. Pending pharmacist approval, not for prescribing. Workbook adult_ritonavir.

### Adult · Lopinavir + ritonavir

- Lopinavir + ritonavir — Tablet, 200/50 mg, Oral. Proposed code `LOPINAVIRRIT-TABL-20050MG`. Pending pharmacist approval, not for prescribing. Workbook adult_lopinavir_ritonavir.
- Lopinavir + ritonavir — Oral Liquid, 80/20 mg/mL, Oral. Proposed code `LOPINAVIRRIT-ORAL-8020MGML`. Pending pharmacist approval, not for prescribing. Workbook adult_lopinavir_ritonavir.

### Adult · Atazanavir + ritonavir

- Atazanavir + ritonavir — Tablet, Atazanavir 300 mg + ritonavir 100 mg (product-specific), Oral. Proposed code `ATAZANAVIRRI-TABL-ATAZANAVIR300MGRIT`. Pending pharmacist approval, not for prescribing. Workbook adult_atazanavir_ritonavir.
- Atazanavir + ritonavir — Capsule, Atazanavir 300 mg + ritonavir 100 mg (product-specific), Oral. Proposed code `ATAZANAVIRRI-CAPS-ATAZANAVIR300MGRIT`. Pending pharmacist approval, not for prescribing. Workbook adult_atazanavir_ritonavir.

### Adult · Tenofovir + lamivudine + dolutegravir

- Tenofovir + lamivudine + dolutegravir — Tablet, 300 mg + 300 mg + 50 mg, Oral. Proposed code `TENOFOVIRLAM-TABL-300MG300MG50MG`. Pending pharmacist approval, not for prescribing. Workbook adult_tenofovir_lamivudine_dolutegravir.

### Adult · Isoniazid + pyridoxine + sulfamethoxazole + trimethoprim

- Isoniazid + pyridoxine + sulfamethoxazole + trimethoprim — Tablet, 300 mg + 25 mg + 800 mg + 160 mg, Oral. Proposed code `ISONIAZIDPYR-TABL-300MG25MG800MG160M`. Pending pharmacist approval, not for prescribing. Workbook adult_isoniazid_pyridoxine_sulfamethoxazole_trimethoprim.

### Adult · Entecavir

- Entecavir — Tablet, 0.5 mg, Oral. Proposed code `ENTECAVIR-TABL-05MG`. Pending pharmacist approval, not for prescribing. Workbook adult_entecavir.
- Entecavir — Tablet, 1 mg, Oral. Proposed code `ENTECAVIR-TABL-1MG`. Pending pharmacist approval, not for prescribing. Workbook adult_entecavir.
- Entecavir — Oral Liquid, 0.05 mg/mL, Oral. Proposed code `ENTECAVIR-ORAL-005MGML`. Pending pharmacist approval, not for prescribing. Workbook adult_entecavir.

### Adult · Sofosbuvir

- Sofosbuvir — Tablet, 400 mg, Oral. Proposed code `SOFOSBUVIR-TABL-400MG`. Pending pharmacist approval, not for prescribing. Workbook adult_sofosbuvir.

### Adult · Daclatasvir + sofosbuvir

- Daclatasvir + sofosbuvir — Tablet, 60 mg + 400 mg, Oral. Proposed code `DACLATASVIRS-TABL-60MG400MG`. Pending pharmacist approval, not for prescribing. Workbook adult_daclatasvir_sofosbuvir.

### Adult · Sofosbuvir + velpatasvir

- Sofosbuvir + velpatasvir — Tablet, 400 mg + 100 mg, Oral. Proposed code `SOFOSBUVIRVE-TABL-400MG100MG`. Pending pharmacist approval, not for prescribing. Workbook adult_sofosbuvir_velpatasvir.

### Adult · Indapamide

- Indapamide — Tablet, 1.5 mg, Oral. Proposed code `INDAPAMIDE-TABL-15MG`. Pending pharmacist approval, not for prescribing. Workbook adult_indapamide.
- Indapamide — Tablet, 2.5 mg, Oral. Proposed code `INDAPAMIDE-TABL-25MG`. Pending pharmacist approval, not for prescribing. Workbook adult_indapamide.

### Adult · Hydralazine

- Hydralazine — Tablet, 25 mg, Oral. Proposed code `HYDRALAZINE-TABL-25MG`. Pending pharmacist approval, not for prescribing. Workbook adult_hydralazine.
- Hydralazine — Tablet, 50 mg, Oral. Proposed code `HYDRALAZINE-TABL-50MG`. Pending pharmacist approval, not for prescribing. Workbook adult_hydralazine.
- Hydralazine — Injection, 20 mg, Intravenous or intramuscular. Proposed code `HYDRALAZINE-INJE-20MG`. Pending pharmacist approval, not for prescribing. Workbook adult_hydralazine.

### Adult · Labetalol

- Labetalol — Tablet, 100 mg, Oral. Proposed code `LABETALOL-TABL-100MG`. Pending pharmacist approval, not for prescribing. Workbook adult_labetalol.
- Labetalol — Tablet, 200 mg, Oral. Proposed code `LABETALOL-TABL-200MG`. Pending pharmacist approval, not for prescribing. Workbook adult_labetalol.
- Labetalol — Injection, 5 mg/mL, Intravenous. Proposed code `LABETALOL-INJE-5MGML`. Pending pharmacist approval, not for prescribing. Workbook adult_labetalol.

### Adult · Methyldopa

- Methyldopa — Tablet, 250 mg, Oral. Proposed code `METHYLDOPA-TABL-250MG`. Pending pharmacist approval, not for prescribing. Workbook adult_methyldopa.
- Methyldopa — Tablet, 500 mg, Oral. Proposed code `METHYLDOPA-TABL-500MG`. Pending pharmacist approval, not for prescribing. Workbook adult_methyldopa.

### Adult · Telmisartan

- Telmisartan — Tablet, 40 mg, Oral. Proposed code `TELMISARTAN-TABL-40MG`. Pending pharmacist approval, not for prescribing. Workbook adult_telmisartan.
- Telmisartan — Tablet, 80 mg, Oral. Proposed code `TELMISARTAN-TABL-80MG`. Pending pharmacist approval, not for prescribing. Workbook adult_telmisartan.

### Adult · Valsartan

- Valsartan — Tablet, 40 mg, Oral. Proposed code `VALSARTAN-TABL-40MG`. Pending pharmacist approval, not for prescribing. Workbook adult_valsartan.
- Valsartan — Tablet, 80 mg, Oral. Proposed code `VALSARTAN-TABL-80MG`. Pending pharmacist approval, not for prescribing. Workbook adult_valsartan.

### Adult · Nimodipine

- Nimodipine — Tablet, 30 mg, Oral. Proposed code `NIMODIPINE-TABL-30MG`. Pending pharmacist approval, not for prescribing. Workbook adult_nimodipine.

### Adult · Diltiazem

- Diltiazem — Tablet, 30 mg, Oral. Proposed code `DILTIAZEM-TABL-30MG`. Pending pharmacist approval, not for prescribing. Workbook adult_diltiazem.
- Diltiazem — Tablet, 60 mg, Oral. Proposed code `DILTIAZEM-TABL-60MG`. Pending pharmacist approval, not for prescribing. Workbook adult_diltiazem.
- Diltiazem — Tablet, 90 mg, Oral. Proposed code `DILTIAZEM-TABL-90MG`. Pending pharmacist approval, not for prescribing. Workbook adult_diltiazem.

### Adult · Amiloride + hydrochlorothiazide

- Amiloride + hydrochlorothiazide — Tablet, 2.5 mg + 25 mg, Oral. Proposed code `AMILORIDEHYD-TABL-25MG25MG`. Pending pharmacist approval, not for prescribing. Workbook adult_amiloride_hydrochlorothiazide.

### Adult · Amiodarone

- Amiodarone — Tablet, 100 mg, Oral. Proposed code `AMIODARONE-TABL-100MG`. Pending pharmacist approval, not for prescribing. Workbook adult_amiodarone.
- Amiodarone — Tablet, 200 mg, Oral. Proposed code `AMIODARONE-TABL-200MG`. Pending pharmacist approval, not for prescribing. Workbook adult_amiodarone.
- Amiodarone — Injection, 50 mg/mL, Intravenous. Proposed code `AMIODARONE-INJE-50MGML`. Pending pharmacist approval, not for prescribing. Workbook adult_amiodarone.

### Adult · Digoxin

- Digoxin — Tablet, 62.5 mcg, Oral. Proposed code `DIGOXIN-TABL-625MCG`. Pending pharmacist approval, not for prescribing. Workbook adult_digoxin.
- Digoxin — Tablet, 125 mcg, Oral. Proposed code `DIGOXIN-TABL-125MCG`. Pending pharmacist approval, not for prescribing. Workbook adult_digoxin.
- Digoxin — Tablet, 250 mcg, Oral. Proposed code `DIGOXIN-TABL-250MCG`. Pending pharmacist approval, not for prescribing. Workbook adult_digoxin.
- Digoxin — Injection, 100 mcg/mL, Intravenous. Proposed code `DIGOXIN-INJE-100MCGML`. Pending pharmacist approval, not for prescribing. Workbook adult_digoxin.
- Digoxin — Oral Liquid, 50 mcg/mL, Oral. Proposed code `DIGOXIN-ORAL-50MCGML`. Pending pharmacist approval, not for prescribing. Workbook adult_digoxin.

### Adult · Dobutamine

- Dobutamine — Injection, 12.5 mg/mL common presentation, Intravenous. Proposed code `DOBUTAMINE-INJE-125MGMLCOMMONPRESE`. Pending pharmacist approval, not for prescribing. Workbook adult_dobutamine.

### Adult · Glyceryl trinitrate (nitroglycerin)

- Glyceryl trinitrate (nitroglycerin) — Infusion, Sublingual tablet 500 mcg, Intravenous. Proposed code `GLYCERYLTRIN-INFU-SUBLINGUALTABLET50`. Pending pharmacist approval, not for prescribing. Workbook adult_glyceryl_trinitrate_nitroglycerin.

### Adult · Isosorbide dinitrate

- Isosorbide dinitrate — Tablet, 5 mg, Oral. Proposed code `ISOSORBIDEDI-TABL-5MG`. Pending pharmacist approval, not for prescribing. Workbook adult_isosorbide_dinitrate.
- Isosorbide dinitrate — Tablet, 10 mg, Oral. Proposed code `ISOSORBIDEDI-TABL-10MG`. Pending pharmacist approval, not for prescribing. Workbook adult_isosorbide_dinitrate.
- Isosorbide dinitrate — Tablet, 20 mg, Oral. Proposed code `ISOSORBIDEDI-TABL-20MG`. Pending pharmacist approval, not for prescribing. Workbook adult_isosorbide_dinitrate.
- Isosorbide dinitrate — Tablet, 30 mg, Oral. Proposed code `ISOSORBIDEDI-TABL-30MG`. Pending pharmacist approval, not for prescribing. Workbook adult_isosorbide_dinitrate.

### Adult · Clopidogrel

- Clopidogrel — Tablet, 75 mg, Oral. Proposed code `CLOPIDOGREL-TABL-75MG`. Pending pharmacist approval, not for prescribing. Workbook adult_clopidogrel.

### Adult · Atorvastatin

- Atorvastatin — Tablet, 10 mg, Oral. Proposed code `ATORVASTATIN-TABL-10MG`. Pending pharmacist approval, not for prescribing. Workbook adult_atorvastatin.
- Atorvastatin — Tablet, 20 mg, Oral. Proposed code `ATORVASTATIN-TABL-20MG`. Pending pharmacist approval, not for prescribing. Workbook adult_atorvastatin.
- Atorvastatin — Tablet, 40 mg, Oral. Proposed code `ATORVASTATIN-TABL-40MG`. Pending pharmacist approval, not for prescribing. Workbook adult_atorvastatin.
- Atorvastatin — Tablet, 80 mg, Oral. Proposed code `ATORVASTATIN-TABL-80MG`. Pending pharmacist approval, not for prescribing. Workbook adult_atorvastatin.

### Adult · Simvastatin

- Simvastatin — Tablet, 10 mg, Oral. Proposed code `SIMVASTATIN-TABL-10MG`. Pending pharmacist approval, not for prescribing. Workbook adult_simvastatin.
- Simvastatin — Tablet, 20 mg, Oral. Proposed code `SIMVASTATIN-TABL-20MG`. Pending pharmacist approval, not for prescribing. Workbook adult_simvastatin.
- Simvastatin — Tablet, 40 mg, Oral. Proposed code `SIMVASTATIN-TABL-40MG`. Pending pharmacist approval, not for prescribing. Workbook adult_simvastatin.

### Adult · Rosuvastatin

- Rosuvastatin — Tablet, 5 mg, Oral. Proposed code `ROSUVASTATIN-TABL-5MG`. Pending pharmacist approval, not for prescribing. Workbook adult_rosuvastatin.
- Rosuvastatin — Tablet, 10 mg, Oral. Proposed code `ROSUVASTATIN-TABL-10MG`. Pending pharmacist approval, not for prescribing. Workbook adult_rosuvastatin.
- Rosuvastatin — Tablet, 20 mg, Oral. Proposed code `ROSUVASTATIN-TABL-20MG`. Pending pharmacist approval, not for prescribing. Workbook adult_rosuvastatin.
- Rosuvastatin — Tablet, 40 mg, Oral. Proposed code `ROSUVASTATIN-TABL-40MG`. Pending pharmacist approval, not for prescribing. Workbook adult_rosuvastatin.

### Adult · Ezetimibe

- Ezetimibe — Tablet, 10 mg, Oral. Proposed code `EZETIMIBE-TABL-10MG`. Pending pharmacist approval, not for prescribing. Workbook adult_ezetimibe.

### Adult · Enoxaparin

- Enoxaparin — Injection, common 20 mg, Subcutaneous. Proposed code `ENOXAPARIN-INJE-COMMON20MG`. Pending pharmacist approval, not for prescribing. Workbook adult_enoxaparin.
- Enoxaparin — Injection, 40 mg, Subcutaneous. Proposed code `ENOXAPARIN-INJE-40MG`. Pending pharmacist approval, not for prescribing. Workbook adult_enoxaparin.
- Enoxaparin — Injection, 60 mg, Subcutaneous. Proposed code `ENOXAPARIN-INJE-60MG`. Pending pharmacist approval, not for prescribing. Workbook adult_enoxaparin.
- Enoxaparin — Injection, 80 mg, Subcutaneous. Proposed code `ENOXAPARIN-INJE-80MG`. Pending pharmacist approval, not for prescribing. Workbook adult_enoxaparin.
- Enoxaparin — Injection, 100 mg presentations, Subcutaneous. Proposed code `ENOXAPARIN-INJE-100MGPRESENTATIONS`. Pending pharmacist approval, not for prescribing. Workbook adult_enoxaparin.

### Adult · Heparin sodium

- Heparin sodium — Injection, 1,000 units/mL, Intravenous or Subcutaneous. Proposed code `HEPARINSODIU-INJE-1000UNITSML`. Pending pharmacist approval, not for prescribing. Workbook adult_heparin_sodium.
- Heparin sodium — Injection, 5,000 units/mL, Intravenous or Subcutaneous. Proposed code `HEPARINSODIU-INJE-5000UNITSML`. Pending pharmacist approval, not for prescribing. Workbook adult_heparin_sodium.

### Adult · Protamine sulfate

- Protamine sulfate — Injection, 10 mg/mL, Intravenous. Proposed code `PROTAMINESUL-INJE-10MGML`. Pending pharmacist approval, not for prescribing. Workbook adult_protamine_sulfate.

### Adult · Phytomenadione (vitamin K1)

- Phytomenadione (vitamin K1) — Injection, 1 mg/mL or 10 mg/mL, Intravenous or intramuscular. Proposed code `PHYTOMENADIO-INJE-1MGMLOR10MGML`. Pending pharmacist approval, not for prescribing. Workbook adult_phytomenadione_vitamin_k1.
- Phytomenadione (vitamin K1) — Tablet, 10 mg, Oral. Proposed code `PHYTOMENADIO-TABL-10MG`. Pending pharmacist approval, not for prescribing. Workbook adult_phytomenadione_vitamin_k1.

### Adult · Eplerenone

- Eplerenone — Tablet, 25 mg, Oral. Proposed code `EPLERENONE-TABL-25MG`. Pending pharmacist approval, not for prescribing. Workbook adult_eplerenone.
- Eplerenone — Tablet, 50 mg, Oral. Proposed code `EPLERENONE-TABL-50MG`. Pending pharmacist approval, not for prescribing. Workbook adult_eplerenone.

### Adult · Carvedilol

- Carvedilol — Tablet, 6.25 mg, Oral. Proposed code `CARVEDILOL-TABL-625MG`. Pending pharmacist approval, not for prescribing. Workbook adult_carvedilol.
- Carvedilol — Tablet, 12.5 mg, Oral. Proposed code `CARVEDILOL-TABL-125MG`. Pending pharmacist approval, not for prescribing. Workbook adult_carvedilol.
- Carvedilol — Tablet, 25 mg, Oral. Proposed code `CARVEDILOL-TABL-25MG`. Pending pharmacist approval, not for prescribing. Workbook adult_carvedilol.

### Adult · Metoprolol

- Metoprolol — Tablet, 25 mg, Oral. Proposed code `METOPROLOL-TABL-25MG`. Pending pharmacist approval, not for prescribing. Workbook adult_metoprolol.
- Metoprolol — Tablet, 50 mg, Oral. Proposed code `METOPROLOL-TABL-50MG`. Pending pharmacist approval, not for prescribing. Workbook adult_metoprolol.
- Metoprolol — Tablet, 100 mg, Oral. Proposed code `METOPROLOL-TABL-100MG`. Pending pharmacist approval, not for prescribing. Workbook adult_metoprolol.

### Adult · Propranolol

- Propranolol — Tablet, 10 mg, Oral. Proposed code `PROPRANOLOL-TABL-10MG`. Pending pharmacist approval, not for prescribing. Workbook adult_propranolol.
- Propranolol — Tablet, 20 mg, Oral. Proposed code `PROPRANOLOL-TABL-20MG`. Pending pharmacist approval, not for prescribing. Workbook adult_propranolol.
- Propranolol — Tablet, 40 mg, Oral. Proposed code `PROPRANOLOL-TABL-40MG`. Pending pharmacist approval, not for prescribing. Workbook adult_propranolol.

### Adult · Adenosine

- Adenosine — Injection, 3 mg/mL (2 mL vial), Intravenous. Proposed code `ADENOSINE-INJE-3MGML2MLVIAL`. Pending pharmacist approval, not for prescribing. Workbook adult_adenosine.

### Adult · Apixaban

- Apixaban — Tablet, 2.5 mg, Oral. Proposed code `APIXABAN-TABL-25MG`. Pending pharmacist approval, not for prescribing. Workbook adult_apixaban.
- Apixaban — Tablet, 5 mg, Oral. Proposed code `APIXABAN-TABL-5MG`. Pending pharmacist approval, not for prescribing. Workbook adult_apixaban.

### Adult · Rivaroxaban

- Rivaroxaban — Tablet, 2.5 mg, Oral. Proposed code `RIVAROXABAN-TABL-25MG`. Pending pharmacist approval, not for prescribing. Workbook adult_rivaroxaban.
- Rivaroxaban — Tablet, 10 mg, Oral. Proposed code `RIVAROXABAN-TABL-10MG`. Pending pharmacist approval, not for prescribing. Workbook adult_rivaroxaban.
- Rivaroxaban — Tablet, 15 mg, Oral. Proposed code `RIVAROXABAN-TABL-15MG`. Pending pharmacist approval, not for prescribing. Workbook adult_rivaroxaban.
- Rivaroxaban — Tablet, 20 mg, Oral. Proposed code `RIVAROXABAN-TABL-20MG`. Pending pharmacist approval, not for prescribing. Workbook adult_rivaroxaban.

### Adult · Torasemide (torsemide)

- Torasemide (torsemide) — Tablet, 5 mg, Oral. Proposed code `TORASEMIDETO-TABL-5MG`. Pending pharmacist approval, not for prescribing. Workbook adult_torasemide_torsemide.
- Torasemide (torsemide) — Tablet, 10 mg, Oral. Proposed code `TORASEMIDETO-TABL-10MG`. Pending pharmacist approval, not for prescribing. Workbook adult_torasemide_torsemide.

### Adult · Mannitol

- Mannitol — Infusion, 10%, Intravenous. Proposed code `MANNITOL-INFU-10`. Pending pharmacist approval, not for prescribing. Workbook adult_mannitol.
- Mannitol — Infusion, 20%, Intravenous. Proposed code `MANNITOL-INFU-20`. Pending pharmacist approval, not for prescribing. Workbook adult_mannitol.

### Adult · Vildagliptin

- Vildagliptin — Tablet, 50 mg, Oral. Proposed code `VILDAGLIPTIN-TABL-50MG`. Pending pharmacist approval, not for prescribing. Workbook adult_vildagliptin.

### Adult · Insulin detemir

- Insulin detemir — Injection, 100 units/mL cartridge, Subcutaneous. Proposed code `INSULINDETEM-INJE-100UNITSMLCARTRIDG`. Pending pharmacist approval, not for prescribing. Workbook adult_insulin_detemir.

### Adult · Insulin glulisine

- Insulin glulisine — Injection, 100 units/mL vial / cartridge / pen, Subcutaneous. Proposed code `INSULINGLULI-INJE-100UNITSMLVIALCART`. Pending pharmacist approval, not for prescribing. Workbook adult_insulin_glulisine.

### Adult · Intermediate-acting insulin (NPH/isophane)

- Intermediate-acting insulin (NPH/isophane) — Injection, 100 units/mL vial, Subcutaneous. Proposed code `INTERMEDIATE-INJE-100UNITSMLVIAL`. Pending pharmacist approval, not for prescribing. Workbook adult_intermediate_acting_insulin_nph_isophane.

### Adult · Glucagon

- Glucagon — Injection, 1 mg kit, Intravenous or intramuscular. Proposed code `GLUCAGON-INJE-1MGKIT`. Pending pharmacist approval, not for prescribing. Workbook adult_glucagon.

### Adult · Carbimazole

- Carbimazole — Tablet, 5 mg, Oral. Proposed code `CARBIMAZOLE-TABL-5MG`. Pending pharmacist approval, not for prescribing. Workbook adult_carbimazole.

### Adult · Propylthiouracil

- Propylthiouracil — Tablet, 50 mg, Oral. Proposed code `PROPYLTHIOUR-TABL-50MG`. Pending pharmacist approval, not for prescribing. Workbook adult_propylthiouracil.

### Adult · Levothyroxine

- Levothyroxine — Tablet, 50 mcg, Oral. Proposed code `LEVOTHYROXIN-TABL-50MCG`. Pending pharmacist approval, not for prescribing. Workbook adult_levothyroxine.
- Levothyroxine — Tablet, 100 mcg, Oral. Proposed code `LEVOTHYROXIN-TABL-100MCG`. Pending pharmacist approval, not for prescribing. Workbook adult_levothyroxine.

### Adult · Liothyronine

- Liothyronine — Tablet, 20 mcg, Oral. Proposed code `LIOTHYRONINE-TABL-20MCG`. Pending pharmacist approval, not for prescribing. Workbook adult_liothyronine.

### Adult · Lugol's solution

- Lugol's solution — Oral Liquid, Potassium iodide 100 mg/mL + iodine 50 mg/mL, Oral. Proposed code `LUGOLSSOLUTI-ORAL-POTASSIUMIODIDE100`. Pending pharmacist approval, not for prescribing. Workbook adult_lugol_s_solution.

### Adult · Potassium iodide

- Potassium iodide — Tablet, 65 mg, Oral. Proposed code `POTASSIUMIOD-TABL-65MG`. Pending pharmacist approval, not for prescribing. Workbook adult_potassium_iodide.
- Potassium iodide — Tablet, 130 mg, Oral. Proposed code `POTASSIUMIOD-TABL-130MG`. Pending pharmacist approval, not for prescribing. Workbook adult_potassium_iodide.
- Potassium iodide — Oral Liquid, 65 mg/mL, Oral. Proposed code `POTASSIUMIOD-ORAL-65MGML`. Pending pharmacist approval, not for prescribing. Workbook adult_potassium_iodide.

### Adult · Beclomethasone

- Beclomethasone — Inhaler, 100 mcg/dose, Inhaled. Proposed code `BECLOMETHASO-INHA-100MCGDOSE`. Pending pharmacist approval, not for prescribing. Workbook adult_beclomethasone.
- Beclomethasone — Inhaler, 200 mcg/dose, Inhaled. Proposed code `BECLOMETHASO-INHA-200MCGDOSE`. Pending pharmacist approval, not for prescribing. Workbook adult_beclomethasone.

### Adult · Chlorphenamine (chlorpheniramine)

- Chlorphenamine (chlorpheniramine) — Tablet, 4 mg, Oral. Proposed code `CHLORPHENAMI-TABL-4MG`. Pending pharmacist approval, not for prescribing. Workbook adult_chlorphenamine_chlorpheniramine.

### Adult · Cetirizine

- Cetirizine — Tablet, 10 mg, Oral. Proposed code `CETIRIZINE-TABL-10MG`. Pending pharmacist approval, not for prescribing. Workbook adult_cetirizine.
- Cetirizine — Oral Liquid, 5 mg/5 mL (validate stock), Oral. Proposed code `CETIRIZINE-ORAL-5MG5MLVALIDATESTOC`. Pending pharmacist approval, not for prescribing. Workbook adult_cetirizine.

### Adult · Pantoprazole

- Pantoprazole — Tablet, 20 mg, Oral. Proposed code `PANTOPRAZOLE-TABL-20MG`. Pending pharmacist approval, not for prescribing. Workbook adult_pantoprazole.
- Pantoprazole — Tablet, 40 mg, Oral. Proposed code `PANTOPRAZOLE-TABL-40MG`. Pending pharmacist approval, not for prescribing. Workbook adult_pantoprazole.
- Pantoprazole — Injection, 40 mg, Intravenous. Proposed code `PANTOPRAZOLE-INJE-40MG`. Pending pharmacist approval, not for prescribing. Workbook adult_pantoprazole.

### Adult · Ranitidine

- Ranitidine — Tablet, 150 mg, Oral. Proposed code `RANITIDINE-TABL-150MG`. Pending pharmacist approval, not for prescribing. Workbook adult_ranitidine.
- Ranitidine — Tablet, 300 mg, Oral. Proposed code `RANITIDINE-TABL-300MG`. Pending pharmacist approval, not for prescribing. Workbook adult_ranitidine.
- Ranitidine — Injection, 25 mg/mL - check current regulatory status/availability, Intravenous. Proposed code `RANITIDINE-INJE-25MGMLCHECKCURRENT`. Pending pharmacist approval, not for prescribing. Workbook adult_ranitidine.

### Adult · Hyoscine butylbromide

- Hyoscine butylbromide — Tablet, 10 mg, Oral. Proposed code `HYOSCINEBUTY-TABL-10MG`. Pending pharmacist approval, not for prescribing. Workbook adult_hyoscine_butylbromide.
- Hyoscine butylbromide — Injection, 20 mg/mL, Intravenous or intramuscular. Proposed code `HYOSCINEBUTY-INJE-20MGML`. Pending pharmacist approval, not for prescribing. Workbook adult_hyoscine_butylbromide.

### Adult · Promethazine

- Promethazine — Tablet, 10 mg, Oral. Proposed code `PROMETHAZINE-TABL-10MG`. Pending pharmacist approval, not for prescribing. Workbook adult_promethazine.
- Promethazine — Tablet, 25 mg, Oral. Proposed code `PROMETHAZINE-TABL-25MG`. Pending pharmacist approval, not for prescribing. Workbook adult_promethazine.
- Promethazine — Oral Liquid, 5 mg/5 mL, Oral. Proposed code `PROMETHAZINE-ORAL-5MG5ML`. Pending pharmacist approval, not for prescribing. Workbook adult_promethazine.
- Promethazine — Injection, 25 mg/mL, Intravenous or intramuscular. Proposed code `PROMETHAZINE-INJE-25MGML`. Pending pharmacist approval, not for prescribing. Workbook adult_promethazine.

### Adult · Cyclizine

- Cyclizine — Tablet, 25 mg, Oral. Proposed code `CYCLIZINE-TABL-25MG`. Pending pharmacist approval, not for prescribing. Workbook adult_cyclizine.
- Cyclizine — Tablet, 50 mg, Oral. Proposed code `CYCLIZINE-TABL-50MG`. Pending pharmacist approval, not for prescribing. Workbook adult_cyclizine.
- Cyclizine — Injection, 50 mg/mL, Intravenous or intramuscular. Proposed code `CYCLIZINE-INJE-50MGML`. Pending pharmacist approval, not for prescribing. Workbook adult_cyclizine.

### Adult · Domperidone

- Domperidone — Tablet, 10 mg, Oral. Proposed code `DOMPERIDONE-TABL-10MG`. Pending pharmacist approval, not for prescribing. Workbook adult_domperidone.

### Adult · Senna

- Senna — Tablet, 7.5 mg sennosides, Oral. Proposed code `SENNA-TABL-75MGSENNOSIDES`. Pending pharmacist approval, not for prescribing. Workbook adult_senna.
- Senna — Oral Liquid, 7.5 mg/5 mL, Oral. Proposed code `SENNA-ORAL-75MG5ML`. Pending pharmacist approval, not for prescribing. Workbook adult_senna.

### Adult · Docusate sodium

- Docusate sodium — Capsule, 100 mg, Oral. Proposed code `DOCUSATESODI-CAPS-100MG`. Pending pharmacist approval, not for prescribing. Workbook adult_docusate_sodium.
- Docusate sodium — Oral Liquid, 50 mg/5 mL, Oral. Proposed code `DOCUSATESODI-ORAL-50MG5ML`. Pending pharmacist approval, not for prescribing. Workbook adult_docusate_sodium.

### Adult · Oral rehydration salts (low osmolarity)

- Oral rehydration salts (low osmolarity) — Oral Liquid, Powder sachets to prepare 200 mL, Oral. Proposed code `ORALREHYDRAT-ORAL-POWDERSACHETSTOPRE`. Pending pharmacist approval, not for prescribing. Workbook adult_oral_rehydration_salts_low_osmolarity.
- Oral rehydration salts (low osmolarity) — Oral Liquid, 500 mL, Oral. Proposed code `ORALREHYDRAT-ORAL-500ML`. Pending pharmacist approval, not for prescribing. Workbook adult_oral_rehydration_salts_low_osmolarity.
- Oral rehydration salts (low osmolarity) — Oral Liquid, 1 L, Oral. Proposed code `ORALREHYDRAT-ORAL-1L`. Pending pharmacist approval, not for prescribing. Workbook adult_oral_rehydration_salts_low_osmolarity.

### Adult · Zinc sulfate

- Zinc sulfate — Tablet, 20 mg elemental zinc dispersible tablet, Oral. Proposed code `ZINCSULFATE-TABL-20MGELEMENTALZINCD`. Pending pharmacist approval, not for prescribing. Workbook adult_zinc_sulfate.
- Zinc sulfate — Oral Liquid, 20 mg elemental zinc dispersible tablet, Oral. Proposed code `ZINCSULFATE-ORAL-20MGELEMENTALZINCD`. Pending pharmacist approval, not for prescribing. Workbook adult_zinc_sulfate.

### Adult · Loperamide

- Loperamide — Capsule, 2 mg, Oral. Proposed code `LOPERAMIDE-CAPS-2MG`. Pending pharmacist approval, not for prescribing. Workbook adult_loperamide.
- Loperamide — Tablet, 2 mg, Oral. Proposed code `LOPERAMIDE-TABL-2MG`. Pending pharmacist approval, not for prescribing. Workbook adult_loperamide.

### Adult · Calcium gluconate

- Calcium gluconate — Injection, 100 mg/mL in 10 mL ampoule, Intravenous. Proposed code `CALCIUMGLUCO-INJE-100MGMLIN10MLAMPOU`. Pending pharmacist approval, not for prescribing. Workbook adult_calcium_gluconate.

### Adult · Sodium bicarbonate

- Sodium bicarbonate — Injection, 8.4% and other product strengths, Intravenous. Proposed code `SODIUMBICARB-INJE-84ANDOTHERPRODUCTS`. Pending pharmacist approval, not for prescribing. Workbook adult_sodium_bicarbonate.

### Adult · Ferrous salts (elemental iron)

- Ferrous salts (elemental iron) — Tablet, equivalent to 60 mg elemental iron, Oral. Proposed code `FERROUSSALTS-TABL-EQUIVALENTTO60MGEL`. Pending pharmacist approval, not for prescribing. Workbook adult_ferrous_salts_elemental_iron.
- Ferrous salts (elemental iron) — Oral Liquid, equivalent to 25 mg iron/mL, Oral. Proposed code `FERROUSSALTS-ORAL-EQUIVALENTTO25MGIR`. Pending pharmacist approval, not for prescribing. Workbook adult_ferrous_salts_elemental_iron.

### Adult · Folic acid

- Folic acid — Tablet, 400 mcg, Oral. Proposed code `FOLICACID-TABL-400MCG`. Pending pharmacist approval, not for prescribing. Workbook adult_folic_acid.
- Folic acid — Tablet, 1 mg, Oral. Proposed code `FOLICACID-TABL-1MG`. Pending pharmacist approval, not for prescribing. Workbook adult_folic_acid.
- Folic acid — Tablet, 5 mg, Oral. Proposed code `FOLICACID-TABL-5MG`. Pending pharmacist approval, not for prescribing. Workbook adult_folic_acid.
- Folic acid — Injection, 5 mg/mL, Intravenous or intramuscular. Proposed code `FOLICACID-INJE-5MGML`. Pending pharmacist approval, not for prescribing. Workbook adult_folic_acid.

### Adult · Hydroxocobalamin (vitamin B12)

- Hydroxocobalamin (vitamin B12) — Injection, 1 mg in 1 mL ampoule, Intramuscular. Proposed code `HYDROXOCOBAL-INJE-1MGIN1MLAMPOULE`. Pending pharmacist approval, not for prescribing. Workbook adult_hydroxocobalamin_vitamin_b12.

### Adult · Thiamine (vitamin B1)

- Thiamine (vitamin B1) — Capsule, 50 mg, Oral. Proposed code `THIAMINEVITA-CAPS-50MG`. Pending pharmacist approval, not for prescribing. Workbook adult_thiamine_vitamin_b1.
- Thiamine (vitamin B1) — Tablet, 50 mg, Oral. Proposed code `THIAMINEVITA-TABL-50MG`. Pending pharmacist approval, not for prescribing. Workbook adult_thiamine_vitamin_b1.
- Thiamine (vitamin B1) — Tablet, 100 mg, Oral. Proposed code `THIAMINEVITA-TABL-100MG`. Pending pharmacist approval, not for prescribing. Workbook adult_thiamine_vitamin_b1.
- Thiamine (vitamin B1) — Injection, 100 mg/mL, Intravenous or intramuscular. Proposed code `THIAMINEVITA-INJE-100MGML`. Pending pharmacist approval, not for prescribing. Workbook adult_thiamine_vitamin_b1.

### Adult · Ascorbic acid (vitamin C)

- Ascorbic acid (vitamin C) — Tablet, 50 mg, Oral. Proposed code `ASCORBICACID-TABL-50MG`. Pending pharmacist approval, not for prescribing. Workbook adult_ascorbic_acid_vitamin_c.
- Ascorbic acid (vitamin C) — Tablet, 100 mg, Oral. Proposed code `ASCORBICACID-TABL-100MG`. Pending pharmacist approval, not for prescribing. Workbook adult_ascorbic_acid_vitamin_c.

### Adult · Retinol (vitamin A)

- Retinol (vitamin A) — Capsule, 100,000 IU, Oral. Proposed code `RETINOLVITAM-CAPS-100000IU`. Pending pharmacist approval, not for prescribing. Workbook adult_retinol_vitamin_a.
- Retinol (vitamin A) — Capsule, 200,000 IU, Oral. Proposed code `RETINOLVITAM-CAPS-200000IU`. Pending pharmacist approval, not for prescribing. Workbook adult_retinol_vitamin_a.

### Adult · Erythropoietin

- Erythropoietin — Injection, multiple strengths 1,000-40,000 IU (confirm exact stocked SKU), Subcutaneous or Intravenous. Proposed code `ERYTHROPOIET-INJE-MULTIPLESTRENGTHS1`. Pending pharmacist approval, not for prescribing. Workbook adult_erythropoietin.

### Adult · Iron sucrose

- Iron sucrose — Injection, 20 mg/mL (common presentation, Intravenous. Proposed code `IRONSUCROSE-INJE-20MGMLCOMMONPRESEN`. Pending pharmacist approval, not for prescribing. Workbook adult_iron_sucrose.

### Adult · Albumin human

- Albumin human — Infusion, 5%, Intravenous. Proposed code `ALBUMINHUMAN-INFU-5`. Pending pharmacist approval, not for prescribing. Workbook adult_albumin_human.
- Albumin human — Infusion, 20%, Intravenous. Proposed code `ALBUMINHUMAN-INFU-20`. Pending pharmacist approval, not for prescribing. Workbook adult_albumin_human.

### Adult · Coagulation factor IX

- Coagulation factor IX — Injection, 500 IU/vial, Intravenous. Proposed code `COAGULATIONF-INJE-500IUVIAL`. Pending pharmacist approval, not for prescribing. Workbook adult_coagulation_factor_ix.
- Coagulation factor IX — Injection, 1,000 IU/vial, Intravenous. Proposed code `COAGULATIONF-INJE-1000IUVIAL`. Pending pharmacist approval, not for prescribing. Workbook adult_coagulation_factor_ix.

### Adult · Naloxone

- Naloxone — Injection, 0.4 mg/mL, Intravenous or intramuscular. Proposed code `NALOXONE-INJE-04MGML`. Pending pharmacist approval, not for prescribing. Workbook adult_naloxone.

### Adult · Succimer (DMSA)

- Succimer (DMSA) — Capsule, 100 mg (common product, Oral. Proposed code `SUCCIMERDMSA-CAPS-100MGCOMMONPRODUCT`. Pending pharmacist approval, not for prescribing. Workbook adult_succimer_dmsa.

### Adult · Deferoxamine

- Deferoxamine — Injection, 500 mg vial (verify stock), Intravenous or intramuscular. Proposed code `DEFEROXAMINE-INJE-500MGVIALVERIFYSTO`. Pending pharmacist approval, not for prescribing. Workbook adult_deferoxamine.

### Adult · Carbetocin

- Carbetocin — Injection, Heat-stable injection 100 mcg/mL, Intravenous or intramuscular. Proposed code `CARBETOCIN-INJE-HEATSTABLEINJECTIO`. Pending pharmacist approval, not for prescribing. Workbook adult_carbetocin.

### Adult · Anti-tetanus serum

- Anti-tetanus serum — Injection, 1,500 IU, Intravenous or intramuscular. Proposed code `ANTITETANUSS-INJE-1500IU`. Pending pharmacist approval, not for prescribing. Workbook adult_anti_tetanus_serum.
- Anti-tetanus serum — Injection, 10,000 IU per vial, Intravenous or intramuscular. Proposed code `ANTITETANUSS-INJE-10000IUPERVIAL`. Pending pharmacist approval, not for prescribing. Workbook adult_anti_tetanus_serum.

### Adult · Anti-tetanus immunoglobulin (TIG)

- Anti-tetanus immunoglobulin (TIG) — Injection, Paediatric list: 250 IU, Intramuscular. Proposed code `ANTITETANUSI-INJE-PAEDIATRICLIST250I`. Clear presentation. Workbook adult_anti_tetanus_immunoglobulin_tig.
- Anti-tetanus immunoglobulin (TIG) — Injection, 500 IU per 1 mL vial, Intramuscular. Proposed code `ANTITETANUSI-INJE-500IUPER1MLVIAL`. Clear presentation. Workbook adult_anti_tetanus_immunoglobulin_tig.

### Adult · Anti-rabies immunoglobulin

- Anti-rabies immunoglobulin — Injection, 150 IU/mL common product, Intramuscular. Proposed code `ANTIRABIESIM-INJE-150IUMLCOMMONPRODU`. Clear presentation. Workbook adult_anti_rabies_immunoglobulin.

### Adult · Rabies vaccine

- Rabies vaccine — Injection, potency/product-specific (2.5 IU/mL presentation in national list), Intramuscular. Proposed code `RABIESVACCIN-INJE-POTENCYPRODUCTSPEC`. Pending pharmacist approval, not for prescribing. Workbook adult_rabies_vaccine.

### Adult · Anti-snake venom

- Anti-snake venom — Injection, Polyvalent 10 mL, Intravenous. Proposed code `ANTISNAKEVEN-INJE-POLYVALENT10ML`. Clear presentation. Workbook adult_anti_snake_venom.
- Anti-snake venom — Injection, 20 mL presentations, Intravenous. Proposed code `ANTISNAKEVEN-INJE-20MLPRESENTATIONS`. Clear presentation. Workbook adult_anti_snake_venom.

### Adult · BCG vaccine

- BCG vaccine — Injection, Lyophilised 10-dose / 20-dose vial with diluent. Proposed code `BCGVACCINE-INJE-LYOPHILISED10DOSE2`. Pending pharmacist approval, not for prescribing. Workbook adult_bcg_vaccine.

### Adult · Pentavalent DPT-HepB-Hib vaccine

- Pentavalent DPT-HepB-Hib vaccine — Injection, Liquid injection 10-dose vial, Intramuscular. Proposed code `PENTAVALENTD-INJE-LIQUIDINJECTION10D`. Pending pharmacist approval, not for prescribing. Workbook adult_pentavalent_dpt_hepb_hib_vaccine.

### Adult · Measles vaccine

- Measles vaccine — Injection, Lyophilised injection 10-dose vial, Subcutaneous. Proposed code `MEASLESVACCI-INJE-LYOPHILISEDINJECTI`. Pending pharmacist approval, not for prescribing. Workbook adult_measles_vaccine.

### Adult · Polio vaccine (OPV/IPV)

- Polio vaccine (OPV/IPV) — Oral Liquid, OPV 20-dose vial, Oral. Proposed code `POLIOVACCINE-ORAL-OPV20DOSEVIAL`. Pending pharmacist approval, not for prescribing. Workbook adult_polio_vaccine_opv_ipv.
- Polio vaccine (OPV/IPV) — Oral Liquid, IPV 5-dose / 10-dose vial, Oral. Proposed code `POLIOVACCINE-ORAL-IPV5DOSE10DOSEVIAL`. Pending pharmacist approval, not for prescribing. Workbook adult_polio_vaccine_opv_ipv.

### Adult · Pneumococcal conjugate vaccine

- Pneumococcal conjugate vaccine — Injection, Liquid injection 2-dose / 4-dose vial (child EML), Intramuscular. Proposed code `PNEUMOCOCCAL-INJE-LIQUIDINJECTION2DO`. Pending pharmacist approval, not for prescribing. Workbook adult_pneumococcal_conjugate_vaccine.

### Adult · Rotavirus vaccine

- Rotavirus vaccine — Oral Liquid, Oral 5-dose vial, Oral. Proposed code `ROTAVIRUSVAC-ORAL-ORAL5DOSEVIAL`. Pending pharmacist approval, not for prescribing. Workbook adult_rotavirus_vaccine.

### Adult · Yellow fever vaccine

- Yellow fever vaccine — Injection, Lyophilised injection 10-dose vial, Subcutaneous. Proposed code `YELLOWFEVERV-INJE-LYOPHILISEDINJECTI`. Pending pharmacist approval, not for prescribing. Workbook adult_yellow_fever_vaccine.

### Adult · Meningococcal vaccine

- Meningococcal vaccine — Injection, Lyophilised injection 10-dose vial, Intramuscular or Subcutaneous. Proposed code `MENINGOCOCCA-INJE-LYOPHILISEDINJECTI`. Pending pharmacist approval, not for prescribing. Workbook adult_meningococcal_vaccine.

### Adult · Typhoid vaccine

- Typhoid vaccine — Injection, Injectable 25 mcg/0.5 mL, Intramuscular. Proposed code `TYPHOIDVACCI-INJE-INJECTABLE25MCG05M`. Pending pharmacist approval, not for prescribing. Workbook adult_typhoid_vaccine.

### Adult · Hepatitis B immunoglobulin

- Hepatitis B immunoglobulin — Injection, 220 IU/mL vial (child EML), Intramuscular. Proposed code `HEPATITISBIM-INJE-220IUMLVIALCHILDEM`. Clear presentation. Workbook adult_hepatitis_b_immunoglobulin.

### Adult · Phenobarbital

- Phenobarbital — Tablet, 15 mg, Oral. Proposed code `PHENOBARBITA-TABL-15MG`. Pending pharmacist approval, not for prescribing. Workbook adult_phenobarbital.
- Phenobarbital — Tablet, 30 mg, Oral. Proposed code `PHENOBARBITA-TABL-30MG`. Pending pharmacist approval, not for prescribing. Workbook adult_phenobarbital.
- Phenobarbital — Tablet, 60 mg, Oral. Proposed code `PHENOBARBITA-TABL-60MG`. Pending pharmacist approval, not for prescribing. Workbook adult_phenobarbital.
- Phenobarbital — Tablet, 100 mg, Oral. Proposed code `PHENOBARBITA-TABL-100MG`. Pending pharmacist approval, not for prescribing. Workbook adult_phenobarbital.

### Adult · Phenytoin

- Phenytoin — Capsule, 100 mg, Oral. Proposed code `PHENYTOIN-CAPS-100MG`. Pending pharmacist approval, not for prescribing. Workbook adult_phenytoin.
- Phenytoin — Injection, 50 mg/mL, Intravenous. Proposed code `PHENYTOIN-INJE-50MGML`. Pending pharmacist approval, not for prescribing. Workbook adult_phenytoin.

### Adult · Ethosuximide

- Ethosuximide — Capsule, 250 mg, Oral. Proposed code `ETHOSUXIMIDE-CAPS-250MG`. Pending pharmacist approval, not for prescribing. Workbook adult_ethosuximide.
- Ethosuximide — Oral Liquid, 250 mg/5 mL, Oral. Proposed code `ETHOSUXIMIDE-ORAL-250MG5ML`. Pending pharmacist approval, not for prescribing. Workbook adult_ethosuximide.

### Adult · Lamotrigine

- Lamotrigine — Tablet, 25 mg, Oral. Proposed code `LAMOTRIGINE-TABL-25MG`. Pending pharmacist approval, not for prescribing. Workbook adult_lamotrigine.
- Lamotrigine — Tablet, 50 mg, Oral. Proposed code `LAMOTRIGINE-TABL-50MG`. Pending pharmacist approval, not for prescribing. Workbook adult_lamotrigine.
- Lamotrigine — Tablet, 100 mg, Oral. Proposed code `LAMOTRIGINE-TABL-100MG`. Pending pharmacist approval, not for prescribing. Workbook adult_lamotrigine.
- Lamotrigine — Tablet, 200 mg, Oral. Proposed code `LAMOTRIGINE-TABL-200MG`. Pending pharmacist approval, not for prescribing. Workbook adult_lamotrigine.

### Adult · Haloperidol

- Haloperidol — Tablet, 0.5 mg, Oral. Proposed code `HALOPERIDOL-TABL-05MG`. Clear presentation. Workbook adult_haloperidol.
- Haloperidol — Tablet, 1.5 mg, Oral. Proposed code `HALOPERIDOL-TABL-15MG`. Clear presentation. Workbook adult_haloperidol.
- Haloperidol — Tablet, 5 mg, Oral. Proposed code `HALOPERIDOL-TABL-5MG`. Clear presentation. Workbook adult_haloperidol.
- Haloperidol — Injection, 5 mg/mL, Intramuscular. Proposed code `HALOPERIDOL-INJE-5MGML`. Clear presentation. Workbook adult_haloperidol.

### Adult · Chlorpromazine

- Chlorpromazine — Tablet, 25 mg, Oral. Proposed code `CHLORPROMAZI-TABL-25MG`. Clear presentation. Workbook adult_chlorpromazine.
- Chlorpromazine — Tablet, 50 mg, Oral. Proposed code `CHLORPROMAZI-TABL-50MG`. Clear presentation. Workbook adult_chlorpromazine.
- Chlorpromazine — Tablet, 100 mg, Oral. Proposed code `CHLORPROMAZI-TABL-100MG`. Clear presentation. Workbook adult_chlorpromazine.
- Chlorpromazine — Injection, 25 mg/mL, Intramuscular. Proposed code `CHLORPROMAZI-INJE-25MGML`. Clear presentation. Workbook adult_chlorpromazine.

### Adult · Sertraline

- Sertraline — Tablet, 25 mg, Oral. Proposed code `SERTRALINE-TABL-25MG`. Pending pharmacist approval, not for prescribing. Workbook adult_sertraline.
- Sertraline — Tablet, 50 mg, Oral. Proposed code `SERTRALINE-TABL-50MG`. Pending pharmacist approval, not for prescribing. Workbook adult_sertraline.
- Sertraline — Tablet, 100 mg, Oral. Proposed code `SERTRALINE-TABL-100MG`. Pending pharmacist approval, not for prescribing. Workbook adult_sertraline.

### Adult · Imipramine

- Imipramine — Tablet, 25 mg, Oral. Proposed code `IMIPRAMINE-TABL-25MG`. Clear presentation. Workbook adult_imipramine.

### Adult · Biperiden

- Biperiden — Tablet, 2 mg, Oral. Proposed code `BIPERIDEN-TABL-2MG`. Clear presentation. Workbook adult_biperiden.
- Biperiden — Injection, 5 mg/mL (product-specific), Intravenous or intramuscular. Proposed code `BIPERIDEN-INJE-5MGMLPRODUCTSPECIF`. Pending pharmacist approval, not for prescribing. Workbook adult_biperiden.

### Adult · Benzhexol (trihexyphenidyl)

- Benzhexol (trihexyphenidyl) — Tablet, 2 mg, Oral. Proposed code `BENZHEXOLTRI-TABL-2MG`. Clear presentation. Workbook adult_benzhexol_trihexyphenidyl.
- Benzhexol (trihexyphenidyl) — Tablet, 5 mg, Oral. Proposed code `BENZHEXOLTRI-TABL-5MG`. Clear presentation. Workbook adult_benzhexol_trihexyphenidyl.

### Adult · Levodopa + carbidopa

- Levodopa + carbidopa — Tablet, 100/25 mg, Oral. Proposed code `LEVODOPACARB-TABL-10025MG`. Pending pharmacist approval, not for prescribing. Workbook adult_levodopa_carbidopa.
- Levodopa + carbidopa — Tablet, 250/25 mg (verify stocked products), Oral. Proposed code `LEVODOPACARB-TABL-25025MGVERIFYSTOCK`. Pending pharmacist approval, not for prescribing. Workbook adult_levodopa_carbidopa.

### Adult · Donepezil

- Donepezil — Tablet, 5 mg, Oral. Proposed code `DONEPEZIL-TABL-5MG`. Pending pharmacist approval, not for prescribing. Workbook adult_donepezil.

### Adult · Pregabalin

- Pregabalin — Capsule, 25 mg, Oral. Proposed code `PREGABALIN-CAPS-25MG`. Pending pharmacist approval, not for prescribing. Workbook adult_pregabalin.
- Pregabalin — Capsule, 75 mg, Oral. Proposed code `PREGABALIN-CAPS-75MG`. Pending pharmacist approval, not for prescribing. Workbook adult_pregabalin.
- Pregabalin — Capsule, 150 mg, Oral. Proposed code `PREGABALIN-CAPS-150MG`. Pending pharmacist approval, not for prescribing. Workbook adult_pregabalin.
- Pregabalin — Capsule, 300 mg, Oral. Proposed code `PREGABALIN-CAPS-300MG`. Pending pharmacist approval, not for prescribing. Workbook adult_pregabalin.

### Adult · Gabapentin

- Gabapentin — Capsule, 100 mg, Oral. Proposed code `GABAPENTIN-CAPS-100MG`. Pending pharmacist approval, not for prescribing. Workbook adult_gabapentin.
- Gabapentin — Capsule, 300 mg, Oral. Proposed code `GABAPENTIN-CAPS-300MG`. Pending pharmacist approval, not for prescribing. Workbook adult_gabapentin.
- Gabapentin — Capsule, 400 mg, Oral. Proposed code `GABAPENTIN-CAPS-400MG`. Pending pharmacist approval, not for prescribing. Workbook adult_gabapentin.
- Gabapentin — Tablet, 600 mg, Oral. Proposed code `GABAPENTIN-TABL-600MG`. Pending pharmacist approval, not for prescribing. Workbook adult_gabapentin.

### Adult · Methyl salicylate

- Methyl salicylate — Ointment, 25%, Topical. Proposed code `METHYLSALICY-OINT-25`. Clear presentation. Workbook adult_methyl_salicylate.
- Methyl salicylate — Ointment, 30%, Topical. Proposed code `METHYLSALICY-OINT-30`. Clear presentation. Workbook adult_methyl_salicylate.

### Adult · Diclofenac

- Diclofenac — Tablet, 25 mg, Oral. Proposed code `DICLOFENAC-TABL-25MG`. Pending pharmacist approval, not for prescribing. Workbook adult_diclofenac.
- Diclofenac — Tablet, 50 mg, Oral. Proposed code `DICLOFENAC-TABL-50MG`. Pending pharmacist approval, not for prescribing. Workbook adult_diclofenac.
- Diclofenac — Injection, 25 mg/mL, Intramuscular. Proposed code `DICLOFENAC-INJE-25MGML`. Pending pharmacist approval, not for prescribing. Workbook adult_diclofenac.
- Diclofenac — Injection, gel 1%, Intramuscular. Proposed code `DICLOFENAC-INJE-GEL1`. Pending pharmacist approval, not for prescribing. Workbook adult_diclofenac.

### Adult · Celecoxib

- Celecoxib — Capsule, 100 mg, Oral. Proposed code `CELECOXIB-CAPS-100MG`. Pending pharmacist approval, not for prescribing. Workbook adult_celecoxib.
- Celecoxib — Capsule, 200 mg, Oral. Proposed code `CELECOXIB-CAPS-200MG`. Pending pharmacist approval, not for prescribing. Workbook adult_celecoxib.

### Adult · Allopurinol

- Allopurinol — Tablet, 100 mg, Oral. Proposed code `ALLOPURINOL-TABL-100MG`. Clear presentation. Workbook adult_allopurinol.
- Allopurinol — Tablet, 300 mg, Oral. Proposed code `ALLOPURINOL-TABL-300MG`. Clear presentation. Workbook adult_allopurinol.

### Adult · Febuxostat

- Febuxostat — Tablet, 40 mg, Oral. Proposed code `FEBUXOSTAT-TABL-40MG`. Pending pharmacist approval, not for prescribing. Workbook adult_febuxostat.
- Febuxostat — Tablet, 80 mg, Oral. Proposed code `FEBUXOSTAT-TABL-80MG`. Pending pharmacist approval, not for prescribing. Workbook adult_febuxostat.

### Adult · Colchicine

- Colchicine — Tablet, 0.5 mg, Oral. Proposed code `COLCHICINE-TABL-05MG`. Pending pharmacist approval, not for prescribing. Workbook adult_colchicine.
- Colchicine — Tablet, 1 mg depending on product, Oral. Proposed code `COLCHICINE-TABL-1MGDEPENDINGONPROD`. Pending pharmacist approval, not for prescribing. Workbook adult_colchicine.

### Adult · Fentanyl

- Fentanyl — Injection, 25 mcg/mL, Intravenous. Proposed code `FENTANYL-INJE-25MCGML`. Pending pharmacist approval, not for prescribing. Workbook adult_fentanyl.
- Fentanyl — Injection, 50 mcg/mL, Intravenous. Proposed code `FENTANYL-INJE-50MCGML`. Pending pharmacist approval, not for prescribing. Workbook adult_fentanyl.
- Fentanyl — Injection, patches 12 mcg/h, Intravenous. Proposed code `FENTANYL-INJE-PATCHES12MCGH`. Pending pharmacist approval, not for prescribing. Workbook adult_fentanyl.
- Fentanyl — Injection, 25 mcg/h, Intravenous. Proposed code `FENTANYL-INJE-25MCGH`. Pending pharmacist approval, not for prescribing. Workbook adult_fentanyl.
- Fentanyl — Injection, 75 mcg/h, Intravenous. Proposed code `FENTANYL-INJE-75MCGH`. Pending pharmacist approval, not for prescribing. Workbook adult_fentanyl.

### Adult · Pethidine

- Pethidine — Injection, 50 mg/mL, Intravenous or intramuscular. Proposed code `PETHIDINE-INJE-50MGML`. Pending pharmacist approval, not for prescribing. Workbook adult_pethidine.

### Adult · Pentazocine

- Pentazocine — Injection, 30 mg/mL, Intravenous or intramuscular. Proposed code `PENTAZOCINE-INJE-30MGML`. Pending pharmacist approval, not for prescribing. Workbook adult_pentazocine.

### Adult · Dihydrocodeine

- Dihydrocodeine — Injection, 50 mg/mL, Intravenous or intramuscular. Proposed code `DIHYDROCODEI-INJE-50MGML`. Pending pharmacist approval, not for prescribing. Workbook adult_dihydrocodeine.
- Dihydrocodeine — Tablet, 30 mg, Oral. Proposed code `DIHYDROCODEI-TABL-30MG`. Clear presentation. Workbook adult_dihydrocodeine.

### Adult · Benzyl benzoate

- Benzyl benzoate — Lotion, Lotion 25%, Topical. Proposed code `BENZYLBENZOA-LOTI-LOTION25`. Clear presentation. Workbook adult_benzyl_benzoate.

### Adult · Permethrin

- Permethrin — Cream, 5%, Topical. Proposed code `PERMETHRIN-CREA-5`. Clear presentation. Workbook adult_permethrin.
- Permethrin — Cream, lotion 1%, Topical. Proposed code `PERMETHRIN-CREA-LOTION1`. Clear presentation. Workbook adult_permethrin.

### Adult · Benzoyl peroxide

- Benzoyl peroxide — Gel, Gel 2.5%, Topical. Proposed code `BENZOYLPEROX-GEL-GEL25`. Clear presentation. Workbook adult_benzoyl_peroxide.
- Benzoyl peroxide — Cream, Gel 2.5%, Topical. Proposed code `BENZOYLPEROX-CREA-GEL25`. Clear presentation. Workbook adult_benzoyl_peroxide.
- Benzoyl peroxide — Lotion, Gel 2.5%, Topical. Proposed code `BENZOYLPEROX-LOTI-GEL25`. Clear presentation. Workbook adult_benzoyl_peroxide.
- Benzoyl peroxide — Gel, 5%, Topical. Proposed code `BENZOYLPEROX-GEL-5`. Clear presentation. Workbook adult_benzoyl_peroxide.
- Benzoyl peroxide — Cream, 5%, Topical. Proposed code `BENZOYLPEROX-CREA-5`. Clear presentation. Workbook adult_benzoyl_peroxide.
- Benzoyl peroxide — Lotion, 5%, Topical. Proposed code `BENZOYLPEROX-LOTI-5`. Clear presentation. Workbook adult_benzoyl_peroxide.
- Benzoyl peroxide — Gel, 10%, Topical. Proposed code `BENZOYLPEROX-GEL-10`. Clear presentation. Workbook adult_benzoyl_peroxide.
- Benzoyl peroxide — Cream, 10%, Topical. Proposed code `BENZOYLPEROX-CREA-10`. Clear presentation. Workbook adult_benzoyl_peroxide.
- Benzoyl peroxide — Lotion, 10%, Topical. Proposed code `BENZOYLPEROX-LOTI-10`. Clear presentation. Workbook adult_benzoyl_peroxide.
- Benzoyl peroxide — Cream, /lotion 5%, Topical. Proposed code `BENZOYLPEROX-CREA-LOTION5`. Clear presentation. Workbook adult_benzoyl_peroxide.

### Adult · Salicylic acid

- Salicylic acid — Solution, 10%, Topical. Proposed code `SALICYLICACI-SOLU-10`. Clear presentation. Workbook adult_salicylic_acid.
- Salicylic acid — Solution, 20%, Topical. Proposed code `SALICYLICACI-SOLU-20`. Clear presentation. Workbook adult_salicylic_acid.

### Adult · Urea

- Urea — Cream, /ointment 5%, Topical. Proposed code `UREA-CREA-OINTMENT5`. Clear presentation. Workbook adult_urea.
- Urea — Cream, 10%, Topical. Proposed code `UREA-CREA-10`. Clear presentation. Workbook adult_urea.

### Adult · Coal tar

- Coal tar — Solution, 5%, Topical. Proposed code `COALTAR-SOLU-5`. Clear presentation. Workbook adult_coal_tar.

### Adult · Dithranol

- Dithranol — Ointment, 0.1% to 2%, Topical. Proposed code `DITHRANOL-OINT-01TO2`. Clear presentation. Workbook adult_dithranol.

### Adult · Podophyllum resin

- Podophyllum resin — Solution, 10%, Topical. Proposed code `PODOPHYLLUMR-SOLU-10`. Clear presentation. Workbook adult_podophyllum_resin.
- Podophyllum resin — Solution, 25%, Topical. Proposed code `PODOPHYLLUMR-SOLU-25`. Clear presentation. Workbook adult_podophyllum_resin.

### Adult · Potassium permanganate

- Potassium permanganate — Solution, 10,000, Topical. Proposed code `POTASSIUMPER-SOLU-10000`. Clear presentation. Workbook adult_potassium_permanganate.

### Adult · Chlorhexidine

- Chlorhexidine — Solution, 5%, Topical. Proposed code `CHLORHEXIDIN-SOLU-5`. Clear presentation. Workbook adult_chlorhexidine.
- Chlorhexidine — Solution, gel 4% (specific use), Topical. Proposed code `CHLORHEXIDIN-SOLU-GEL4SPECIFICUSE`. Clear presentation. Workbook adult_chlorhexidine.

### Adult · Povidone iodine

- Povidone iodine — Solution, 10% (equivalent to 1% available iodine), Topical. Proposed code `POVIDONEIODI-SOLU-10EQUIVALENTTO1AVA`. Clear presentation. Workbook adult_povidone_iodine.

### Adult · Silver sulfadiazine

- Silver sulfadiazine — Cream, 1%, Topical. Proposed code `SILVERSULFAD-CREA-1`. Clear presentation. Workbook adult_silver_sulfadiazine.

### Adult · Neomycin + bacitracin + polymyxin

- Neomycin + bacitracin + polymyxin — Ointment, neomycin 3.5 mg + bacitracin 400 units + polymyxin 10,000 units per g, Topical. Proposed code `NEOMYCINBACI-OINT-NEOMYCIN35MGBACITR`. Clear presentation. Workbook adult_neomycin_bacitracin_polymyxin.
- Neomycin + bacitracin + polymyxin — Powder, neomycin 3.5 mg + bacitracin 400 units + polymyxin 10,000 units per g, Topical. Proposed code `NEOMYCINBACI-POWD-NEOMYCIN35MGBACITR`. Clear presentation. Workbook adult_neomycin_bacitracin_polymyxin.

### Adult · Calamine

- Calamine — Lotion, Lotion 8%, Topical. Proposed code `CALAMINE-LOTI-LOTION8`. Clear presentation. Workbook adult_calamine.
- Calamine — Lotion, 15%, Topical. Proposed code `CALAMINE-LOTI-15`. Clear presentation. Workbook adult_calamine.

### Adult · Fluorescein sodium

- Fluorescein sodium — Drops, Eye drops 1%, Oral. Proposed code `FLUORESCEINS-DROP-EYEDROPS1`. Clear presentation. Workbook adult_fluorescein_sodium.

### Adult · Tropicamide

- Tropicamide — Drops, Eye drops 0.5%, Oral. Proposed code `TROPICAMIDE-DROP-EYEDROPS05`. Clear presentation. Workbook adult_tropicamide.

### Adult · Gentamicin (ophthalmic)

- Gentamicin (ophthalmic) — Drops, Eye drops 0.3%, Oral. Proposed code `GENTAMICINOP-DROP-EYEDROPS03`. Clear presentation. Workbook adult_gentamicin_ophthalmic.

### Adult · Ofloxacin (ophthalmic)

- Ofloxacin (ophthalmic) — Drops, Eye drops 0.3%, Oral. Proposed code `OFLOXACINOPH-DROP-EYEDROPS03`. Clear presentation. Workbook adult_ofloxacin_ophthalmic.

### Adult · Natamycin

- Natamycin — Drops, Eye drops 5%, Oral. Proposed code `NATAMYCIN-DROP-EYEDROPS5`. Clear presentation. Workbook adult_natamycin.

### Adult · Tetracycline (ophthalmic)

- Tetracycline (ophthalmic) — Ointment, Eye ointment 1%, Topical. Proposed code `TETRACYCLINE-OINT-EYEOINTMENT1`. Clear presentation. Workbook adult_tetracycline_ophthalmic.

### Adult · Ciprofloxacin + dexamethasone (otic)

- Ciprofloxacin + dexamethasone (otic) — Drops, Ear drops 0.3% + 0.1%, Oral. Proposed code `CIPROFLOXACI-DROP-EARDROPS0301`. Clear presentation. Workbook adult_ciprofloxacin_dexamethasone_otic.

### Adult · Budesonide (nasal)

- Budesonide (nasal) — Nasal Spray, Nasal spray 100 mcg/dose. Proposed code `BUDESONIDENA-NASA-NASALSPRAY100MCGDO`. Clear presentation. Workbook adult_budesonide_nasal.

### Adult · Xylometazoline

- Xylometazoline — Nasal Spray, Nasal spray 0.05%. Proposed code `XYLOMETAZOLI-NASA-NASALSPRAY005`. Clear presentation. Workbook adult_xylometazoline.
- Xylometazoline — Nasal Spray, adult 0.1% products need separate review. Proposed code `XYLOMETAZOLI-NASA-ADULT01PRODUCTSNEE`. Clear presentation. Workbook adult_xylometazoline.

### Adult · Lidocaine + epinephrine (dental)

- Lidocaine + epinephrine (dental) — Unspecified, 2% lidocaine with epinephrine 1:80,000 dental cartridge. Proposed code `LIDOCAINEEPI-UNSP-2LIDOCAINEWITHEPIN`. Clear presentation. Workbook adult_lidocaine_epinephrine_dental.

### Adult · Mupirocin

- Mupirocin — Ointment, 2%, Topical. Proposed code `MUPIROCIN-OINT-2`. Pending pharmacist approval, not for prescribing. Workbook adult_mupirocin.

### Adult · Ketoconazole

- Ketoconazole — Cream, 2%, Topical. Proposed code `KETOCONAZOLE-CREA-2`. Pending pharmacist approval, not for prescribing. Workbook adult_ketoconazole.
- Ketoconazole — Cream, shampoo 2%, Topical. Proposed code `KETOCONAZOLE-CREA-SHAMPOO2`. Pending pharmacist approval, not for prescribing. Workbook adult_ketoconazole.
- Ketoconazole — Tablet, 200 mg where registered/approved, Oral. Proposed code `KETOCONAZOLE-TABL-200MGWHEREREGISTER`. Pending pharmacist approval, not for prescribing. Workbook adult_ketoconazole.

### Adult · Methotrexate

- Methotrexate — Tablet, 2.5 mg, Oral. Proposed code `METHOTREXATE-TABL-25MG`. Pending pharmacist approval, not for prescribing. Workbook adult_methotrexate.
- Methotrexate — Injection, 25 mg/mL (product-specific), Subcutaneous or Intramuscular. Proposed code `METHOTREXATE-INJE-25MGMLPRODUCTSPECI`. Pending pharmacist approval, not for prescribing. Workbook adult_methotrexate.

### Adult · Cyclophosphamide

- Cyclophosphamide — Injection, 500 mg, Intravenous. Proposed code `CYCLOPHOSPHA-INJE-500MG`. Pending pharmacist approval, not for prescribing. Workbook adult_cyclophosphamide.
- Cyclophosphamide — Injection, 1 g (product-specific), Intravenous. Proposed code `CYCLOPHOSPHA-INJE-1GPRODUCTSPECIFIC`. Pending pharmacist approval, not for prescribing. Workbook adult_cyclophosphamide.

### Adult · Cisplatin

- Cisplatin — Injection, concentrate 1 mg/mL or product-specific, Intravenous. Proposed code `CISPLATIN-INJE-CONCENTRATE1MGMLOR`. Pending pharmacist approval, not for prescribing. Workbook adult_cisplatin.

### Adult · Carboplatin

- Carboplatin — Injection, 10 mg/mL (product-specific), Intravenous. Proposed code `CARBOPLATIN-INJE-10MGMLPRODUCTSPECI`. Pending pharmacist approval, not for prescribing. Workbook adult_carboplatin.

### Adult · Doxorubicin

- Doxorubicin — Injection, 2 mg/mL (product-specific), Intravenous. Proposed code `DOXORUBICIN-INJE-2MGMLPRODUCTSPECIF`. Pending pharmacist approval, not for prescribing. Workbook adult_doxorubicin.

### Adult · Paclitaxel

- Paclitaxel — Injection, concentrate 6 mg/mL (product-specific), Intravenous. Proposed code `PACLITAXEL-INJE-CONCENTRATE6MGMLPR`. Pending pharmacist approval, not for prescribing. Workbook adult_paclitaxel.

### Adult · Docetaxel

- Docetaxel — Injection, concentrate 20 mg/mL or product-specific, Intravenous. Proposed code `DOCETAXEL-INJE-CONCENTRATE20MGMLO`. Pending pharmacist approval, not for prescribing. Workbook adult_docetaxel.

### Adult · Vincristine

- Vincristine — Injection, 1 mg/mL (product-specific), Intravenous. Proposed code `VINCRISTINE-INJE-1MGMLPRODUCTSPECIF`. Pending pharmacist approval, not for prescribing. Workbook adult_vincristine.

### Adult · 5-Fluorouracil

- 5-Fluorouracil — Injection, 50 mg/mL (product-specific), Intravenous. Proposed code `FLUOROURACIL-INJE-50MGMLPRODUCTSPECI`. Pending pharmacist approval, not for prescribing. Workbook adult_5_fluorouracil.

### Adult · Imatinib

- Imatinib — Tablet, 100 mg, Oral. Proposed code `IMATINIB-TABL-100MG`. Pending pharmacist approval, not for prescribing. Workbook adult_imatinib.
- Imatinib — Tablet, 400 mg, Oral. Proposed code `IMATINIB-TABL-400MG`. Pending pharmacist approval, not for prescribing. Workbook adult_imatinib.

### Adult · Tamoxifen

- Tamoxifen — Tablet, 10 mg, Oral. Proposed code `TAMOXIFEN-TABL-10MG`. Pending pharmacist approval, not for prescribing. Workbook adult_tamoxifen.
- Tamoxifen — Tablet, 20 mg, Oral. Proposed code `TAMOXIFEN-TABL-20MG`. Pending pharmacist approval, not for prescribing. Workbook adult_tamoxifen.

### Adult · Letrozole

- Letrozole — Tablet, 2.5 mg, Oral. Proposed code `LETROZOLE-TABL-25MG`. Pending pharmacist approval, not for prescribing. Workbook adult_letrozole.

### Adult · Anastrozole

- Anastrozole — Tablet, 1 mg, Oral. Proposed code `ANASTROZOLE-TABL-1MG`. Pending pharmacist approval, not for prescribing. Workbook adult_anastrozole.

### Adult · Bevacizumab

- Bevacizumab — Injection, 25 mg/mL, Intravenous. Proposed code `BEVACIZUMAB-INJE-25MGML`. Pending pharmacist approval, not for prescribing. Workbook adult_bevacizumab.

### Adult · Rituximab

- Rituximab — Injection, 10 mg/mL (100 mg/10 mL, Intravenous. Proposed code `RITUXIMAB-INJE-10MGML100MG10ML`. Pending pharmacist approval, not for prescribing. Workbook adult_rituximab.
- Rituximab — Injection, 500 mg/50 mL), Intravenous. Proposed code `RITUXIMAB-INJE-500MG50ML`. Pending pharmacist approval, not for prescribing. Workbook adult_rituximab.

### Adult · Adalimumab

- Adalimumab — Injection, 40 mg/0.8 mL, Subcutaneous. Proposed code `ADALIMUMAB-INJE-40MG08ML`. Pending pharmacist approval, not for prescribing. Workbook adult_adalimumab.
- Adalimumab — Injection, 40 mg/0.4 mL, Subcutaneous. Proposed code `ADALIMUMAB-INJE-40MG04ML`. Pending pharmacist approval, not for prescribing. Workbook adult_adalimumab.

### Adult · Etanercept

- Etanercept — Injection, 25 mg/0.5 mL, Subcutaneous. Proposed code `ETANERCEPT-INJE-25MG05ML`. Pending pharmacist approval, not for prescribing. Workbook adult_etanercept.
- Etanercept — Injection, 50 mg/mL, Subcutaneous. Proposed code `ETANERCEPT-INJE-50MGML`. Pending pharmacist approval, not for prescribing. Workbook adult_etanercept.

### Adult · Tocilizumab

- Tocilizumab — Injection, 20 mg/mL, Intravenous or Subcutaneous. Proposed code `TOCILIZUMAB-INJE-20MGML`. Pending pharmacist approval, not for prescribing. Workbook adult_tocilizumab.
- Tocilizumab — Injection, 162 mg/0.9 mL, Intravenous or Subcutaneous. Proposed code `TOCILIZUMAB-INJE-162MG09ML`. Pending pharmacist approval, not for prescribing. Workbook adult_tocilizumab.

### Adult · Ciclosporin

- Ciclosporin — Capsule, 25 mg, Oral. Proposed code `CICLOSPORIN-CAPS-25MG`. Pending pharmacist approval, not for prescribing. Workbook adult_ciclosporin.
- Ciclosporin — Capsule, 50 mg, Oral. Proposed code `CICLOSPORIN-CAPS-50MG`. Pending pharmacist approval, not for prescribing. Workbook adult_ciclosporin.
- Ciclosporin — Capsule, 100 mg, Oral. Proposed code `CICLOSPORIN-CAPS-100MG`. Pending pharmacist approval, not for prescribing. Workbook adult_ciclosporin.
- Ciclosporin — Oral Liquid, 100 mg/mL, Oral. Proposed code `CICLOSPORIN-ORAL-100MGML`. Pending pharmacist approval, not for prescribing. Workbook adult_ciclosporin.
- Ciclosporin — Injection, 50 mg/mL, Intravenous. Proposed code `CICLOSPORIN-INJE-50MGML`. Pending pharmacist approval, not for prescribing. Workbook adult_ciclosporin.

### Adult · Tacrolimus

- Tacrolimus — Capsule, 0.5 mg, Oral. Proposed code `TACROLIMUS-CAPS-05MG`. Pending pharmacist approval, not for prescribing. Workbook adult_tacrolimus.
- Tacrolimus — Capsule, 1 mg, Oral. Proposed code `TACROLIMUS-CAPS-1MG`. Pending pharmacist approval, not for prescribing. Workbook adult_tacrolimus.
- Tacrolimus — Capsule, 5 mg, Oral. Proposed code `TACROLIMUS-CAPS-5MG`. Pending pharmacist approval, not for prescribing. Workbook adult_tacrolimus.

### Adult · Azathioprine

- Azathioprine — Tablet, 50 mg, Oral. Proposed code `AZATHIOPRINE-TABL-50MG`. Pending pharmacist approval, not for prescribing. Workbook adult_azathioprine.
- Azathioprine — Injection, 50 mg vial (where stocked), Intravenous. Proposed code `AZATHIOPRINE-INJE-50MGVIALWHERESTOCK`. Pending pharmacist approval, not for prescribing. Workbook adult_azathioprine.

### Adult · Mycophenolate mofetil

- Mycophenolate mofetil — Capsule, 250 mg, Oral. Proposed code `MYCOPHENOLAT-CAPS-250MG`. Pending pharmacist approval, not for prescribing. Workbook adult_mycophenolate_mofetil.
- Mycophenolate mofetil — Tablet, 500 mg, Oral. Proposed code `MYCOPHENOLAT-TABL-500MG`. Pending pharmacist approval, not for prescribing. Workbook adult_mycophenolate_mofetil.
- Mycophenolate mofetil — Tablet, suspension 200 mg/mL, Oral. Proposed code `MYCOPHENOLAT-TABL-SUSPENSION200MGML`. Pending pharmacist approval, not for prescribing. Workbook adult_mycophenolate_mofetil.

### Paediatric · Caffeine citrate

- Caffeine citrate — Injection, 20 mg/mL (equivalent to 10 mg caffeine base/mL), Intravenous. Proposed code `CAFFEINECITR-INJE-20MGMLEQUIVALENTTO`. Pending pharmacist approval, not for prescribing. Workbook paediatric_caffeine_citrate.
- Caffeine citrate — Oral Liquid, 20 mg/mL (10 mg base/mL), Oral. Proposed code `CAFFEINECITR-ORAL-20MGML10MGBASEML`. Pending pharmacist approval, not for prescribing. Workbook paediatric_caffeine_citrate.

### Paediatric · Chlorhexidine digluconate

- Chlorhexidine digluconate — Gel, Gel 7.1% delivering 4% chlorhexidine, Topical. Proposed code `CHLORHEXIDIN-GEL-GEL71DELIVERING4CH`. Pending pharmacist approval, not for prescribing. Workbook paediatric_chlorhexidine_digluconate.

### Paediatric · Ibuprofen

- Ibuprofen — Injection, 5 mg/mL (specialist neonatal presentation), Intravenous. Proposed code `IBUPROFEN-INJE-5MGMLSPECIALISTNEO`. Pending pharmacist approval, not for prescribing. Workbook paediatric_ibuprofen.
- Ibuprofen — Capsule, neonatal IV presentation 5 mg/mL is separate, Oral. Proposed code `IBUPROFEN-CAPS-NEONATALIVPRESENTA`. Pending pharmacist approval, not for prescribing. Workbook paediatric_ibuprofen.
- Ibuprofen — Tablet, neonatal IV presentation 5 mg/mL is separate, Oral. Proposed code `IBUPROFEN-TABL-NEONATALIVPRESENTA`. Pending pharmacist approval, not for prescribing. Workbook paediatric_ibuprofen.

### Paediatric · Acetylsalicylic acid (aspirin)

- Acetylsalicylic acid (aspirin) — Tablet, 75 mg, Oral. Proposed code `ACETYLSALICY-TABL-75MG`. Pending pharmacist approval, not for prescribing. Workbook paediatric_acetylsalicylic_acid_aspirin.
- Acetylsalicylic acid (aspirin) — Tablet, 150 mg, Oral. Proposed code `ACETYLSALICY-TABL-150MG`. Pending pharmacist approval, not for prescribing. Workbook paediatric_acetylsalicylic_acid_aspirin.

### Paediatric · Dexamethasone

- Dexamethasone — Oral Liquid, 0.5 mg/5 mL (where stocked), Oral. Proposed code `DEXAMETHASON-ORAL-05MG5MLWHERESTOCKE`. Pending pharmacist approval, not for prescribing. Workbook paediatric_dexamethasone.

### Paediatric · Hydrocortisone

- Hydrocortisone — Injection, 100 mg sodium succinate vial, Intravenous or intramuscular. Proposed code `HYDROCORTISO-INJE-100MGSODIUMSUCCINA-PAED`. Pending pharmacist approval, not for prescribing. Workbook paediatric_hydrocortisone.

### Paediatric · Promethazine

- Promethazine — Oral Liquid, 5 mg/5 mL, Oral. Proposed code `PROMETHAZINE-ORAL-5MG5ML-PAED`. Pending pharmacist approval, not for prescribing. Workbook paediatric_promethazine.
- Promethazine — Tablet, 10 mg, Oral. Proposed code `PROMETHAZINE-TABL-10MG-PAED`. Pending pharmacist approval, not for prescribing. Workbook paediatric_promethazine.
- Promethazine — Injection, 25 mg/mL, Intramuscular. Proposed code `PROMETHAZINE-INJE-25MGML-PAED`. Pending pharmacist approval, not for prescribing. Workbook paediatric_promethazine.

### Paediatric · Salbutamol

- Salbutamol — Inhaler, 100 mcg/actuation, Inhaled. Proposed code `SALBUTAMOL-INHA-100MCGACTUATION-PAED`. Clear presentation. Workbook paediatric_salbutamol.

### Paediatric · Beclomethasone

- Beclomethasone — Inhaler, 100 mcg/dose, Inhaled. Proposed code `BECLOMETHASO-INHA-100MCGDOSE-PAED`. Clear presentation. Workbook paediatric_beclomethasone.
- Beclomethasone — Inhaler, 200 mcg/dose, Inhaled. Proposed code `BECLOMETHASO-INHA-200MCGDOSE-PAED`. Clear presentation. Workbook paediatric_beclomethasone.

### Paediatric · Ipratropium bromide

- Ipratropium bromide — Inhaler, 20 mcg/actuation, Inhaled. Proposed code `IPRATROPIUMB-INHA-20MCGACTUATION-PAED`. Pending pharmacist approval, not for prescribing. Workbook paediatric_ipratropium_bromide.

### Paediatric · Benzathine benzylpenicillin

- Benzathine benzylpenicillin — Injection, 1.2 million IU, Intramuscular. Proposed code `BENZATHINEBE-INJE-12MILLIONIU-PAED`. Clear presentation. Workbook paediatric_benzathine_benzylpenicillin.
- Benzathine benzylpenicillin — Injection, 2.4 million IU, Intramuscular. Proposed code `BENZATHINEBE-INJE-24MILLIONIU-PAED`. Clear presentation. Workbook paediatric_benzathine_benzylpenicillin.

### Paediatric · Clindamycin

- Clindamycin — Oral Liquid, 75 mg/5 mL, Oral. Proposed code `CLINDAMYCIN-ORAL-75MG5ML-PAED`. Clear presentation. Workbook paediatric_clindamycin.

### Paediatric · Chloramphenicol

- Chloramphenicol — Capsule, 250 mg, Oral. Proposed code `CHLORAMPHENI-CAPS-250MG-PAED`. Pending pharmacist approval, not for prescribing. Workbook paediatric_chloramphenicol.
- Chloramphenicol — Oral Liquid, 150 mg/5 mL, Oral. Proposed code `CHLORAMPHENI-ORAL-150MG5ML-PAED`. Pending pharmacist approval, not for prescribing. Workbook paediatric_chloramphenicol.
- Chloramphenicol — Injection, 1 g vial, Intravenous. Proposed code `CHLORAMPHENI-INJE-1GVIAL-PAED`. Pending pharmacist approval, not for prescribing. Workbook paediatric_chloramphenicol.

### Paediatric · Metronidazole

- Metronidazole — Oral Liquid, 200 mg/5 mL common, Oral. Proposed code `METRONIDAZOL-ORAL-200MG5MLCOMMON`. Clear presentation. Workbook paediatric_metronidazole.
- Metronidazole — Infusion, 5 mg/mL product-specific, Intravenous. Proposed code `METRONIDAZOL-INFU-5MGMLPRODUCTSPECIF`. Clear presentation. Workbook paediatric_metronidazole.

### Paediatric · Co-trimoxazole

- Co-trimoxazole — Oral Liquid, 200 mg sulfamethoxazole + 40 mg trimethoprim per 5 mL, Oral. Proposed code `COTRIMOXAZOL-ORAL-200MGSULFAMETHOXAZ`. Clear presentation. Workbook paediatric_co_trimoxazole.
- Co-trimoxazole — Tablet, s 100/20 mg, Oral. Proposed code `COTRIMOXAZOL-TABL-S10020MG`. Clear presentation. Workbook paediatric_co_trimoxazole.
- Co-trimoxazole — Tablet, 400/80 mg, Oral. Proposed code `COTRIMOXAZOL-TABL-40080MG`. Clear presentation. Workbook paediatric_co_trimoxazole.
- Co-trimoxazole — Tablet, 800/160 mg, Oral. Proposed code `COTRIMOXAZOL-TABL-800160MG`. Clear presentation. Workbook paediatric_co_trimoxazole.

### Paediatric · Erythromycin

- Erythromycin — Oral Liquid, 125 mg/5 mL, Oral. Proposed code `ERYTHROMYCIN-ORAL-125MG5ML-PAED`. Clear presentation. Workbook paediatric_erythromycin.
- Erythromycin — Tablet, /capsule 250 mg, Oral. Proposed code `ERYTHROMYCIN-TABL-CAPSULE250MG`. Clear presentation. Workbook paediatric_erythromycin.
- Erythromycin — Tablet, 500 mg, Oral. Proposed code `ERYTHROMYCIN-TABL-500MG-PAED`. Clear presentation. Workbook paediatric_erythromycin.
- Erythromycin — Tablet, eye ointment 0.5%, Oral. Proposed code `ERYTHROMYCIN-TABL-EYEOINTMENT05`. Clear presentation. Workbook paediatric_erythromycin.

### Paediatric · Rifampicin

- Rifampicin — Capsule, 150 mg, Oral. Proposed code `RIFAMPICIN-CAPS-150MG-PAED`. Clear presentation. Workbook paediatric_rifampicin.
- Rifampicin — Capsule, 300 mg, Oral. Proposed code `RIFAMPICIN-CAPS-300MG-PAED`. Clear presentation. Workbook paediatric_rifampicin.
- Rifampicin — Tablet, 150 mg, Oral. Proposed code `RIFAMPICIN-TABL-150MG-PAED`. Clear presentation. Workbook paediatric_rifampicin.
- Rifampicin — Tablet, 300 mg, Oral. Proposed code `RIFAMPICIN-TABL-300MG-PAED`. Clear presentation. Workbook paediatric_rifampicin.

### Paediatric · Isoniazid

- Isoniazid — Tablet, 100 mg, Oral. Proposed code `ISONIAZID-TABL-100MG-PAED`. Clear presentation. Workbook paediatric_isoniazid.

### Paediatric · Albendazole

- Albendazole — Tablet, 200 mg, Oral. Proposed code `ALBENDAZOLE-TABL-200MG-PAED`. Clear presentation. Workbook paediatric_albendazole.
- Albendazole — Tablet, 400 mg, Oral. Proposed code `ALBENDAZOLE-TABL-400MG-PAED`. Clear presentation. Workbook paediatric_albendazole.
- Albendazole — Oral Liquid, 100 mg/5 mL, Oral. Proposed code `ALBENDAZOLE-ORAL-100MG5ML`. Clear presentation. Workbook paediatric_albendazole.

### Paediatric · Mebendazole

- Mebendazole — Tablet, 100 mg, Oral. Proposed code `MEBENDAZOLE-TABL-100MG-PAED`. Clear presentation. Workbook paediatric_mebendazole.
- Mebendazole — Tablet, 500 mg, Oral. Proposed code `MEBENDAZOLE-TABL-500MG-PAED`. Clear presentation. Workbook paediatric_mebendazole.

### Paediatric · Artemether + lumefantrine

- Artemether + lumefantrine — Tablet, /dispersible 20 mg + 120 mg, Oral. Proposed code `ARTEMETHERLU-TABL-DISPERSIBLE20MG120`. Clear presentation. Workbook paediatric_artemether_lumefantrine.
- Artemether + lumefantrine — Tablet, exclude below 5 kg where NEMLc specifies, Oral. Proposed code `ARTEMETHERLU-TABL-EXCLUDEBELOW5KGWHE`. Clear presentation. Workbook paediatric_artemether_lumefantrine.

### Paediatric · Artesunate

- Artesunate — Injection, 60 mg/mL vial with 5% sodium bicarbonate solvent, Intravenous or intramuscular. Proposed code `ARTESUNATE-INJE-60MGMLVIALWITH5SOD`. Pending pharmacist approval, not for prescribing. Workbook paediatric_artesunate.
- Artesunate — Injection, rectal suppository 50 mg, Intravenous or intramuscular. Proposed code `ARTESUNATE-INJE-RECTALSUPPOSITORY5-PAED`. Pending pharmacist approval, not for prescribing. Workbook paediatric_artesunate.
- Artesunate — Injection, 100 mg, Intravenous or intramuscular. Proposed code `ARTESUNATE-INJE-100MG-PAED`. Pending pharmacist approval, not for prescribing. Workbook paediatric_artesunate.
- Artesunate — Injection, 200 mg, Intravenous or intramuscular. Proposed code `ARTESUNATE-INJE-200MG-PAED`. Pending pharmacist approval, not for prescribing. Workbook paediatric_artesunate.
- Artesunate — Tablet, 50 mg, Oral. Proposed code `ARTESUNATE-TABL-50MG-PAED`. Clear presentation. Workbook paediatric_artesunate.

### Paediatric · Mefloquine

- Mefloquine — Tablet, 250 mg (verify local product), Oral. Proposed code `MEFLOQUINE-TABL-250MGVERIFYLOCALPR`. Pending pharmacist approval, not for prescribing. Workbook paediatric_mefloquine.

### Paediatric · Sulfadoxine + pyrimethamine

- Sulfadoxine + pyrimethamine — Tablet, 500 mg + 25 mg, Oral. Proposed code `SULFADOXINEP-TABL-500MG25MG-PAED`. Pending pharmacist approval, not for prescribing. Workbook paediatric_sulfadoxine_pyrimethamine.

### Paediatric · Praziquantel

- Praziquantel — Tablet, 600 mg, Oral. Proposed code `PRAZIQUANTEL-TABL-600MG-PAED`. Pending pharmacist approval, not for prescribing. Workbook paediatric_praziquantel.

### Paediatric · Ivermectin

- Ivermectin — Tablet, 3 mg, Oral. Proposed code `IVERMECTIN-TABL-3MG-PAED`. Pending pharmacist approval, not for prescribing. Workbook paediatric_ivermectin.

### Paediatric · Oral rehydration salts (low osmolarity)

- Oral rehydration salts (low osmolarity) — Oral Liquid, Sachets for 200 mL, Oral. Proposed code `ORALREHYDRAT-ORAL-SACHETSFOR200ML`. Clear presentation. Workbook paediatric_oral_rehydration_salts_low_osmolarity.
- Oral rehydration salts (low osmolarity) — Oral Liquid, 500 mL or 1 L, Oral. Proposed code `ORALREHYDRAT-ORAL-500MLOR1L-PAED`. Clear presentation. Workbook paediatric_oral_rehydration_salts_low_osmolarity.

### Paediatric · Zinc sulfate

- Zinc sulfate — Tablet, 20 mg elemental zinc dispersible tablet, Oral. Proposed code `ZINCSULFATE-TABL-20MGELEMENTALZINCD-PAED`. Clear presentation. Workbook paediatric_zinc_sulfate.
- Zinc sulfate — Oral Liquid, 20 mg elemental zinc dispersible tablet, Oral. Proposed code `ZINCSULFATE-ORAL-20MGELEMENTALZINCD-PAED`. Clear presentation. Workbook paediatric_zinc_sulfate.

### Paediatric · Lactulose

- Lactulose — Oral Liquid, 3.35 g/5 mL (68% solution), Oral. Proposed code `LACTULOSE-ORAL-335G5ML68SOLUTION`. Clear presentation. Workbook paediatric_lactulose.

### Paediatric · Senna

- Senna — Tablet, 7.5 mg, Oral. Proposed code `SENNA-TABL-75MG`. Clear presentation. Workbook paediatric_senna.
- Senna — Oral Liquid, 7.5 mg/5 mL, Oral. Proposed code `SENNA-ORAL-75MG5ML-PAED`. Clear presentation. Workbook paediatric_senna.

### Paediatric · Glucose + sodium chloride

- Glucose + sodium chloride — Infusion, 5% glucose/0.9% saline, Intravenous. Proposed code `GLUCOSESODIU-INFU-5GLUCOSE09SALINE`. Clear presentation. Workbook paediatric_glucose_sodium_chloride.
- Glucose + sodium chloride — Infusion, 4.3% glucose/0.18% saline, Intravenous. Proposed code `GLUCOSESODIU-INFU-43GLUCOSE018SALINE`. Clear presentation. Workbook paediatric_glucose_sodium_chloride.

### Paediatric · Ringer's lactate

- Ringer's lactate — Infusion, Electrolyte composition per litre: Na 130, Intravenous. Proposed code `RINGERSLACTA-INFU-ELECTROLYTECOMPOSI-PAED`. Clear presentation. Workbook paediatric_ringer_s_lactate.
- Ringer's lactate — Infusion, Cl 112, Intravenous. Proposed code `RINGERSLACTA-INFU-CL112`. Clear presentation. Workbook paediatric_ringer_s_lactate.
- Ringer's lactate — Infusion, K 5.4, Intravenous. Proposed code `RINGERSLACTA-INFU-K54`. Clear presentation. Workbook paediatric_ringer_s_lactate.
- Ringer's lactate — Infusion, lactate 27, Intravenous. Proposed code `RINGERSLACTA-INFU-LACTATE27`. Clear presentation. Workbook paediatric_ringer_s_lactate.
- Ringer's lactate — Infusion, Ca 1.8 mmol, Intravenous. Proposed code `RINGERSLACTA-INFU-CA18MMOL`. Clear presentation. Workbook paediatric_ringer_s_lactate.

### Paediatric · Magnesium sulfate

- Magnesium sulfate — Injection, 20% in 5 or 10 mL, Intravenous or intramuscular. Proposed code `MAGNESIUMSUL-INJE-20IN5OR10ML`. Pending pharmacist approval, not for prescribing. Workbook paediatric_magnesium_sulfate.

### Paediatric · Calcium gluconate

- Calcium gluconate — Injection, 100 mg/mL, Intravenous. Proposed code `CALCIUMGLUCO-INJE-100MGML`. Clear presentation. Workbook paediatric_calcium_gluconate.

### Paediatric · Furosemide

- Furosemide — Tablet, 10 mg, Oral. Proposed code `FUROSEMIDE-TABL-10MG`. Pending pharmacist approval, not for prescribing. Workbook paediatric_furosemide.
- Furosemide — Injection, 10 mg/mL in 2 mL ampoule, Intravenous. Proposed code `FUROSEMIDE-INJE-10MGMLIN2MLAMPOULE-PAED`. Pending pharmacist approval, not for prescribing. Workbook paediatric_furosemide.

### Paediatric · Mannitol

- Mannitol — Infusion, 10%, Intravenous. Proposed code `MANNITOL-INFU-10-PAED`. Pending pharmacist approval, not for prescribing. Workbook paediatric_mannitol.
- Mannitol — Infusion, 20%, Intravenous. Proposed code `MANNITOL-INFU-20-PAED`. Pending pharmacist approval, not for prescribing. Workbook paediatric_mannitol.

### Paediatric · Insulin injection (soluble)

- Insulin injection (soluble) — Injection, 100 units/mL in 10 mL vial, Subcutaneous or Intravenous. Proposed code `INSULININJEC-INJE-100UNITSMLIN10MLVI`. Pending pharmacist approval, not for prescribing. Workbook paediatric_insulin_injection_soluble.

### Paediatric · Intermediate-acting insulin (NPH/isophane)

- Intermediate-acting insulin (NPH/isophane) — Injection, 100 units/mL in 10 mL vial, Subcutaneous. Proposed code `INTERMEDIATE-INJE-100UNITSMLIN10MLVI`. Pending pharmacist approval, not for prescribing. Workbook paediatric_intermediate_acting_insulin_nph_isophane.

### Paediatric · Levothyroxine

- Levothyroxine — Tablet, 25 mcg, Oral. Proposed code `LEVOTHYROXIN-TABL-25MCG`. Clear presentation. Workbook paediatric_levothyroxine.
- Levothyroxine — Tablet, 50 mcg, Oral. Proposed code `LEVOTHYROXIN-TABL-50MCG-PAED`. Clear presentation. Workbook paediatric_levothyroxine.
- Levothyroxine — Tablet, 100 mcg, Oral. Proposed code `LEVOTHYROXIN-TABL-100MCG-PAED`. Clear presentation. Workbook paediatric_levothyroxine.

### Paediatric · Carbimazole

- Carbimazole — Tablet, 5 mg, Oral. Proposed code `CARBIMAZOLE-TABL-5MG-PAED`. Pending pharmacist approval, not for prescribing. Workbook paediatric_carbimazole.

### Paediatric · Propranolol

- Propranolol — Tablet, 20 mg, Oral. Proposed code `PROPRANOLOL-TABL-20MG-PAED`. Pending pharmacist approval, not for prescribing. Workbook paediatric_propranolol.
- Propranolol — Tablet, 40 mg, Oral. Proposed code `PROPRANOLOL-TABL-40MG-PAED`. Pending pharmacist approval, not for prescribing. Workbook paediatric_propranolol.

### Paediatric · Ferrous salts (elemental iron)

- Ferrous salts (elemental iron) — Oral Liquid, equivalent to 25 mg elemental iron/mL, Oral. Proposed code `FERROUSSALTS-ORAL-EQUIVALENTTO25MGEL`. Clear presentation. Workbook paediatric_ferrous_salts_elemental_iron.
- Ferrous salts (elemental iron) — Tablet, equivalent to 60 mg elemental iron, Oral. Proposed code `FERROUSSALTS-TABL-EQUIVALENTTO60MGEL-PAED`. Clear presentation. Workbook paediatric_ferrous_salts_elemental_iron.

### Paediatric · Folic acid

- Folic acid — Tablet, 400 mcg, Oral. Proposed code `FOLICACID-TABL-400MCG-PAED`. Clear presentation. Workbook paediatric_folic_acid.
- Folic acid — Tablet, 800 mcg, Oral. Proposed code `FOLICACID-TABL-800MCG`. Clear presentation. Workbook paediatric_folic_acid.
- Folic acid — Tablet, 1 mg, Oral. Proposed code `FOLICACID-TABL-1MG-PAED`. Clear presentation. Workbook paediatric_folic_acid.
- Folic acid — Injection, 5 mg/mL, Intravenous or intramuscular. Proposed code `FOLICACID-INJE-5MGML-PAED`. Pending pharmacist approval, not for prescribing. Workbook paediatric_folic_acid.

### Paediatric · Hydroxocobalamin

- Hydroxocobalamin — Injection, 1 mg in 1 mL ampoule, Intramuscular. Proposed code `HYDROXOCOBAL-INJE-1MGIN1MLAMPOULE-PAED`. Clear presentation. Workbook paediatric_hydroxocobalamin.

### Paediatric · Hydroxyurea

- Hydroxyurea — Capsule, 200 mg, Oral. Proposed code `HYDROXYUREA-CAPS-200MG`. Pending pharmacist approval, not for prescribing. Workbook paediatric_hydroxyurea.
- Hydroxyurea — Capsule, 300 mg, Oral. Proposed code `HYDROXYUREA-CAPS-300MG`. Pending pharmacist approval, not for prescribing. Workbook paediatric_hydroxyurea.
- Hydroxyurea — Tablet, 100 mg, Oral. Proposed code `HYDROXYUREA-TABL-100MG`. Pending pharmacist approval, not for prescribing. Workbook paediatric_hydroxyurea.
- Hydroxyurea — Tablet, 1,000 mg, Oral. Proposed code `HYDROXYUREA-TABL-1000MG`. Pending pharmacist approval, not for prescribing. Workbook paediatric_hydroxyurea.

### Paediatric · Chlorpromazine

- Chlorpromazine — Injection, 25 mg/mL in 2 mL ampoule, Intravenous or intramuscular. Proposed code `CHLORPROMAZI-INJE-25MGMLIN2MLAMPOULE`. Pending pharmacist approval, not for prescribing. Workbook paediatric_chlorpromazine.

### Paediatric · Sodium valproate

- Sodium valproate — Oral Liquid, Syrup 200 mg/5 mL, Oral. Proposed code `SODIUMVALPRO-ORAL-SYRUP200MG5ML`. Pending pharmacist approval, not for prescribing. Workbook paediatric_sodium_valproate.
- Sodium valproate — Tablet, Syrup 200 mg/5 mL, Oral. Proposed code `SODIUMVALPRO-TABL-SYRUP200MG5ML`. Pending pharmacist approval, not for prescribing. Workbook paediatric_sodium_valproate.
- Sodium valproate — Capsule, Syrup 200 mg/5 mL, Oral. Proposed code `SODIUMVALPRO-CAPS-SYRUP200MG5ML`. Pending pharmacist approval, not for prescribing. Workbook paediatric_sodium_valproate.

### Paediatric · Phenytoin

- Phenytoin — Capsule, 100 mg, Oral. Proposed code `PHENYTOIN-CAPS-100MG-PAED`. Pending pharmacist approval, not for prescribing. Workbook paediatric_phenytoin.
- Phenytoin — Injection, 50 mg/mL, Intravenous. Proposed code `PHENYTOIN-INJE-50MGML-PAED`. Pending pharmacist approval, not for prescribing. Workbook paediatric_phenytoin.

### Paediatric · Risperidone

- Risperidone — Tablet, 1 mg, Oral. Proposed code `RISPERIDONE-TABL-1MG-PAED`. Pending pharmacist approval, not for prescribing. Workbook paediatric_risperidone.

### Paediatric · Fluoxetine

- Fluoxetine — Tablet, /capsule 20 mg, Oral. Proposed code `FLUOXETINE-TABL-CAPSULE20MG`. Pending pharmacist approval, not for prescribing. Workbook paediatric_fluoxetine.

### Paediatric · Aciclovir

- Aciclovir — Oral Liquid, 200 mg/5 mL, Oral. Proposed code `ACICLOVIR-ORAL-200MG5ML`. Clear presentation. Workbook paediatric_aciclovir.
- Aciclovir — Tablet, 200 mg, Oral. Proposed code `ACICLOVIR-TABL-200MG-PAED`. Clear presentation. Workbook paediatric_aciclovir.
- Aciclovir — Tablet, 400 mg, Oral. Proposed code `ACICLOVIR-TABL-400MG-PAED`. Clear presentation. Workbook paediatric_aciclovir.
- Aciclovir — Tablet, IV product 250 mg vial, Oral. Proposed code `ACICLOVIR-TABL-IVPRODUCT250MGVIAL`. Pending pharmacist approval, not for prescribing. Workbook paediatric_aciclovir.

### Paediatric · Clotrimazole

- Clotrimazole — Cream, Topical cream 1%, Topical. Proposed code `CLOTRIMAZOLE-CREA-TOPICALCREAM1`. Pending pharmacist approval, not for prescribing. Workbook paediatric_clotrimazole.

### Paediatric · Nystatin

- Nystatin — Oral Liquid, 100,000 units/mL, Oral. Proposed code `NYSTATIN-ORAL-100000UNITSML-PAED`. Clear presentation. Workbook paediatric_nystatin.
- Nystatin — Cream, /ointment 100,000 units, Topical. Proposed code `NYSTATIN-CREA-OINTMENT100000UNIT`. Clear presentation. Workbook paediatric_nystatin.

### Paediatric · Permethrin

- Permethrin — Cream, 5%, Topical. Proposed code `PERMETHRIN-CREA-5-PAED`. Clear presentation. Workbook paediatric_permethrin.
- Permethrin — Cream, lotion 1%, Topical. Proposed code `PERMETHRIN-CREA-LOTION1-PAED`. Clear presentation. Workbook paediatric_permethrin.

### Paediatric · Benzyl benzoate

- Benzyl benzoate — Lotion, Lotion 25%, Topical. Proposed code `BENZYLBENZOA-LOTI-LOTION25-PAED`. Pending pharmacist approval, not for prescribing. Workbook paediatric_benzyl_benzoate.

### Paediatric · Chlorhexidine

- Chlorhexidine — Gel, Gel 4% (from 7.1% digluconate), Topical. Proposed code `CHLORHEXIDIN-GEL-GEL4FROM71DIGLUCON`. Pending pharmacist approval, not for prescribing. Workbook paediatric_chlorhexidine.
- Chlorhexidine — Solution, 5%, Topical. Proposed code `CHLORHEXIDIN-SOLU-5-PAED`. Clear presentation. Workbook paediatric_chlorhexidine.

### Paediatric · Anti-tetanus serum

- Anti-tetanus serum — Injection, 1,500 IU, Intramuscular. Proposed code `ANTITETANUSS-INJE-1500IU-PAED`. Pending pharmacist approval, not for prescribing. Workbook paediatric_anti_tetanus_serum.
- Anti-tetanus serum — Injection, 10,000 IU per vial, Intramuscular. Proposed code `ANTITETANUSS-INJE-10000IUPERVIAL-PAED`. Pending pharmacist approval, not for prescribing. Workbook paediatric_anti_tetanus_serum.

### Paediatric · Anti-tetanus immunoglobulin

- Anti-tetanus immunoglobulin — Injection, 250 IU, Intramuscular. Proposed code `ANTITETANUSI-INJE-250IU`. Pending pharmacist approval, not for prescribing. Workbook paediatric_anti_tetanus_immunoglobulin.
- Anti-tetanus immunoglobulin — Injection, 500 IU in 1 mL vial, Intramuscular. Proposed code `ANTITETANUSI-INJE-500IUIN1MLVIAL`. Pending pharmacist approval, not for prescribing. Workbook paediatric_anti_tetanus_immunoglobulin.

### Paediatric · Hepatitis B immunoglobulin

- Hepatitis B immunoglobulin — Injection, 220 IU/mL vial, Intramuscular. Proposed code `HEPATITISBIM-INJE-220IUMLVIAL`. Pending pharmacist approval, not for prescribing. Workbook paediatric_hepatitis_b_immunoglobulin.

### Paediatric · Human immunoglobulin

- Human immunoglobulin — Infusion, IM 16%, Intravenous. Proposed code `HUMANIMMUNOG-INFU-IM16`. Pending pharmacist approval, not for prescribing. Workbook paediatric_human_immunoglobulin.
- Human immunoglobulin — Infusion, IV 5% or 10%, Intravenous. Proposed code `HUMANIMMUNOG-INFU-IV5OR10`. Pending pharmacist approval, not for prescribing. Workbook paediatric_human_immunoglobulin.
- Human immunoglobulin — Infusion, SC 15% or 16% protein, Intravenous. Proposed code `HUMANIMMUNOG-INFU-SC15OR16PROTEIN`. Pending pharmacist approval, not for prescribing. Workbook paediatric_human_immunoglobulin.

### Paediatric · Anti-snake venom

- Anti-snake venom — Injection, Polyvalent 10 mL, Intravenous. Proposed code `ANTISNAKEVEN-INJE-POLYVALENT10ML-PAED`. Pending pharmacist approval, not for prescribing. Workbook paediatric_anti_snake_venom.
- Anti-snake venom — Injection, 20 mL presentations, Intravenous. Proposed code `ANTISNAKEVEN-INJE-20MLPRESENTATIONS-PAED`. Pending pharmacist approval, not for prescribing. Workbook paediatric_anti_snake_venom.

### Paediatric · BCG vaccine

- BCG vaccine — Injection, Lyophilised 10-dose or 20-dose vial plus diluent. Proposed code `BCGVACCINE-INJE-LYOPHILISED10DOSEO`. Clear presentation. Workbook paediatric_bcg_vaccine.

### Paediatric · Pentavalent DPT-HepB-Hib vaccine

- Pentavalent DPT-HepB-Hib vaccine — Injection, Liquid 10-dose vial, Intramuscular. Proposed code `PENTAVALENTD-INJE-LIQUID10DOSEVIAL`. Clear presentation. Workbook paediatric_pentavalent_dpt_hepb_hib_vaccine.

### Paediatric · Measles vaccine

- Measles vaccine — Injection, Lyophilised 10-dose vial, Subcutaneous. Proposed code `MEASLESVACCI-INJE-LYOPHILISED10DOSEV`. Clear presentation. Workbook paediatric_measles_vaccine.

### Paediatric · Polio vaccine (OPV/IPV)

- Polio vaccine (OPV/IPV) — Oral Liquid, OPV 20-dose vial, Oral. Proposed code `POLIOVACCINE-ORAL-OPV20DOSEVIAL-PAED`. Pending pharmacist approval, not for prescribing. Workbook paediatric_polio_vaccine_opv_ipv.
- Polio vaccine (OPV/IPV) — Oral Liquid, IPV 5-dose/10-dose vial, Oral. Proposed code `POLIOVACCINE-ORAL-IPV5DOSE10DOSEVIAL-PAED`. Pending pharmacist approval, not for prescribing. Workbook paediatric_polio_vaccine_opv_ipv.

### Paediatric · Rotavirus vaccine

- Rotavirus vaccine — Oral Liquid, Oral 5-dose vial, Oral. Proposed code `ROTAVIRUSVAC-ORAL-ORAL5DOSEVIAL-PAED`. Clear presentation. Workbook paediatric_rotavirus_vaccine.

### Paediatric · Pneumococcal conjugate vaccine

- Pneumococcal conjugate vaccine — Injection, Liquid injection 2-dose or 4-dose vial, Intramuscular. Proposed code `PNEUMOCOCCAL-INJE-LIQUIDINJECTION2DO-PAED`. Clear presentation. Workbook paediatric_pneumococcal_conjugate_vaccine.

### Paediatric · Yellow fever vaccine

- Yellow fever vaccine — Injection, Lyophilised 10-dose vial, Subcutaneous. Proposed code `YELLOWFEVERV-INJE-LYOPHILISED10DOSEV`. Clear presentation. Workbook paediatric_yellow_fever_vaccine.

### Paediatric · Rabies vaccine

- Rabies vaccine — Injection, Lyophilised injection 2.5 IU/mL product, Intramuscular. Proposed code `RABIESVACCIN-INJE-LYOPHILISEDINJECTI`. Clear presentation. Workbook paediatric_rabies_vaccine.

### Paediatric · Typhoid vaccine

- Typhoid vaccine — Injection, 25 mcg/0.5 mL, Intramuscular. Proposed code `TYPHOIDVACCI-INJE-25MCG05ML`. Clear presentation. Workbook paediatric_typhoid_vaccine.

## Duplicates

- Proposed code `HYDROCORTISO-INJE-100MGSODIUMSUCCINA` for Hydrocortisone, Injection, 100 mg sodium succinate vial (paediatric) is already used. The later import would use `HYDROCORTISO-INJE-100MGSODIUMSUCCINA-PAED` instead.
- Proposed code `PROMETHAZINE-ORAL-5MG5ML` for Promethazine, Oral Liquid, 5 mg/5 mL (paediatric) is already used. The later import would use `PROMETHAZINE-ORAL-5MG5ML-PAED` instead.
- Proposed code `PROMETHAZINE-TABL-10MG` for Promethazine, Tablet, 10 mg (paediatric) is already used. The later import would use `PROMETHAZINE-TABL-10MG-PAED` instead.
- Proposed code `PROMETHAZINE-INJE-25MGML` for Promethazine, Injection, 25 mg/mL (paediatric) is already used. The later import would use `PROMETHAZINE-INJE-25MGML-PAED` instead.
- Proposed code `SALBUTAMOL-INHA-100MCGACTUATION` for Salbutamol, Inhaler, 100 mcg/actuation (paediatric) is already used. The later import would use `SALBUTAMOL-INHA-100MCGACTUATION-PAED` instead.
- Proposed code `BECLOMETHASO-INHA-100MCGDOSE` for Beclomethasone, Inhaler, 100 mcg/dose (paediatric) is already used. The later import would use `BECLOMETHASO-INHA-100MCGDOSE-PAED` instead.
- Proposed code `BECLOMETHASO-INHA-200MCGDOSE` for Beclomethasone, Inhaler, 200 mcg/dose (paediatric) is already used. The later import would use `BECLOMETHASO-INHA-200MCGDOSE-PAED` instead.
- Proposed code `IPRATROPIUMB-INHA-20MCGACTUATION` for Ipratropium bromide, Inhaler, 20 mcg/actuation (paediatric) is already used. The later import would use `IPRATROPIUMB-INHA-20MCGACTUATION-PAED` instead.
- Proposed code `BENZATHINEBE-INJE-12MILLIONIU` for Benzathine benzylpenicillin, Injection, 1.2 million IU (paediatric) is already used. The later import would use `BENZATHINEBE-INJE-12MILLIONIU-PAED` instead.
- Proposed code `BENZATHINEBE-INJE-24MILLIONIU` for Benzathine benzylpenicillin, Injection, 2.4 million IU (paediatric) is already used. The later import would use `BENZATHINEBE-INJE-24MILLIONIU-PAED` instead.
- Proposed code `CLINDAMYCIN-ORAL-75MG5ML` for Clindamycin, Oral Liquid, 75 mg/5 mL (paediatric) is already used. The later import would use `CLINDAMYCIN-ORAL-75MG5ML-PAED` instead.
- Proposed code `CHLORAMPHENI-CAPS-250MG` for Chloramphenicol, Capsule, 250 mg (paediatric) is already used. The later import would use `CHLORAMPHENI-CAPS-250MG-PAED` instead.
- Proposed code `CHLORAMPHENI-ORAL-150MG5ML` for Chloramphenicol, Oral Liquid, 150 mg/5 mL (paediatric) is already used. The later import would use `CHLORAMPHENI-ORAL-150MG5ML-PAED` instead.
- Proposed code `CHLORAMPHENI-INJE-1GVIAL` for Chloramphenicol, Injection, 1 g vial (paediatric) is already used. The later import would use `CHLORAMPHENI-INJE-1GVIAL-PAED` instead.
- Proposed code `ERYTHROMYCIN-ORAL-125MG5ML` for Erythromycin, Oral Liquid, 125 mg/5 mL (paediatric) is already used. The later import would use `ERYTHROMYCIN-ORAL-125MG5ML-PAED` instead.
- Proposed code `ERYTHROMYCIN-TABL-500MG` for Erythromycin, Tablet, 500 mg (paediatric) is already used. The later import would use `ERYTHROMYCIN-TABL-500MG-PAED` instead.
- Proposed code `RIFAMPICIN-CAPS-150MG` for Rifampicin, Capsule, 150 mg (paediatric) is already used. The later import would use `RIFAMPICIN-CAPS-150MG-PAED` instead.
- Proposed code `RIFAMPICIN-CAPS-300MG` for Rifampicin, Capsule, 300 mg (paediatric) is already used. The later import would use `RIFAMPICIN-CAPS-300MG-PAED` instead.
- Proposed code `RIFAMPICIN-TABL-150MG` for Rifampicin, Tablet, 150 mg (paediatric) is already used. The later import would use `RIFAMPICIN-TABL-150MG-PAED` instead.
- Proposed code `RIFAMPICIN-TABL-300MG` for Rifampicin, Tablet, 300 mg (paediatric) is already used. The later import would use `RIFAMPICIN-TABL-300MG-PAED` instead.
- Proposed code `ISONIAZID-TABL-100MG` for Isoniazid, Tablet, 100 mg (paediatric) is already used. The later import would use `ISONIAZID-TABL-100MG-PAED` instead.
- Proposed code `ALBENDAZOLE-TABL-200MG` for Albendazole, Tablet, 200 mg (paediatric) is already used. The later import would use `ALBENDAZOLE-TABL-200MG-PAED` instead.
- Proposed code `ALBENDAZOLE-TABL-400MG` for Albendazole, Tablet, 400 mg (paediatric) is already used. The later import would use `ALBENDAZOLE-TABL-400MG-PAED` instead.
- Proposed code `MEBENDAZOLE-TABL-100MG` for Mebendazole, Tablet, 100 mg (paediatric) is already used. The later import would use `MEBENDAZOLE-TABL-100MG-PAED` instead.
- Proposed code `MEBENDAZOLE-TABL-500MG` for Mebendazole, Tablet, 500 mg (paediatric) is already used. The later import would use `MEBENDAZOLE-TABL-500MG-PAED` instead.
- Proposed code `ARTESUNATE-INJE-RECTALSUPPOSITORY5` for Artesunate, Injection, rectal suppository 50 mg (paediatric) is already used. The later import would use `ARTESUNATE-INJE-RECTALSUPPOSITORY5-PAED` instead.
- Proposed code `ARTESUNATE-INJE-100MG` for Artesunate, Injection, 100 mg (paediatric) is already used. The later import would use `ARTESUNATE-INJE-100MG-PAED` instead.
- Proposed code `ARTESUNATE-INJE-200MG` for Artesunate, Injection, 200 mg (paediatric) is already used. The later import would use `ARTESUNATE-INJE-200MG-PAED` instead.
- Proposed code `ARTESUNATE-TABL-50MG` for Artesunate, Tablet, 50 mg (paediatric) is already used. The later import would use `ARTESUNATE-TABL-50MG-PAED` instead.
- Proposed code `SULFADOXINEP-TABL-500MG25MG` for Sulfadoxine + pyrimethamine, Tablet, 500 mg + 25 mg (paediatric) is already used. The later import would use `SULFADOXINEP-TABL-500MG25MG-PAED` instead.
- Proposed code `PRAZIQUANTEL-TABL-600MG` for Praziquantel, Tablet, 600 mg (paediatric) is already used. The later import would use `PRAZIQUANTEL-TABL-600MG-PAED` instead.
- Proposed code `IVERMECTIN-TABL-3MG` for Ivermectin, Tablet, 3 mg (paediatric) is already used. The later import would use `IVERMECTIN-TABL-3MG-PAED` instead.
- Proposed code `ORALREHYDRAT-ORAL-500MLOR1L` for Oral rehydration salts (low osmolarity), Oral Liquid, 500 mL or 1 L (paediatric) is already used. The later import would use `ORALREHYDRAT-ORAL-500MLOR1L-PAED` instead.
- Proposed code `ZINCSULFATE-TABL-20MGELEMENTALZINCD` for Zinc sulfate, Tablet, 20 mg elemental zinc dispersible tablet (paediatric) is already used. The later import would use `ZINCSULFATE-TABL-20MGELEMENTALZINCD-PAED` instead.
- Proposed code `ZINCSULFATE-ORAL-20MGELEMENTALZINCD` for Zinc sulfate, Oral Liquid, 20 mg elemental zinc dispersible tablet (paediatric) is already used. The later import would use `ZINCSULFATE-ORAL-20MGELEMENTALZINCD-PAED` instead.
- Proposed code `SENNA-ORAL-75MG5ML` for Senna, Oral Liquid, 7.5 mg/5 mL (paediatric) is already used. The later import would use `SENNA-ORAL-75MG5ML-PAED` instead.
- Proposed code `RINGERSLACTA-INFU-ELECTROLYTECOMPOSI` for Ringer's lactate, Infusion, Electrolyte composition per litre: Na 130 (paediatric) is already used. The later import would use `RINGERSLACTA-INFU-ELECTROLYTECOMPOSI-PAED` instead.
- Proposed code `FUROSEMIDE-INJE-10MGMLIN2MLAMPOULE` for Furosemide, Injection, 10 mg/mL in 2 mL ampoule (paediatric) is already used. The later import would use `FUROSEMIDE-INJE-10MGMLIN2MLAMPOULE-PAED` instead.
- Proposed code `MANNITOL-INFU-10` for Mannitol, Infusion, 10% (paediatric) is already used. The later import would use `MANNITOL-INFU-10-PAED` instead.
- Proposed code `MANNITOL-INFU-20` for Mannitol, Infusion, 20% (paediatric) is already used. The later import would use `MANNITOL-INFU-20-PAED` instead.
- Proposed code `LEVOTHYROXIN-TABL-50MCG` for Levothyroxine, Tablet, 50 mcg (paediatric) is already used. The later import would use `LEVOTHYROXIN-TABL-50MCG-PAED` instead.
- Proposed code `LEVOTHYROXIN-TABL-100MCG` for Levothyroxine, Tablet, 100 mcg (paediatric) is already used. The later import would use `LEVOTHYROXIN-TABL-100MCG-PAED` instead.
- Proposed code `CARBIMAZOLE-TABL-5MG` for Carbimazole, Tablet, 5 mg (paediatric) is already used. The later import would use `CARBIMAZOLE-TABL-5MG-PAED` instead.
- Proposed code `PROPRANOLOL-TABL-20MG` for Propranolol, Tablet, 20 mg (paediatric) is already used. The later import would use `PROPRANOLOL-TABL-20MG-PAED` instead.
- Proposed code `PROPRANOLOL-TABL-40MG` for Propranolol, Tablet, 40 mg (paediatric) is already used. The later import would use `PROPRANOLOL-TABL-40MG-PAED` instead.
- Proposed code `FERROUSSALTS-TABL-EQUIVALENTTO60MGEL` for Ferrous salts (elemental iron), Tablet, equivalent to 60 mg elemental iron (paediatric) is already used. The later import would use `FERROUSSALTS-TABL-EQUIVALENTTO60MGEL-PAED` instead.
- Proposed code `FOLICACID-TABL-400MCG` for Folic acid, Tablet, 400 mcg (paediatric) is already used. The later import would use `FOLICACID-TABL-400MCG-PAED` instead.
- Proposed code `FOLICACID-TABL-1MG` for Folic acid, Tablet, 1 mg (paediatric) is already used. The later import would use `FOLICACID-TABL-1MG-PAED` instead.
- Proposed code `FOLICACID-INJE-5MGML` for Folic acid, Injection, 5 mg/mL (paediatric) is already used. The later import would use `FOLICACID-INJE-5MGML-PAED` instead.
- Proposed code `HYDROXOCOBAL-INJE-1MGIN1MLAMPOULE` for Hydroxocobalamin, Injection, 1 mg in 1 mL ampoule (paediatric) is already used. The later import would use `HYDROXOCOBAL-INJE-1MGIN1MLAMPOULE-PAED` instead.
- Proposed code `PHENYTOIN-CAPS-100MG` for Phenytoin, Capsule, 100 mg (paediatric) is already used. The later import would use `PHENYTOIN-CAPS-100MG-PAED` instead.
- Proposed code `PHENYTOIN-INJE-50MGML` for Phenytoin, Injection, 50 mg/mL (paediatric) is already used. The later import would use `PHENYTOIN-INJE-50MGML-PAED` instead.
- Proposed code `RISPERIDONE-TABL-1MG` for Risperidone, Tablet, 1 mg (paediatric) is already used. The later import would use `RISPERIDONE-TABL-1MG-PAED` instead.
- Proposed code `ACICLOVIR-TABL-200MG` for Aciclovir, Tablet, 200 mg (paediatric) is already used. The later import would use `ACICLOVIR-TABL-200MG-PAED` instead.
- Proposed code `ACICLOVIR-TABL-400MG` for Aciclovir, Tablet, 400 mg (paediatric) is already used. The later import would use `ACICLOVIR-TABL-400MG-PAED` instead.
- Proposed code `NYSTATIN-ORAL-100000UNITSML` for Nystatin, Oral Liquid, 100,000 units/mL (paediatric) is already used. The later import would use `NYSTATIN-ORAL-100000UNITSML-PAED` instead.
- Proposed code `PERMETHRIN-CREA-5` for Permethrin, Cream, 5% (paediatric) is already used. The later import would use `PERMETHRIN-CREA-5-PAED` instead.
- Proposed code `PERMETHRIN-CREA-LOTION1` for Permethrin, Cream, lotion 1% (paediatric) is already used. The later import would use `PERMETHRIN-CREA-LOTION1-PAED` instead.
- Proposed code `BENZYLBENZOA-LOTI-LOTION25` for Benzyl benzoate, Lotion, Lotion 25% (paediatric) is already used. The later import would use `BENZYLBENZOA-LOTI-LOTION25-PAED` instead.
- Proposed code `CHLORHEXIDIN-SOLU-5` for Chlorhexidine, Solution, 5% (paediatric) is already used. The later import would use `CHLORHEXIDIN-SOLU-5-PAED` instead.
- Proposed code `ANTITETANUSS-INJE-1500IU` for Anti-tetanus serum, Injection, 1,500 IU (paediatric) is already used. The later import would use `ANTITETANUSS-INJE-1500IU-PAED` instead.
- Proposed code `ANTITETANUSS-INJE-10000IUPERVIAL` for Anti-tetanus serum, Injection, 10,000 IU per vial (paediatric) is already used. The later import would use `ANTITETANUSS-INJE-10000IUPERVIAL-PAED` instead.
- Proposed code `ANTISNAKEVEN-INJE-POLYVALENT10ML` for Anti-snake venom, Injection, Polyvalent 10 mL (paediatric) is already used. The later import would use `ANTISNAKEVEN-INJE-POLYVALENT10ML-PAED` instead.
- Proposed code `ANTISNAKEVEN-INJE-20MLPRESENTATIONS` for Anti-snake venom, Injection, 20 mL presentations (paediatric) is already used. The later import would use `ANTISNAKEVEN-INJE-20MLPRESENTATIONS-PAED` instead.
- Proposed code `POLIOVACCINE-ORAL-OPV20DOSEVIAL` for Polio vaccine (OPV/IPV), Oral Liquid, OPV 20-dose vial (paediatric) is already used. The later import would use `POLIOVACCINE-ORAL-OPV20DOSEVIAL-PAED` instead.
- Proposed code `POLIOVACCINE-ORAL-IPV5DOSE10DOSEVIAL` for Polio vaccine (OPV/IPV), Oral Liquid, IPV 5-dose/10-dose vial (paediatric) is already used. The later import would use `POLIOVACCINE-ORAL-IPV5DOSE10DOSEVIAL-PAED` instead.
- Proposed code `ROTAVIRUSVAC-ORAL-ORAL5DOSEVIAL` for Rotavirus vaccine, Oral Liquid, Oral 5-dose vial (paediatric) is already used. The later import would use `ROTAVIRUSVAC-ORAL-ORAL5DOSEVIAL-PAED` instead.
- Proposed code `PNEUMOCOCCAL-INJE-LIQUIDINJECTION2DO` for Pneumococcal conjugate vaccine, Injection, Liquid injection 2-dose or 4-dose vial (paediatric) is already used. The later import would use `PNEUMOCOCCAL-INJE-LIQUIDINJECTION2DO-PAED` instead.

## Needs pharmacist review

### Adult · Ketorolac

- Ketorolac — Injection, 30 mg/mL, Intravenous or intramuscular. Existing code `KETOROLAC-INJE-30MGML` left unchanged. Route could not be paired to one form.

### Adult · Tramadol

- Tramadol — Injection, 50 mg/mL, Intravenous or intramuscular. Existing code `TRAMADOL-INJE-50MGML` left unchanged. Route could not be paired to one form.
- Tramadol — Injection, 100 mg/2 mL, Intravenous or intramuscular. Existing code `TRAMADOL-INJE-100MG2ML` left unchanged. Route could not be paired to one form.

### Adult · Morphine

- Morphine — Injection, 10 mg or 15 mg per 1 mL ampoule, Intravenous or Subcutaneous. Proposed code `MORPHINE-INJE-10MGOR15MGPER1MLAM` would stay inactive. Route could not be paired to one form.

### Adult · Ampicillin

- Ampicillin — Injection, 500 mg, Intravenous or intramuscular. Existing code `AMPICILLIN-INJE-500MG` left unchanged. Route could not be paired to one form.
- Ampicillin — Injection, 1 g, Intravenous or intramuscular. Existing code `AMPICILLIN-INJE-1G` left unchanged. Route could not be paired to one form.

### Adult · Benzylpenicillin

- Benzylpenicillin — Injection, 600 mg (1 million units), Intravenous or intramuscular. Existing code `BENZYLPENICI-INJE-600MG1MILLIONUNITS` left unchanged. Route could not be paired to one form.
- Benzylpenicillin — Injection, 3 g (5 million units), Intravenous or intramuscular. Existing code `BENZYLPENICI-INJE-3G5MILLIONUNITS` left unchanged. Route could not be paired to one form.

### Adult · Clindamycin

- Clindamycin — Injection, 150 mg/mL, Intravenous or intramuscular. Existing code `CLINDAMYCIN-INJE-150MGML` left unchanged. Route could not be paired to one form.

### Adult · Cloxacillin

- Cloxacillin — Injection, 500 mg, Intravenous or intramuscular. Existing code `CLOXACILLIN-INJE-500MG` left unchanged. Route could not be paired to one form.

### Adult · Gentamicin

- Gentamicin — Injection, 40 mg/mL (2 mL ampoule), Intravenous or intramuscular. Existing code `GENTAMICIN-INJE-40MGML2ML` left unchanged. Route could not be paired to one form.
- Gentamicin — Injection, other strengths per product label, Intravenous or intramuscular. Not proposed for import. Uncertain or blank strength. Route could not be paired to one form

### Adult · Metronidazole

- Metronidazole — Oral Liquid, presentations require stock validation, Oral. Not proposed for import. Uncertain or blank strength
- Metronidazole — Tablet, See antibacterial presentation, Oral. Not proposed for import. Uncertain or blank strength
- Metronidazole — Tablet, oral and IV, Oral. Not proposed for import. Uncertain or blank strength

### Adult · Ceftriaxone

- Ceftriaxone — Injection, 250 mg, Intravenous or intramuscular. Existing code `CEFTRIAXONE-INJE-250MG` left unchanged. Route could not be paired to one form.
- Ceftriaxone — Injection, 500 mg, Intravenous or intramuscular. Existing code `CEFTRIAXONE-INJE-500MG` left unchanged. Route could not be paired to one form.
- Ceftriaxone — Injection, 1 g, Intravenous or intramuscular. Existing code `CEFTRIAXONE-INJE-1G` left unchanged. Route could not be paired to one form.
- Ceftriaxone — Injection, 1 g vial (other market presentations require local label validation), Intravenous or intramuscular. Existing code `CEFTRIAXONE-INJE-1G` left unchanged. Route could not be paired to one form.

### Adult · Cefuroxime

- Cefuroxime — Injection, 750 mg, Intravenous or intramuscular. Existing code `CEFUROXIME-INJE-750MG` left unchanged. Route could not be paired to one form.
- Cefuroxime — Injection, 1.5 g, Intravenous or intramuscular. Existing code `CEFUROXIME-INJE-15G` left unchanged. Route could not be paired to one form.

### Adult · Artemether + lumefantrine

- Artemether + lumefantrine — Tablet, child dispersible product to be separately catalogued, Oral. Not proposed for import. Uncertain or blank strength

### Adult · Artesunate

- Artesunate — Injection, 60 mg vial (reconstitute exactly as product instructions specify), Intravenous or intramuscular. Existing code `ART-60` left unchanged. Route could not be paired to one form.
- Artesunate — Injection, rectal suppository 50 mg, Intravenous or intramuscular. Proposed code `ARTESUNATE-INJE-RECTALSUPPOSITORY5` would stay inactive. Route could not be paired to one form.
- Artesunate — Injection, 100 mg, Intravenous or intramuscular. Proposed code `ARTESUNATE-INJE-100MG` would stay inactive. Route could not be paired to one form.
- Artesunate — Injection, 200 mg, Intravenous or intramuscular. Proposed code `ARTESUNATE-INJE-200MG` would stay inactive. Route could not be paired to one form.

### Adult · Furosemide

- Furosemide — Injection, 10 mg/mL in 2 mL ampoule, Intravenous or intramuscular. Proposed code `FUROSEMIDE-INJE-10MGMLIN2MLAMPOULE` would stay inactive. Route could not be paired to one form.

### Adult · Warfarin

- Warfarin — Tablet, 1 mg, Oral. Existing code `WARFARIN-TABL-1MG` left unchanged. Safety flag: High-alert anticoagulant; protocol and monitoring required.
- Warfarin — Tablet, 2 mg, Oral. Existing code `WARFARIN-TABL-2MG` left unchanged. Safety flag: High-alert anticoagulant; protocol and monitoring required.
- Warfarin — Tablet, 5 mg, Oral. Existing code `WARFARIN-TABL-5MG` left unchanged. Safety flag: High-alert anticoagulant; protocol and monitoring required.

### Adult · Metformin

- Metformin — Tablet, record immediate/modified release separately, Oral. Not proposed for import. Uncertain or blank strength

### Adult · Gliclazide

- Gliclazide — Tablet, record modified-release type, Oral. Not proposed for import. Uncertain or blank strength

### Adult · Insulin (soluble / regular)

- Insulin (soluble / regular) — Injection, 100 units/mL (10 mL vial), Subcutaneous or Intravenous. Existing code `INSULINSOLUB-INJE-100UNITSML` left unchanged. Route could not be paired to one form. Safety flag: HIGH-ALERT; dose in units; independent double-check.
- Insulin (soluble / regular) — Injection, 100 units/mL vial, Subcutaneous or Intravenous. Existing code `INSULINSOLUB-INJE-100UNITSML` left unchanged. Route could not be paired to one form. Safety flag: HIGH-ALERT; dose in units; independent double-check.

### Adult · Biphasic isophane insulin 30/70

- Biphasic isophane insulin 30/70 — Injection, 100 units/mL (30% soluble + 70% isophane), Subcutaneous. Existing code `BIPHASICISOP-INJE-100UNITSML30SOLUBL` left unchanged. Safety flag: HIGH-ALERT; dose in units.

### Adult · Insulin glargine

- Insulin glargine — Injection, 100 units/mL (10 mL vial), Subcutaneous. Existing code `INSULINGLARG-INJE-100UNITSML` left unchanged. Safety flag: HIGH-ALERT; dose in units.
- Insulin glargine — Injection, 100 units/mL vial / pen, Subcutaneous. Existing code `INSULINGLARG-INJE-100UNITSML` left unchanged. Safety flag: HIGH-ALERT; dose in units.

### Adult · Insulin aspart

- Insulin aspart — Injection, 100 units/mL (prefilled presentation), Subcutaneous. Existing code `INSULINASPAR-INJE-100UNITSML` left unchanged. Safety flag: HIGH-ALERT; dose in units.
- Insulin aspart — Injection, 100 units/mL prefilled pen/cartridge, Subcutaneous. Existing code `INSULINASPAR-INJE-100UNITSML` left unchanged. Safety flag: HIGH-ALERT; dose in units.

### Adult · Metoclopramide

- Metoclopramide — Injection, 5 mg/mL, Intravenous or intramuscular. Existing code `METOCLOPRAMI-INJE-5MGML` left unchanged. Route could not be paired to one form.

### Adult · Ondansetron

- Ondansetron — Injection, 2 mg/mL, Intravenous or intramuscular. Existing code `ONDANSETRON-INJE-2MGML` left unchanged. Route could not be paired to one form.

### Adult · Aluminium hydroxide + magnesium hydroxide

- Aluminium hydroxide + magnesium hydroxide — Oral Liquid, liquid strengths vary, Oral. Not proposed for import. Uncertain or blank strength

### Adult · Budesonide

- Budesonide — Inhaler, nebuliser product-specific, Inhaled. Not proposed for import. Uncertain or blank strength

### Adult · Salmeterol + fluticasone

- Salmeterol + fluticasone — Inhaler, add other licensed stock strengths separately, Inhaled. Not proposed for import. Uncertain or blank strength

### Adult · Chlorphenamine

- Chlorphenamine — Injection, 10 mg/mL, Intravenous or intramuscular. Existing code `CHLORPHENAMI-INJE-10MGML` left unchanged. Route could not be paired to one form.

### Adult · Dexamethasone

- Dexamethasone — Injection, 4 mg/mL, Intravenous or intramuscular. Existing code `DEXAMETHASON-INJE-4MGML` left unchanged. Route could not be paired to one form.

### Adult · Hydrocortisone

- Hydrocortisone — Injection, 100 mg vial (sodium succinate), Intravenous or intramuscular. Existing code `HYDROCORTISO-INJE-100MG` left unchanged. Route could not be paired to one form.
- Hydrocortisone — Injection, 100 mg sodium succinate vial, Intravenous or intramuscular. Proposed code `HYDROCORTISO-INJE-100MGSODIUMSUCCINA` would stay inactive. Route could not be paired to one form.
- Hydrocortisone — Injection, other strengths per product label, Intravenous or intramuscular. Not proposed for import. Uncertain or blank strength. Route could not be paired to one form

### Adult · Fluoxetine

- Fluoxetine — Tablet, 20 mg, Oral. Existing code `FLUOXETINE-TABL-20MG` left unchanged. Safety flag: Psychotropic; adolescent use specialist review.
- Fluoxetine — Capsule, 20 mg, Oral. Existing code `FLUOXETINE-CAPS-20MG` left unchanged. Safety flag: Psychotropic; adolescent use specialist review.

### Adult · Olanzapine

- Olanzapine — Tablet, 5 mg, Oral. Existing code `OLANZAPINE-TABL-5MG` left unchanged. Safety flag: Psychotropic; specialist review.
- Olanzapine — Tablet, 10 mg, Oral. Existing code `OLANZAPINE-TABL-10MG` left unchanged. Safety flag: Psychotropic; specialist review.
- Olanzapine — Tablet, 2.5 mg, Oral. Proposed code `OLANZAPINE-TABL-25MG` would stay inactive. Safety flag: Psychotropic; specialist review.
- Olanzapine — Injection, product-specific, Intramuscular. Not proposed for import. Uncertain or blank strength. Safety flag: Psychotropic; specialist review

### Adult · Risperidone

- Risperidone — Tablet, 0.5 mg, Oral. Existing code `RISPERIDONE-TABL-05MG` left unchanged. Safety flag: Psychotropic; specialist review.
- Risperidone — Tablet, 2 mg, Oral. Existing code `RISPERIDONE-TABL-2MG` left unchanged. Safety flag: Psychotropic; specialist review.
- Risperidone — Tablet, 4 mg, Oral. Existing code `RISPERIDONE-TABL-4MG` left unchanged. Safety flag: Psychotropic; specialist review.
- Risperidone — Tablet, 1 mg, Oral. Proposed code `RISPERIDONE-TABL-1MG` would stay inactive. Safety flag: Psychotropic; specialist review.
- Risperidone — Oral Liquid, product-specific, Oral. Not proposed for import. Uncertain or blank strength. Safety flag: Psychotropic; specialist review

### Adult · Oxytocin

- Oxytocin — Injection, 10 units/mL (1 mL ampoule), Intravenous or intramuscular. Existing code `OXYTOCIN-INJE-10UNITSML` left unchanged. Route could not be paired to one form. Safety flag: High-alert; obstetric protocol; cold-chain per label.
- Oxytocin — Injection, 10 IU/mL (1 mL ampoule), Intravenous or intramuscular. Proposed code `OXYTOCIN-INJE-10IUML1MLAMPOULE` would stay inactive. Route could not be paired to one form. Safety flag: High-alert; obstetric protocol; cold-chain per label.

### Adult · Magnesium sulfate

- Magnesium sulfate — Injection, 50% in 2 mL ampoule, Intravenous or intramuscular. Proposed code `MAGNESIUMSUL-INJE-50IN2MLAMPOULE` would stay inactive. Route could not be paired to one form. Safety flag: High-alert; concentration and monitoring alerts.
- Magnesium sulfate — Injection, 20% in 5 mL or 10 mL ampoule, Intravenous or intramuscular. Proposed code `MAGNESIUMSUL-INJE-20IN5MLOR10MLAMPOU` would stay inactive. Route could not be paired to one form. Safety flag: High-alert; concentration and monitoring alerts.
- Magnesium sulfate — Injection, 50% in 2 mL, Intravenous or intramuscular. Existing code `MAGNESIUMSUL-INJE-50IN2ML` left unchanged. Route could not be paired to one form. Safety flag: High-alert; concentration and monitoring alerts.
- Magnesium sulfate — Injection, 20% in 5 mL or 10 mL, Intravenous or intramuscular. Proposed code `MAGNESIUMSUL-INJE-20IN5MLOR10ML` would stay inactive. Route could not be paired to one form. Safety flag: High-alert; concentration and monitoring alerts.
- Magnesium sulfate — Injection, 50% 2 mL, Intravenous or intramuscular. Proposed code `MAGNESIUMSUL-INJE-502ML` would stay inactive. Route could not be paired to one form. Safety flag: High-alert; concentration and monitoring alerts.
- Magnesium sulfate — Injection, 20% 5 mL or 10 mL, Intravenous or intramuscular. Proposed code `MAGNESIUMSUL-INJE-205MLOR10ML` would stay inactive. Route could not be paired to one form. Safety flag: High-alert; concentration and monitoring alerts.

### Adult · Ergometrine

- Ergometrine — Injection, 200 mcg/mL, Intravenous or intramuscular. Proposed code `ERGOMETRINE-INJE-200MCGML` would stay inactive. Route could not be paired to one form. Safety flag: High-alert obstetric medicine.
- Ergometrine — Tablet, 250 mcg, Oral. Proposed code `ERGOMETRINE-TABL-250MCG` would stay inactive. Safety flag: High-alert obstetric medicine.

### Adult · Epinephrine (adrenaline)

- Epinephrine (adrenaline) — Injection, 1 mg/mL (1 mL ampoule), Intravenous or intramuscular. Existing code `EPINEPHRINEA-INJE-1MGML` left unchanged. Route could not be paired to one form.

### Adult · Atropine

- Atropine — Injection, 600 mcg/1 mL, Intravenous or intramuscular. Proposed code `ATROPINE-INJE-600MCG1ML` would stay inactive. Route could not be paired to one form. Safety flag: Emergency / high-alert.
- Atropine — Injection, 1 mg/1 mL, Intravenous or intramuscular. Proposed code `ATROPINE-INJE-1MG1ML` would stay inactive. Route could not be paired to one form. Safety flag: Emergency / high-alert.
- Atropine — Injection, 2 mg/0.7 mL ampoule, Intravenous or intramuscular. Proposed code `ATROPINE-INJE-2MG07MLAMPOULE` would stay inactive. Route could not be paired to one form. Safety flag: Emergency / high-alert.
- Atropine — Injection, 600 mcg/mL, Intravenous or intramuscular. Proposed code `ATROPINE-INJE-600MCGML` would stay inactive. Route could not be paired to one form. Safety flag: Emergency / high-alert.
- Atropine — Injection, 1 mg/mL, Intravenous or intramuscular. Existing code `ATROPINE-INJE-1MGML` left unchanged. Route could not be paired to one form. Safety flag: Emergency / high-alert.
- Atropine — Injection, 2 mg/0.7 mL (product presentations differ), Intravenous or intramuscular. Existing code `ATROPINE-INJE-2MG07ML` left unchanged. Route could not be paired to one form. Safety flag: Emergency / high-alert.

### Adult · Tranexamic acid

- Tranexamic acid — Injection, 100 mg/mL in 10 mL ampoule, Intravenous. Proposed code `TRANEXAMICAC-INJE-100MGMLIN10MLAMPOU` would stay inactive. Safety flag: High-alert in selected settings.
- Tranexamic acid — Tablet, 500 mg candidate, Oral. Proposed code `TRANEXAMICAC-TABL-500MGCANDIDATE` would stay inactive. Safety flag: High-alert in selected settings.

### Adult · Sodium chloride 0.9%

- Sodium chloride 0.9% — Infusion, common pack volumes, Intravenous. Not proposed for import. Uncertain or blank strength
- Sodium chloride 0.9% — Infusion, 1 L - configure only actual stock, Intravenous. Not proposed for import. Uncertain or blank strength

### Adult · Sodium chloride 0.45%

- Sodium chloride 0.45% — Infusion, common pack volumes, Intravenous. Not proposed for import. Uncertain or blank strength
- Sodium chloride 0.45% — Infusion, pack size per stock, Intravenous. Not proposed for import. Uncertain or blank strength

### Adult · Glucose (dextrose)

- Glucose (dextrose) — Infusion, 5%, Intravenous. Existing code `GLUCOSEDEXTR-INFU-5` left unchanged. Uncertain or blank strength. Route could not be paired to one form.
- Glucose (dextrose) — Infusion, 10%, Intravenous. Existing code `GLUCOSEDEXTR-INFU-10` left unchanged. Uncertain or blank strength. Route could not be paired to one form.
- Glucose (dextrose) — Infusion, 50%, Intravenous. Existing code `GLUCOSEDEXTR-INFU-50` left unchanged. Uncertain or blank strength. Route could not be paired to one form.
- Glucose (dextrose) — Unspecified, Other forms listed without separate strengths: Infusion bottle; injection;, Intravenous. Not proposed for import. Uncertain or blank strength. Route could not be paired to one form
- Glucose (dextrose) — Infusion, exact container volumes per stock, Intravenous. Not proposed for import. Uncertain or blank strength

### Adult · Potassium chloride

- Potassium chloride — Solution, 7.5% or 15%, Oral or Intravenous. Proposed code `POTASSIUMCHL-SOLU-75OR15` would stay inactive. Route could not be paired to one form.
- Potassium chloride — Solution, Concentrate 7.5% or 15%, Oral or Intravenous. Proposed code `POTASSIUMCHL-SOLU-CONCENTRATE75OR15` would stay inactive. Uncertain or blank strength. Route could not be paired to one form.
- Potassium chloride — Unspecified, Other forms listed without separate strengths: Concentrated solution; injection; tablet, Oral or Intravenous. Not proposed for import. Uncertain or blank strength. Route could not be paired to one form

### Adult · Darrow's solution

- Darrow's solution — Infusion, Full-strength and half-strength formulations, Intravenous. Not proposed for import. Uncertain or blank strength
- Darrow's solution — Infusion, store exact electrolyte composition for each stocked product, Intravenous. Not proposed for import. Uncertain or blank strength
- Darrow's solution — Infusion, Full-strength / half-strength, Intravenous. Not proposed for import. Uncertain or blank strength
- Darrow's solution — Infusion, composition and presentation must match stocked product, Intravenous. Not proposed for import. Uncertain or blank strength

### Adult · Lidocaine (lignocaine)

- Lidocaine (lignocaine) — Injection, dental formulation separately, Topical. Not proposed for import. Uncertain or blank strength

### Adult · Halothane

- Halothane — Inhalation Liquid, Volatile inhalation liquid, Inhaled. Not proposed for import. Uncertain or blank strength. Formulary status: Listed - exact core/complementary status to verify in source
- Halothane — Inhalation Liquid, 250 mL bottle, Inhaled. Proposed code `HALOTHANE-INHA-250MLBOTTLE` would stay inactive. Formulary status: Listed - exact core/complementary status to verify in source.

### Adult · Isoflurane

- Isoflurane — Inhalation Liquid, Volatile inhalation liquid, Inhaled. Not proposed for import. Uncertain or blank strength. Formulary status: Listed - exact core/complementary status to verify in source
- Isoflurane — Inhalation Liquid, 250 mL bottle, Inhaled. Proposed code `ISOFLURANE-INHA-250MLBOTTLE` would stay inactive. Formulary status: Listed - exact core/complementary status to verify in source.

### Adult · Sevoflurane

- Sevoflurane — Inhalation Liquid, Volatile inhalation liquid, Inhaled. Not proposed for import. Uncertain or blank strength. Formulary status: Listed - exact core/complementary status to verify in source
- Sevoflurane — Inhalation Liquid, 250 mL bottle, Inhaled. Proposed code `SEVOFLURANE-INHA-250MLBOTTLE` would stay inactive. Formulary status: Listed - exact core/complementary status to verify in source.

### Adult · Nitrous oxide

- Nitrous oxide — Medical Gas, cylinder, Inhaled. Not proposed for import. Uncertain or blank strength. Formulary status: Listed - exact core/complementary status to verify in source

### Adult · Oxygen

- Oxygen — Medical Gas, cylinder / pipeline supply, Inhaled. Not proposed for import. Uncertain or blank strength. Formulary status: Listed - exact core/complementary status to verify in source

### Adult · Ketamine

- Ketamine — Injection, strength not stated, Intravenous or intramuscular. Not proposed for import. Uncertain or blank strength. Route could not be paired to one form. Safety flag: High-alert; anaesthesia/recovery workflow
- Ketamine — Injection, concentration varies by licensed product, Intravenous or intramuscular. Not proposed for import. Uncertain or blank strength. Route could not be paired to one form. Safety flag: High-alert; anaesthesia/recovery workflow

### Adult · Propofol

- Propofol — Injection, 10 mg/mL common presentation, Intravenous. Proposed code `PROPOFOL-INJE-10MGMLCOMMONPRESEN` would stay inactive. Uncertain or blank strength. Formulary status: Specialist/anaesthesia candidate - verify EML and NAFDAC presentation. Safety flag: High-alert; anaesthesia-only.

### Adult · Thiopental sodium

- Thiopental sodium — Injection, strength not stated, Intravenous. Not proposed for import. Uncertain or blank strength. Formulary status: EML/specialist presentation to verify. Safety flag: High-alert; anaesthesia-only
- Thiopental sodium — Injection, verify vial size, Intravenous. Not proposed for import. Uncertain or blank strength. Formulary status: EML/specialist presentation to verify. Safety flag: High-alert; anaesthesia-only

### Adult · Midazolam

- Midazolam — Injection, 1 mg/mL or 5 mg/mL, Intravenous or intramuscular. Proposed code `MIDAZOLAM-INJE-1MGMLOR5MGML` would stay inactive. Route could not be paired to one form. Formulary status: Specialist presentation - verify exact product. Safety flag: Controlled; high-alert; respiratory depression risk.
- Midazolam — Oral Liquid, /tablet presentations vary, Oral. Not proposed for import. Uncertain or blank strength. Formulary status: Specialist presentation - verify exact product. Safety flag: Controlled; high-alert; respiratory depression risk

### Adult · Atracurium

- Atracurium — Injection, 10 mg/mL common presentation, Intravenous. Proposed code `ATRACURIUM-INJE-10MGMLCOMMONPRESEN` would stay inactive. Uncertain or blank strength. Formulary status: Candidate; restricted to anaesthesia/ICU. Safety flag: High-alert; paralysis; ventilation required.

### Adult · Suxamethonium (succinylcholine)

- Suxamethonium (succinylcholine) — Injection, strength not stated, Intravenous or intramuscular. Not proposed for import. Uncertain or blank strength. Route could not be paired to one form. Formulary status: Specialist presentation - verify exact product. Safety flag: High-alert; paralysis; ventilation required
- Suxamethonium (succinylcholine) — Injection, verify concentration and vial size, Intravenous or intramuscular. Not proposed for import. Uncertain or blank strength. Route could not be paired to one form. Formulary status: Specialist presentation - verify exact product. Safety flag: High-alert; paralysis; ventilation required

### Adult · Pancuronium

- Pancuronium — Injection, strength not stated, Intravenous. Not proposed for import. Uncertain or blank strength. Formulary status: Specialist / restricted. Safety flag: High-alert; paralysis; ventilation required
- Pancuronium — Injection, verify product presentation, Intravenous. Not proposed for import. Uncertain or blank strength. Formulary status: Specialist / restricted. Safety flag: High-alert; paralysis; ventilation required

### Adult · Neostigmine

- Neostigmine — Injection, strength not stated, Intravenous. Not proposed for import. Uncertain or blank strength. Formulary status: Specialist use. Safety flag: High-alert; anaesthesia use
- Neostigmine — Injection, verify product concentration, Intravenous. Not proposed for import. Uncertain or blank strength. Formulary status: Specialist use. Safety flag: High-alert; anaesthesia use

### Adult · Benzathine benzylpenicillin

- Benzathine benzylpenicillin — Injection, 1.2 million IU, Intramuscular. Proposed code `BENZATHINEBE-INJE-12MILLIONIU` would stay inactive. Formulary status: Listed - exact core/complementary status to verify in source.
- Benzathine benzylpenicillin — Injection, 2.4 million IU, Intramuscular. Proposed code `BENZATHINEBE-INJE-24MILLIONIU` would stay inactive. Formulary status: Listed - exact core/complementary status to verify in source.

### Adult · Cefazolin

- Cefazolin — Injection, 500 mg, Intravenous or intramuscular. Proposed code `CEFAZOLIN-INJE-500MG` would stay inactive. Route could not be paired to one form. Formulary status: Listed - exact core/complementary status to verify in source.
- Cefazolin — Injection, 1 g, Intravenous or intramuscular. Proposed code `CEFAZOLIN-INJE-1G` would stay inactive. Route could not be paired to one form. Formulary status: Listed - exact core/complementary status to verify in source.
- Cefazolin — Injection, 2 g, Intravenous or intramuscular. Proposed code `CEFAZOLIN-INJE-2G` would stay inactive. Route could not be paired to one form. Formulary status: Listed - exact core/complementary status to verify in source.

### Adult · Cefpodoxime

- Cefpodoxime — Tablet, 200 mg, Oral. Proposed code `CEFPODOXIME-TABL-200MG` would stay inactive. Formulary status: Listed - exact core/complementary status to verify in source.
- Cefpodoxime — Tablet, 400 mg, Oral. Proposed code `CEFPODOXIME-TABL-400MG` would stay inactive. Formulary status: Listed - exact core/complementary status to verify in source.

### Adult · Ceftazidime

- Ceftazidime — Injection, 250 mg, Intravenous or intramuscular. Proposed code `CEFTAZIDIME-INJE-250MG` would stay inactive. Route could not be paired to one form. Formulary status: Listed - exact core/complementary status to verify in source.
- Ceftazidime — Injection, 1 g vial (verify additional stocked sizes), Intravenous or intramuscular. Proposed code `CEFTAZIDIME-INJE-1GVIALVERIFYADDITI` would stay inactive. Uncertain or blank strength. Route could not be paired to one form. Formulary status: Listed - exact core/complementary status to verify in source.

### Adult · Levofloxacin

- Levofloxacin — Tablet, 250 mg, Oral. Proposed code `LEVOFLOXACIN-TABL-250MG` would stay inactive. Formulary status: Listed - exact core/complementary status to verify in source.
- Levofloxacin — Tablet, 500 mg, Oral. Proposed code `LEVOFLOXACIN-TABL-500MG` would stay inactive. Formulary status: Listed - exact core/complementary status to verify in source.
- Levofloxacin — Tablet, 750 mg, Oral. Proposed code `LEVOFLOXACIN-TABL-750MG` would stay inactive. Formulary status: Listed - exact core/complementary status to verify in source.
- Levofloxacin — Infusion, product strength to verify, Intravenous. Not proposed for import. Uncertain or blank strength. Formulary status: Listed - exact core/complementary status to verify in source

### Adult · Erythromycin

- Erythromycin — Tablet, 250 mg, Oral. Proposed code `ERYTHROMYCIN-TABL-250MG` would stay inactive. Formulary status: Listed - exact core/complementary status to verify in source.
- Erythromycin — Tablet, 500 mg, Oral. Proposed code `ERYTHROMYCIN-TABL-500MG` would stay inactive. Formulary status: Listed - exact core/complementary status to verify in source.
- Erythromycin — Oral Liquid, 125 mg/5 mL, Oral. Proposed code `ERYTHROMYCIN-ORAL-125MG5ML` would stay inactive. Formulary status: Listed - exact core/complementary status to verify in source.
- Erythromycin — Oral Liquid, ophthalmic ointment 0.5%, Oral. Proposed code `ERYTHROMYCIN-ORAL-OPHTHALMICOINTMENT` would stay inactive. Formulary status: Listed - exact core/complementary status to verify in source.

### Adult · Chloramphenicol

- Chloramphenicol — Capsule, 250 mg, Oral. Proposed code `CHLORAMPHENI-CAPS-250MG` would stay inactive. Formulary status: Listed - exact core/complementary status to verify in source.
- Chloramphenicol — Oral Liquid, 150 mg/5 mL, Oral. Proposed code `CHLORAMPHENI-ORAL-150MG5ML` would stay inactive. Formulary status: Listed - exact core/complementary status to verify in source.
- Chloramphenicol — Injection, 1 g vial, Intravenous. Proposed code `CHLORAMPHENI-INJE-1GVIAL` would stay inactive. Formulary status: Listed - exact core/complementary status to verify in source.
- Chloramphenicol — Injection, eye/ear products separately, Intravenous. Not proposed for import. Uncertain or blank strength. Formulary status: Listed - exact core/complementary status to verify in source

### Adult · Piperacillin + tazobactam

- Piperacillin + tazobactam — Injection, 2 g + 250 mg, Intravenous. Proposed code `PIPERACILLIN-INJE-2G250MG` would stay inactive. Formulary status: Listed - exact core/complementary status to verify in source.
- Piperacillin + tazobactam — Injection, 4 g + 500 mg, Intravenous. Proposed code `PIPERACILLIN-INJE-4G500MG` would stay inactive. Formulary status: Listed - exact core/complementary status to verify in source.

### Adult · Meropenem

- Meropenem — Injection, 500 mg, Intravenous. Proposed code `MEROPENEM-INJE-500MG` would stay inactive. Formulary status: Listed - exact core/complementary status to verify in source.
- Meropenem — Injection, 1 g, Intravenous. Proposed code `MEROPENEM-INJE-1G` would stay inactive. Formulary status: Listed - exact core/complementary status to verify in source.

### Adult · Imipenem + cilastatin

- Imipenem + cilastatin — Injection, 250 mg + 250 mg, Intravenous or intramuscular. Proposed code `IMIPENEMCILA-INJE-250MG250MG` would stay inactive. Route could not be paired to one form. Formulary status: Listed - exact core/complementary status to verify in source.
- Imipenem + cilastatin — Injection, 500 mg + 500 mg, Intravenous or intramuscular. Proposed code `IMIPENEMCILA-INJE-500MG500MG` would stay inactive. Route could not be paired to one form. Formulary status: Listed - exact core/complementary status to verify in source.

### Adult · Colistin (colistimethate sodium)

- Colistin (colistimethate sodium) — Injection, 150 mg vial (label convention varies - retain product-specific units), Intravenous. Proposed code `COLISTINCOLI-INJE-150MGVIALLABELCONV` would stay inactive. Uncertain or blank strength. Route could not be paired to one form. Formulary status: Listed - exact core/complementary status to verify in source.
- Colistin (colistimethate sodium) — Unspecified, Other forms listed without separate strengths: Powder for injection; inhalation product where stocked, Intravenous or Inhaled. Not proposed for import. Uncertain or blank strength. Route could not be paired to one form. Formulary status: Listed - exact core/complementary status to verify in source

### Adult · Amikacin

- Amikacin — Injection, strength not stated, Intravenous or intramuscular. Not proposed for import. Uncertain or blank strength. Route could not be paired to one form. Formulary status: Listed - exact core/complementary status to verify in source
- Amikacin — Injection, verify concentration and ampoule size from NAFDAC product label, Intravenous or intramuscular. Not proposed for import. Uncertain or blank strength. Route could not be paired to one form. Formulary status: Listed - exact core/complementary status to verify in source

### Adult · Linezolid

- Linezolid — Tablet, 600 mg, Oral. Proposed code `LINEZOLID-TABL-600MG` would stay inactive. Formulary status: Listed - exact core/complementary status to verify in source.
- Linezolid — Infusion, 2 mg/mL, Intravenous. Proposed code `LINEZOLID-INFU-2MGML` would stay inactive. Formulary status: Listed - exact core/complementary status to verify in source.
- Linezolid — Oral Liquid, product-specific, Oral. Not proposed for import. Uncertain or blank strength. Formulary status: Listed - exact core/complementary status to verify in source

### Adult · Vancomycin

- Vancomycin — Injection, 250 mg, Intravenous. Proposed code `VANCOMYCIN-INJE-250MG` would stay inactive. Formulary status: Listed - exact core/complementary status to verify in source.
- Vancomycin — Injection, 500 mg, Intravenous. Proposed code `VANCOMYCIN-INJE-500MG` would stay inactive. Formulary status: Listed - exact core/complementary status to verify in source.
- Vancomycin — Injection, 1 g vials (product-specific), Intravenous. Proposed code `VANCOMYCIN-INJE-1GVIALSPRODUCTSPEC` would stay inactive. Formulary status: Listed - exact core/complementary status to verify in source.

### Adult · Clarithromycin

- Clarithromycin — Tablet, 250 mg, Oral. Proposed code `CLARITHROMYC-TABL-250MG` would stay inactive. Formulary status: Listed - exact core/complementary status to verify in source.
- Clarithromycin — Tablet, 500 mg, Oral. Proposed code `CLARITHROMYC-TABL-500MG` would stay inactive. Formulary status: Listed - exact core/complementary status to verify in source.
- Clarithromycin — Tablet, suspension strengths require product verification, Oral. Not proposed for import. Uncertain or blank strength. Formulary status: Listed - exact core/complementary status to verify in source

### Adult · Ofloxacin

- Ofloxacin — Tablet, 200 mg, Oral. Proposed code `OFLOXACIN-TABL-200MG` would stay inactive. Formulary status: Listed - exact core/complementary status to verify in source.
- Ofloxacin — Tablet, eye drops 0.3%, Oral. Proposed code `OFLOXACIN-TABL-EYEDROPS03` would stay inactive. Formulary status: Listed - exact core/complementary status to verify in source.
- Ofloxacin — Infusion, products require stock verification, Intravenous. Not proposed for import. Uncertain or blank strength. Formulary status: Listed - exact core/complementary status to verify in source

### Adult · Tetracycline

- Tetracycline — Capsule, 250 mg, Oral. Proposed code `TETRACYCLINE-CAPS-250MG` would stay inactive. Formulary status: Listed - exact core/complementary status to verify in source.
- Tetracycline — Capsule, eye ointment 1%, Oral. Proposed code `TETRACYCLINE-CAPS-EYEOINTMENT1` would stay inactive. Formulary status: Listed - exact core/complementary status to verify in source.

### Adult · Rifampicin

- Rifampicin — Capsule, 150 mg, Oral. Proposed code `RIFAMPICIN-CAPS-150MG` would stay inactive. Formulary status: Listed - exact core/complementary status to verify in source.
- Rifampicin — Capsule, 300 mg, Oral. Proposed code `RIFAMPICIN-CAPS-300MG` would stay inactive. Formulary status: Listed - exact core/complementary status to verify in source.
- Rifampicin — Tablet, 150 mg, Oral. Proposed code `RIFAMPICIN-TABL-150MG` would stay inactive. Formulary status: Listed - exact core/complementary status to verify in source.
- Rifampicin — Tablet, 300 mg, Oral. Proposed code `RIFAMPICIN-TABL-300MG` would stay inactive. Formulary status: Listed - exact core/complementary status to verify in source.

### Adult · Isoniazid

- Isoniazid — Tablet, 100 mg, Oral. Proposed code `ISONIAZID-TABL-100MG` would stay inactive. Formulary status: Listed - exact core/complementary status to verify in source.
- Isoniazid — Tablet, 300 mg, Oral. Proposed code `ISONIAZID-TABL-300MG` would stay inactive. Formulary status: Listed - exact core/complementary status to verify in source.
- Isoniazid — Tablet, paediatric dispersible formulation per national TB programme, Oral. Not proposed for import. Uncertain or blank strength. Formulary status: Listed - exact core/complementary status to verify in source

### Adult · Pyrazinamide

- Pyrazinamide — Tablet, 400 mg, Oral. Proposed code `PYRAZINAMIDE-TABL-400MG` would stay inactive. Formulary status: Listed - exact core/complementary status to verify in source.
- Pyrazinamide — Tablet, paediatric dispersible formulation per national TB programme, Oral. Not proposed for import. Uncertain or blank strength. Formulary status: Listed - exact core/complementary status to verify in source

### Adult · Ethambutol

- Ethambutol — Tablet, 100 mg, Oral. Proposed code `ETHAMBUTOL-TABL-100MG` would stay inactive. Formulary status: Listed - exact core/complementary status to verify in source.
- Ethambutol — Tablet, 400 mg, Oral. Proposed code `ETHAMBUTOL-TABL-400MG` would stay inactive. Formulary status: Listed - exact core/complementary status to verify in source.
- Ethambutol — Tablet, paediatric FDC/dispersible presentations per programme, Oral. Not proposed for import. Uncertain or blank strength. Formulary status: Listed - exact core/complementary status to verify in source

### Adult · Streptomycin

- Streptomycin — Injection, strength not stated, Intramuscular. Not proposed for import. Uncertain or blank strength. Formulary status: Listed - exact core/complementary status to verify in source
- Streptomycin — Injection, vial size per product label, Intramuscular. Not proposed for import. Uncertain or blank strength. Formulary status: Listed - exact core/complementary status to verify in source

### Adult · Bedaquiline

- Bedaquiline — Tablet, 100 mg tablet, Oral. Proposed code `BEDAQUILINE-TABL-100MGTABLET` would stay inactive. Formulary status: Listed - exact core/complementary status to verify in source.

### Adult · Pretomanid

- Pretomanid — Tablet, 200 mg tablet, Oral. Proposed code `PRETOMANID-TABL-200MGTABLET` would stay inactive. Formulary status: Listed - exact core/complementary status to verify in source.

### Adult · Clofazimine

- Clofazimine — Capsule, 50 mg, Oral. Proposed code `CLOFAZIMINE-CAPS-50MG` would stay inactive. Formulary status: Listed - exact core/complementary status to verify in source.
- Clofazimine — Capsule, 100 mg, Oral. Proposed code `CLOFAZIMINE-CAPS-100MG` would stay inactive. Formulary status: Listed - exact core/complementary status to verify in source.

### Adult · Dapsone

- Dapsone — Tablet, 25 mg, Oral. Proposed code `DAPSONE-TABL-25MG` would stay inactive. Formulary status: Listed - exact core/complementary status to verify in source.
- Dapsone — Tablet, 50 mg, Oral. Proposed code `DAPSONE-TABL-50MG` would stay inactive. Formulary status: Listed - exact core/complementary status to verify in source.
- Dapsone — Tablet, 100 mg, Oral. Proposed code `DAPSONE-TABL-100MG` would stay inactive. Formulary status: Listed - exact core/complementary status to verify in source.

### Adult · Aciclovir

- Aciclovir — Tablet, 200 mg, Oral. Proposed code `ACICLOVIR-TABL-200MG` would stay inactive. Formulary status: Listed - exact national status to verify.
- Aciclovir — Tablet, 400 mg, Oral. Proposed code `ACICLOVIR-TABL-400MG` would stay inactive. Formulary status: Listed - exact national status to verify.
- Aciclovir — Tablet, 800 mg, Oral. Proposed code `ACICLOVIR-TABL-800MG` would stay inactive. Formulary status: Listed - exact national status to verify.
- Aciclovir — Tablet, IV vial 250 mg, Oral. Proposed code `ACICLOVIR-TABL-IVVIAL250MG` would stay inactive. Formulary status: Listed - exact national status to verify.
- Aciclovir — Tablet, topical cream 5%, Oral. Proposed code `ACICLOVIR-TABL-TOPICALCREAM5` would stay inactive. Formulary status: Listed - exact national status to verify.

### Adult · Fluconazole

- Fluconazole — Capsule, 50 mg, Oral. Proposed code `FLUCONAZOLE-CAPS-50MG` would stay inactive. Formulary status: Listed - exact national status to verify.
- Fluconazole — Capsule, 100 mg, Oral. Proposed code `FLUCONAZOLE-CAPS-100MG` would stay inactive. Formulary status: Listed - exact national status to verify.
- Fluconazole — Capsule, 150 mg, Oral. Proposed code `FLUCONAZOLE-CAPS-150MG` would stay inactive. Formulary status: Listed - exact national status to verify.
- Fluconazole — Capsule, 200 mg, Oral. Proposed code `FLUCONAZOLE-CAPS-200MG` would stay inactive. Formulary status: Listed - exact national status to verify.
- Fluconazole — Tablet, 50 mg, Oral. Proposed code `FLUCONAZOLE-TABL-50MG` would stay inactive. Formulary status: Listed - exact national status to verify.
- Fluconazole — Tablet, 100 mg, Oral. Proposed code `FLUCONAZOLE-TABL-100MG` would stay inactive. Formulary status: Listed - exact national status to verify.
- Fluconazole — Tablet, 150 mg, Oral. Proposed code `FLUCONAZOLE-TABL-150MG` would stay inactive. Formulary status: Listed - exact national status to verify.
- Fluconazole — Tablet, 200 mg, Oral. Proposed code `FLUCONAZOLE-TABL-200MG` would stay inactive. Formulary status: Listed - exact national status to verify.
- Fluconazole — Infusion, 2 mg/mL, Intravenous. Proposed code `FLUCONAZOLE-INFU-2MGML` would stay inactive. Formulary status: Listed - exact national status to verify.

### Adult · Amphotericin B

- Amphotericin B — Injection, 50 mg vial, Intravenous. Proposed code `AMPHOTERICIN-INJE-50MGVIAL` would stay inactive. Formulary status: Listed - exact national status to verify.
- Amphotericin B — Injection, formulation type must be specified (conventional/liposomal are not interchangeable), Intravenous. Not proposed for import. Uncertain or blank strength. Formulary status: Listed - exact national status to verify

### Adult · Clotrimazole

- Clotrimazole — Cream, 1%, Topical. Proposed code `CLOTRIMAZOLE-CREA-1` would stay inactive. Formulary status: Listed - exact national status to verify.
- Clotrimazole — Cream, vaginal tablet 100 mg, Topical. Proposed code `CLOTRIMAZOLE-CREA-VAGINALTABLET100MG` would stay inactive. Formulary status: Listed - exact national status to verify.
- Clotrimazole — Cream, 500 mg, Topical. Proposed code `CLOTRIMAZOLE-CREA-500MG` would stay inactive. Formulary status: Listed - exact national status to verify.
- Clotrimazole — Cream, topical products by site, Topical. Not proposed for import. Uncertain or blank strength. Formulary status: Listed - exact national status to verify

### Adult · Miconazole

- Miconazole — Cream, 2%, Topical. Proposed code `MICONAZOLE-CREA-2` would stay inactive. Formulary status: Listed - exact national status to verify.
- Miconazole — Cream, oral gel, Topical. Not proposed for import. Uncertain or blank strength. Formulary status: Listed - exact national status to verify
- Miconazole — Cream, vaginal pessaries 200 mg, Topical. Proposed code `MICONAZOLE-CREA-VAGINALPESSARIES20` would stay inactive. Formulary status: Listed - exact national status to verify.
- Miconazole — Cream, 400 mg, Topical. Proposed code `MICONAZOLE-CREA-400MG` would stay inactive. Formulary status: Listed - exact national status to verify.

### Adult · Nystatin

- Nystatin — Oral Liquid, 100,000 units/mL, Oral. Proposed code `NYSTATIN-ORAL-100000UNITSML` would stay inactive. Formulary status: Listed - exact national status to verify.
- Nystatin — Oral Liquid, topical 100,000 units/g, Oral. Proposed code `NYSTATIN-ORAL-TOPICAL100000UNITS` would stay inactive. Formulary status: Listed - exact national status to verify.
- Nystatin — Tablet, /pessary presentations per label, Oral. Not proposed for import. Uncertain or blank strength. Formulary status: Listed - exact national status to verify

### Adult · Terbinafine

- Terbinafine — Tablet, 250 mg, Oral. Proposed code `TERBINAFINE-TABL-250MG` would stay inactive. Formulary status: Listed - exact national status to verify.
- Terbinafine — Tablet, topical cream 1%, Oral. Proposed code `TERBINAFINE-TABL-TOPICALCREAM1` would stay inactive. Formulary status: Listed - exact national status to verify.

### Adult · Voriconazole

- Voriconazole — Tablet, 50 mg, Oral. Proposed code `VORICONAZOLE-TABL-50MG` would stay inactive. Formulary status: Listed - exact national status to verify.
- Voriconazole — Tablet, 200 mg, Oral. Proposed code `VORICONAZOLE-TABL-200MG` would stay inactive. Formulary status: Listed - exact national status to verify.
- Voriconazole — Injection, 200 mg/vial, Intravenous. Proposed code `VORICONAZOLE-INJE-200MGVIAL` would stay inactive. Formulary status: Listed - exact national status to verify.
- Voriconazole — Oral Liquid, powder 40 mg/mL after reconstitution, Oral. Proposed code `VORICONAZOLE-ORAL-POWDER40MGMLAFTERR` would stay inactive. Formulary status: Listed - exact national status to verify.

### Adult · Griseofulvin

- Griseofulvin — Tablet, 125 mg, Oral. Proposed code `GRISEOFULVIN-TABL-125MG` would stay inactive. Formulary status: Candidate - pharmacist must validate before activation.
- Griseofulvin — Tablet, 250 mg, Oral. Proposed code `GRISEOFULVIN-TABL-250MG` would stay inactive. Formulary status: Candidate - pharmacist must validate before activation.
- Griseofulvin — Oral Liquid, product-specific, Oral. Not proposed for import. Uncertain or blank strength. Formulary status: Candidate - pharmacist must validate before activation

### Adult · Artemether

- Artemether — Injection, 80 mg/mL in 1 mL ampoule, Intramuscular. Proposed code `ARTEMETHER-INJE-80MGMLIN1MLAMPOULE` would stay inactive. Formulary status: Listed - exact national status to verify.

### Adult · Quinine

- Quinine — Injection, 300 mg/mL, Intravenous or intramuscular. Proposed code `QUININE-INJE-300MGML` would stay inactive. Route could not be paired to one form. Formulary status: Listed - exact national status to verify.
- Quinine — Tablet, 300 mg, Oral. Proposed code `QUININE-TABL-300MG` would stay inactive. Formulary status: Listed - exact national status to verify.

### Adult · Proguanil

- Proguanil — Tablet, 100 mg, Oral. Proposed code `PROGUANIL-TABL-100MG` would stay inactive. Formulary status: Listed - exact national status to verify.

### Adult · Sulfadoxine + pyrimethamine

- Sulfadoxine + pyrimethamine — Tablet, 500 mg + 25 mg, Oral. Proposed code `SULFADOXINEP-TABL-500MG25MG` would stay inactive. Formulary status: Listed - exact national status to verify.

### Adult · Albendazole

- Albendazole — Tablet, 200 mg, Oral. Proposed code `ALBENDAZOLE-TABL-200MG` would stay inactive. Formulary status: Listed - exact national status to verify.
- Albendazole — Tablet, 400 mg, Oral. Proposed code `ALBENDAZOLE-TABL-400MG` would stay inactive. Formulary status: Listed - exact national status to verify.
- Albendazole — Tablet, suspension 100 mg/5 mL, Oral. Proposed code `ALBENDAZOLE-TABL-SUSPENSION100MG5ML` would stay inactive. Formulary status: Listed - exact national status to verify.

### Adult · Mebendazole

- Mebendazole — Tablet, 100 mg, Oral. Proposed code `MEBENDAZOLE-TABL-100MG` would stay inactive. Formulary status: Listed - exact national status to verify.
- Mebendazole — Tablet, 500 mg, Oral. Proposed code `MEBENDAZOLE-TABL-500MG` would stay inactive. Formulary status: Listed - exact national status to verify.
- Mebendazole — Tablet, suspension product-specific, Oral. Not proposed for import. Uncertain or blank strength. Formulary status: Listed - exact national status to verify

### Adult · Ivermectin

- Ivermectin — Tablet, 3 mg, Oral. Proposed code `IVERMECTIN-TABL-3MG` would stay inactive. Formulary status: Listed - exact national status to verify.

### Adult · Praziquantel

- Praziquantel — Tablet, 600 mg, Oral. Proposed code `PRAZIQUANTEL-TABL-600MG` would stay inactive. Formulary status: Listed - exact national status to verify.

### Adult · Diethylcarbamazine

- Diethylcarbamazine — Tablet, 50 mg, Oral. Proposed code `DIETHYLCARBA-TABL-50MG` would stay inactive. Formulary status: Listed - exact national status to verify.
- Diethylcarbamazine — Tablet, 100 mg, Oral. Proposed code `DIETHYLCARBA-TABL-100MG` would stay inactive. Formulary status: Listed - exact national status to verify.

### Adult · Pyrantel pamoate

- Pyrantel pamoate — Oral Liquid, /chewable presentations vary, Oral. Not proposed for import. Uncertain or blank strength. Formulary status: Candidate - pharmacist must validate before activation
- Pyrantel pamoate — Oral Liquid, verify label, Oral. Not proposed for import. Uncertain or blank strength. Formulary status: Candidate - pharmacist must validate before activation

### Adult · Secnidazole

- Secnidazole — Tablet, /granule presentations vary, Oral. Not proposed for import. Uncertain or blank strength. Formulary status: Candidate - pharmacist must validate before activation
- Secnidazole — Tablet, verify local product, Oral. Not proposed for import. Uncertain or blank strength. Formulary status: Candidate - pharmacist must validate before activation

### Adult · Abacavir

- Abacavir — Tablet, 300 mg, Oral. Proposed code `ABACAVIR-TABL-300MG` would stay inactive. Formulary status: Programme/specialist medicine - configure per current national programme and product label. Safety flag: Restrict to approved programme/specialist protocol.
- Abacavir — Oral Liquid, 100 mg/5 mL, Oral. Proposed code `ABACAVIR-ORAL-100MG5ML` would stay inactive. Formulary status: Programme/specialist medicine - configure per current national programme and product label. Safety flag: Restrict to approved programme/specialist protocol.

### Adult · Lamivudine

- Lamivudine — Tablet, 100 mg, Oral. Proposed code `LAMIVUDINE-TABL-100MG` would stay inactive. Formulary status: Programme/specialist medicine - configure per current national programme and product label. Safety flag: Restrict to approved programme/specialist protocol.
- Lamivudine — Tablet, 150 mg, Oral. Proposed code `LAMIVUDINE-TABL-150MG` would stay inactive. Formulary status: Programme/specialist medicine - configure per current national programme and product label. Safety flag: Restrict to approved programme/specialist protocol.
- Lamivudine — Oral Liquid, 5 mg/mL, Oral. Proposed code `LAMIVUDINE-ORAL-5MGML` would stay inactive. Formulary status: Programme/specialist medicine - configure per current national programme and product label. Safety flag: Restrict to approved programme/specialist protocol.

### Adult · Zidovudine

- Zidovudine — Tablet, 300 mg, Oral. Proposed code `ZIDOVUDINE-TABL-300MG` would stay inactive. Formulary status: Programme/specialist medicine - configure per current national programme and product label. Safety flag: Restrict to approved programme/specialist protocol.
- Zidovudine — Oral Liquid, 50 mg/5 mL, Oral. Proposed code `ZIDOVUDINE-ORAL-50MG5ML` would stay inactive. Formulary status: Programme/specialist medicine - configure per current national programme and product label. Safety flag: Restrict to approved programme/specialist protocol.
- Zidovudine — Injection, product-specific, Oral. Not proposed for import. Uncertain or blank strength. Formulary status: Programme/specialist medicine - configure per current national programme and product label. Safety flag: Restrict to approved programme/specialist protocol

### Adult · Tenofovir disoproxil fumarate

- Tenofovir disoproxil fumarate — Tablet, 300 mg, Oral. Proposed code `TENOFOVIRDIS-TABL-300MG` would stay inactive. Formulary status: Programme/specialist medicine - configure per current national programme and product label. Safety flag: Restrict to approved programme/specialist protocol.

### Adult · Efavirenz

- Efavirenz — Tablet, 200 mg, Oral. Proposed code `EFAVIRENZ-TABL-200MG` would stay inactive. Formulary status: Programme/specialist medicine - configure per current national programme and product label. Safety flag: Restrict to approved programme/specialist protocol.
- Efavirenz — Tablet, 600 mg, Oral. Proposed code `EFAVIRENZ-TABL-600MG` would stay inactive. Formulary status: Programme/specialist medicine - configure per current national programme and product label. Safety flag: Restrict to approved programme/specialist protocol.

### Adult · Dolutegravir

- Dolutegravir — Tablet, 50 mg, Oral. Proposed code `DOLUTEGRAVIR-TABL-50MG` would stay inactive. Formulary status: Programme/specialist medicine - configure per current national programme and product label. Safety flag: Restrict to approved programme/specialist protocol.
- Dolutegravir — Tablet, dispersible paediatric presentation separate, Oral. Not proposed for import. Uncertain or blank strength. Formulary status: Programme/specialist medicine - configure per current national programme and product label. Safety flag: Restrict to approved programme/specialist protocol

### Adult · Nevirapine

- Nevirapine — Tablet, 200 mg, Oral. Proposed code `NEVIRAPINE-TABL-200MG` would stay inactive. Formulary status: Programme/specialist medicine - configure per current national programme and product label. Safety flag: Restrict to approved programme/specialist protocol.
- Nevirapine — Oral Liquid, 50 mg/5 mL, Oral. Proposed code `NEVIRAPINE-ORAL-50MG5ML` would stay inactive. Formulary status: Programme/specialist medicine - configure per current national programme and product label. Safety flag: Restrict to approved programme/specialist protocol.

### Adult · Ritonavir

- Ritonavir — Tablet, 100 mg, Oral. Proposed code `RITONAVIR-TABL-100MG` would stay inactive. Formulary status: Programme/specialist medicine - configure per current national programme and product label. Safety flag: Restrict to approved programme/specialist protocol.
- Ritonavir — Oral Liquid, 80 mg/mL, Oral. Proposed code `RITONAVIR-ORAL-80MGML` would stay inactive. Formulary status: Programme/specialist medicine - configure per current national programme and product label. Safety flag: Restrict to approved programme/specialist protocol.

### Adult · Lopinavir + ritonavir

- Lopinavir + ritonavir — Tablet, 200/50 mg, Oral. Proposed code `LOPINAVIRRIT-TABL-20050MG` would stay inactive. Formulary status: Programme/specialist medicine - configure per current national programme and product label. Safety flag: Restrict to approved programme/specialist protocol.
- Lopinavir + ritonavir — Oral Liquid, 80/20 mg/mL, Oral. Proposed code `LOPINAVIRRIT-ORAL-8020MGML` would stay inactive. Formulary status: Programme/specialist medicine - configure per current national programme and product label. Safety flag: Restrict to approved programme/specialist protocol.

### Adult · Atazanavir + ritonavir

- Atazanavir + ritonavir — Tablet, Atazanavir 300 mg + ritonavir 100 mg (product-specific), Oral. Proposed code `ATAZANAVIRRI-TABL-ATAZANAVIR300MGRIT` would stay inactive. Formulary status: Programme/specialist medicine - configure per current national programme and product label. Safety flag: Restrict to approved programme/specialist protocol.
- Atazanavir + ritonavir — Capsule, Atazanavir 300 mg + ritonavir 100 mg (product-specific), Oral. Proposed code `ATAZANAVIRRI-CAPS-ATAZANAVIR300MGRIT` would stay inactive. Formulary status: Programme/specialist medicine - configure per current national programme and product label. Safety flag: Restrict to approved programme/specialist protocol.

### Adult · Abacavir + lamivudine

- Abacavir + lamivudine — Tablet, FDC product-specific, Oral. Not proposed for import. Uncertain or blank strength. Formulary status: Programme/specialist medicine - configure per current national programme and product label. Safety flag: Restrict to approved programme/specialist protocol
- Abacavir + lamivudine — Tablet, paediatric dispersible versions separately, Oral. Not proposed for import. Uncertain or blank strength. Formulary status: Programme/specialist medicine - configure per current national programme and product label. Safety flag: Restrict to approved programme/specialist protocol

### Adult · Tenofovir + lamivudine + dolutegravir

- Tenofovir + lamivudine + dolutegravir — Tablet, 300 mg + 300 mg + 50 mg, Oral. Proposed code `TENOFOVIRLAM-TABL-300MG300MG50MG` would stay inactive. Formulary status: Programme/specialist medicine - configure per current national programme and product label. Safety flag: Restrict to approved programme/specialist protocol.

### Adult · Isoniazid + pyridoxine

- Isoniazid + pyridoxine — Tablet, FDC presentations depend on programme product, Oral. Not proposed for import. Uncertain or blank strength. Formulary status: Programme/specialist medicine - configure per current national programme and product label. Safety flag: Restrict to approved programme/specialist protocol

### Adult · Isoniazid + pyridoxine + sulfamethoxazole + trimethoprim

- Isoniazid + pyridoxine + sulfamethoxazole + trimethoprim — Tablet, 300 mg + 25 mg + 800 mg + 160 mg, Oral. Proposed code `ISONIAZIDPYR-TABL-300MG25MG800MG160M` would stay inactive. Formulary status: Programme/specialist medicine - configure per current national programme and product label. Safety flag: Restrict to approved programme/specialist protocol.

### Adult · Entecavir

- Entecavir — Tablet, 0.5 mg, Oral. Proposed code `ENTECAVIR-TABL-05MG` would stay inactive. Formulary status: Programme/specialist medicine - configure per current national programme and product label. Safety flag: Restrict to approved programme/specialist protocol.
- Entecavir — Tablet, 1 mg, Oral. Proposed code `ENTECAVIR-TABL-1MG` would stay inactive. Formulary status: Programme/specialist medicine - configure per current national programme and product label. Safety flag: Restrict to approved programme/specialist protocol.
- Entecavir — Oral Liquid, 0.05 mg/mL, Oral. Proposed code `ENTECAVIR-ORAL-005MGML` would stay inactive. Formulary status: Programme/specialist medicine - configure per current national programme and product label. Safety flag: Restrict to approved programme/specialist protocol.

### Adult · Sofosbuvir

- Sofosbuvir — Tablet, 400 mg, Oral. Proposed code `SOFOSBUVIR-TABL-400MG` would stay inactive. Formulary status: Programme/specialist medicine - configure per current national programme and product label. Safety flag: Restrict to approved programme/specialist protocol.

### Adult · Daclatasvir + sofosbuvir

- Daclatasvir + sofosbuvir — Tablet, 60 mg + 400 mg, Oral. Proposed code `DACLATASVIRS-TABL-60MG400MG` would stay inactive. Formulary status: Programme/specialist medicine - configure per current national programme and product label. Safety flag: Restrict to approved programme/specialist protocol.

### Adult · Sofosbuvir + velpatasvir

- Sofosbuvir + velpatasvir — Tablet, 400 mg + 100 mg, Oral. Proposed code `SOFOSBUVIRVE-TABL-400MG100MG` would stay inactive. Formulary status: Programme/specialist medicine - configure per current national programme and product label. Safety flag: Restrict to approved programme/specialist protocol.

### Adult · Pegylated interferon alpha-2b

- Pegylated interferon alpha-2b — Injection, Pre-filled, Intravenous. Not proposed for import. Uncertain or blank strength. Formulary status: Programme/specialist medicine - configure per current national programme and product label. Safety flag: Restrict to approved programme/specialist protocol
- Pegylated interferon alpha-2b — Injection, exact strength is weight/brand dependent, Intravenous. Not proposed for import. Uncertain or blank strength. Formulary status: Programme/specialist medicine - configure per current national programme and product label. Safety flag: Restrict to approved programme/specialist protocol

### Adult · Indapamide

- Indapamide — Tablet, 1.5 mg, Oral. Proposed code `INDAPAMIDE-TABL-15MG` would stay inactive. Formulary status: Listed - verify core/complementary section.
- Indapamide — Tablet, 2.5 mg, Oral. Proposed code `INDAPAMIDE-TABL-25MG` would stay inactive. Formulary status: Listed - verify core/complementary section.

### Adult · Hydralazine

- Hydralazine — Tablet, 25 mg, Oral. Proposed code `HYDRALAZINE-TABL-25MG` would stay inactive. Formulary status: Listed - verify core/complementary section.
- Hydralazine — Tablet, 50 mg, Oral. Proposed code `HYDRALAZINE-TABL-50MG` would stay inactive. Formulary status: Listed - verify core/complementary section.
- Hydralazine — Injection, 20 mg, Intravenous or intramuscular. Proposed code `HYDRALAZINE-INJE-20MG` would stay inactive. Route could not be paired to one form. Formulary status: Listed - verify core/complementary section.

### Adult · Labetalol

- Labetalol — Tablet, 100 mg, Oral. Proposed code `LABETALOL-TABL-100MG` would stay inactive. Formulary status: Listed - verify core/complementary section.
- Labetalol — Tablet, 200 mg, Oral. Proposed code `LABETALOL-TABL-200MG` would stay inactive. Formulary status: Listed - verify core/complementary section.
- Labetalol — Injection, 5 mg/mL, Intravenous. Proposed code `LABETALOL-INJE-5MGML` would stay inactive. Formulary status: Listed - verify core/complementary section.

### Adult · Methyldopa

- Methyldopa — Tablet, 250 mg, Oral. Proposed code `METHYLDOPA-TABL-250MG` would stay inactive. Formulary status: Listed - verify core/complementary section.
- Methyldopa — Tablet, 500 mg, Oral. Proposed code `METHYLDOPA-TABL-500MG` would stay inactive. Formulary status: Listed - verify core/complementary section.

### Adult · Telmisartan

- Telmisartan — Tablet, 40 mg, Oral. Proposed code `TELMISARTAN-TABL-40MG` would stay inactive. Formulary status: Listed - verify core/complementary section.
- Telmisartan — Tablet, 80 mg, Oral. Proposed code `TELMISARTAN-TABL-80MG` would stay inactive. Formulary status: Listed - verify core/complementary section.

### Adult · Valsartan

- Valsartan — Tablet, 40 mg, Oral. Proposed code `VALSARTAN-TABL-40MG` would stay inactive. Formulary status: Listed - verify core/complementary section.
- Valsartan — Tablet, 80 mg, Oral. Proposed code `VALSARTAN-TABL-80MG` would stay inactive. Formulary status: Listed - verify core/complementary section.

### Adult · Nimodipine

- Nimodipine — Tablet, 30 mg, Oral. Proposed code `NIMODIPINE-TABL-30MG` would stay inactive. Formulary status: Listed - verify core/complementary section.

### Adult · Diltiazem

- Diltiazem — Tablet, 30 mg, Oral. Proposed code `DILTIAZEM-TABL-30MG` would stay inactive. Formulary status: Expanded candidate - validate local stock and product label.
- Diltiazem — Tablet, 60 mg, Oral. Proposed code `DILTIAZEM-TABL-60MG` would stay inactive. Formulary status: Expanded candidate - validate local stock and product label.
- Diltiazem — Tablet, 90 mg, Oral. Proposed code `DILTIAZEM-TABL-90MG` would stay inactive. Formulary status: Expanded candidate - validate local stock and product label.
- Diltiazem — Tablet, modified release presentations vary, Oral. Not proposed for import. Uncertain or blank strength. Formulary status: Expanded candidate - validate local stock and product label

### Adult · Amiloride + hydrochlorothiazide

- Amiloride + hydrochlorothiazide — Tablet, 2.5 mg + 25 mg, Oral. Proposed code `AMILORIDEHYD-TABL-25MG25MG` would stay inactive. Formulary status: Listed - verify core/complementary section.

### Adult · Amiodarone

- Amiodarone — Tablet, 100 mg, Oral. Proposed code `AMIODARONE-TABL-100MG` would stay inactive. Formulary status: Expanded candidate - validate local stock and product label. Safety flag: High-alert vasoactive medicine.
- Amiodarone — Tablet, 200 mg, Oral. Proposed code `AMIODARONE-TABL-200MG` would stay inactive. Formulary status: Expanded candidate - validate local stock and product label. Safety flag: High-alert vasoactive medicine.
- Amiodarone — Injection, 50 mg/mL, Intravenous. Proposed code `AMIODARONE-INJE-50MGML` would stay inactive. Formulary status: Expanded candidate - validate local stock and product label. Safety flag: High-alert vasoactive medicine.

### Adult · Digoxin

- Digoxin — Tablet, 62.5 mcg, Oral. Proposed code `DIGOXIN-TABL-625MCG` would stay inactive. Formulary status: Listed - verify core/complementary section.
- Digoxin — Tablet, 125 mcg, Oral. Proposed code `DIGOXIN-TABL-125MCG` would stay inactive. Formulary status: Listed - verify core/complementary section.
- Digoxin — Tablet, 250 mcg, Oral. Proposed code `DIGOXIN-TABL-250MCG` would stay inactive. Formulary status: Listed - verify core/complementary section.
- Digoxin — Injection, 100 mcg/mL, Intravenous. Proposed code `DIGOXIN-INJE-100MCGML` would stay inactive. Formulary status: Listed - verify core/complementary section.
- Digoxin — Oral Liquid, 50 mcg/mL, Oral. Proposed code `DIGOXIN-ORAL-50MCGML` would stay inactive. Formulary status: Listed - verify core/complementary section.

### Adult · Dobutamine

- Dobutamine — Injection, concentrate, Intravenous. Not proposed for import. Uncertain or blank strength. Formulary status: Expanded candidate - validate local stock and product label. Safety flag: High-alert vasoactive medicine
- Dobutamine — Injection, 12.5 mg/mL common presentation, Intravenous. Proposed code `DOBUTAMINE-INJE-125MGMLCOMMONPRESE` would stay inactive. Uncertain or blank strength. Formulary status: Expanded candidate - validate local stock and product label. Safety flag: High-alert vasoactive medicine.

### Adult · Dopamine

- Dopamine — Injection, concentrate, Intravenous. Not proposed for import. Uncertain or blank strength. Formulary status: Expanded candidate - validate local stock and product label. Safety flag: High-alert vasoactive medicine
- Dopamine — Injection, verify product concentration, Intravenous. Not proposed for import. Uncertain or blank strength. Formulary status: Expanded candidate - validate local stock and product label. Safety flag: High-alert vasoactive medicine

### Adult · Glyceryl trinitrate (nitroglycerin)

- Glyceryl trinitrate (nitroglycerin) — Infusion, Sublingual tablet 500 mcg, Intravenous. Proposed code `GLYCERYLTRIN-INFU-SUBLINGUALTABLET50` would stay inactive. Uncertain or blank strength. Route could not be paired to one form. Formulary status: Listed - verify core/complementary section. Safety flag: High-alert vasoactive medicine.
- Glyceryl trinitrate (nitroglycerin) — Unspecified, Other forms listed without separate strengths: Sublingual tablet; spray; infusion; patch, Sublingual or Intravenous. Not proposed for import. Uncertain or blank strength. Route could not be paired to one form. Formulary status: Listed - verify core/complementary section. Safety flag: High-alert vasoactive medicine
- Glyceryl trinitrate (nitroglycerin) — Tablet, spray, Sublingual or Intravenous. Not proposed for import. Uncertain or blank strength. Route could not be paired to one form. Formulary status: Listed - verify core/complementary section. Safety flag: High-alert vasoactive medicine
- Glyceryl trinitrate (nitroglycerin) — Infusion, concentrate, Intravenous. Not proposed for import. Uncertain or blank strength. Formulary status: Listed - verify core/complementary section. Safety flag: High-alert vasoactive medicine
- Glyceryl trinitrate (nitroglycerin) — Infusion, transdermal patch per product, Intravenous. Not proposed for import. Uncertain or blank strength. Formulary status: Listed - verify core/complementary section. Safety flag: High-alert vasoactive medicine

### Adult · Isosorbide dinitrate

- Isosorbide dinitrate — Tablet, 5 mg, Oral. Proposed code `ISOSORBIDEDI-TABL-5MG` would stay inactive. Formulary status: Expanded candidate - validate local stock and product label.
- Isosorbide dinitrate — Tablet, 10 mg, Oral. Proposed code `ISOSORBIDEDI-TABL-10MG` would stay inactive. Formulary status: Expanded candidate - validate local stock and product label.
- Isosorbide dinitrate — Tablet, 20 mg, Oral. Proposed code `ISOSORBIDEDI-TABL-20MG` would stay inactive. Formulary status: Expanded candidate - validate local stock and product label.
- Isosorbide dinitrate — Tablet, 30 mg, Oral. Proposed code `ISOSORBIDEDI-TABL-30MG` would stay inactive. Formulary status: Expanded candidate - validate local stock and product label.

### Adult · Clopidogrel

- Clopidogrel — Tablet, 75 mg, Oral. Proposed code `CLOPIDOGREL-TABL-75MG` would stay inactive. Formulary status: Expanded candidate - validate local stock and product label.

### Adult · Atorvastatin

- Atorvastatin — Tablet, 10 mg, Oral. Proposed code `ATORVASTATIN-TABL-10MG` would stay inactive. Formulary status: Expanded candidate - validate local stock and product label.
- Atorvastatin — Tablet, 20 mg, Oral. Proposed code `ATORVASTATIN-TABL-20MG` would stay inactive. Formulary status: Expanded candidate - validate local stock and product label.
- Atorvastatin — Tablet, 40 mg, Oral. Proposed code `ATORVASTATIN-TABL-40MG` would stay inactive. Formulary status: Expanded candidate - validate local stock and product label.
- Atorvastatin — Tablet, 80 mg, Oral. Proposed code `ATORVASTATIN-TABL-80MG` would stay inactive. Formulary status: Expanded candidate - validate local stock and product label.

### Adult · Simvastatin

- Simvastatin — Tablet, 10 mg, Oral. Proposed code `SIMVASTATIN-TABL-10MG` would stay inactive. Formulary status: Expanded candidate - validate local stock and product label.
- Simvastatin — Tablet, 20 mg, Oral. Proposed code `SIMVASTATIN-TABL-20MG` would stay inactive. Formulary status: Expanded candidate - validate local stock and product label.
- Simvastatin — Tablet, 40 mg, Oral. Proposed code `SIMVASTATIN-TABL-40MG` would stay inactive. Formulary status: Expanded candidate - validate local stock and product label.

### Adult · Rosuvastatin

- Rosuvastatin — Tablet, 5 mg, Oral. Proposed code `ROSUVASTATIN-TABL-5MG` would stay inactive. Formulary status: Expanded candidate - validate local stock and product label.
- Rosuvastatin — Tablet, 10 mg, Oral. Proposed code `ROSUVASTATIN-TABL-10MG` would stay inactive. Formulary status: Expanded candidate - validate local stock and product label.
- Rosuvastatin — Tablet, 20 mg, Oral. Proposed code `ROSUVASTATIN-TABL-20MG` would stay inactive. Formulary status: Expanded candidate - validate local stock and product label.
- Rosuvastatin — Tablet, 40 mg, Oral. Proposed code `ROSUVASTATIN-TABL-40MG` would stay inactive. Formulary status: Expanded candidate - validate local stock and product label.

### Adult · Ezetimibe

- Ezetimibe — Tablet, 10 mg, Oral. Proposed code `EZETIMIBE-TABL-10MG` would stay inactive. Formulary status: Expanded candidate - validate local stock and product label.

### Adult · Enoxaparin

- Enoxaparin — Injection, Prefilled syringes, Subcutaneous. Not proposed for import. Uncertain or blank strength. Formulary status: Listed - verify core/complementary section. Safety flag: High-alert anticoagulant; protocol and monitoring required
- Enoxaparin — Injection, common 20 mg, Subcutaneous. Proposed code `ENOXAPARIN-INJE-COMMON20MG` would stay inactive. Formulary status: Listed - verify core/complementary section. Safety flag: High-alert anticoagulant; protocol and monitoring required.
- Enoxaparin — Injection, 40 mg, Subcutaneous. Proposed code `ENOXAPARIN-INJE-40MG` would stay inactive. Formulary status: Listed - verify core/complementary section. Safety flag: High-alert anticoagulant; protocol and monitoring required.
- Enoxaparin — Injection, 60 mg, Subcutaneous. Proposed code `ENOXAPARIN-INJE-60MG` would stay inactive. Formulary status: Listed - verify core/complementary section. Safety flag: High-alert anticoagulant; protocol and monitoring required.
- Enoxaparin — Injection, 80 mg, Subcutaneous. Proposed code `ENOXAPARIN-INJE-80MG` would stay inactive. Formulary status: Listed - verify core/complementary section. Safety flag: High-alert anticoagulant; protocol and monitoring required.
- Enoxaparin — Injection, 100 mg presentations, Subcutaneous. Proposed code `ENOXAPARIN-INJE-100MGPRESENTATIONS` would stay inactive. Uncertain or blank strength. Formulary status: Listed - verify core/complementary section. Safety flag: High-alert anticoagulant; protocol and monitoring required.

### Adult · Heparin sodium

- Heparin sodium — Injection, 1,000 units/mL, Intravenous or Subcutaneous. Proposed code `HEPARINSODIU-INJE-1000UNITSML` would stay inactive. Route could not be paired to one form. Formulary status: Listed - verify core/complementary section. Safety flag: High-alert anticoagulant; protocol and monitoring required.
- Heparin sodium — Injection, 5,000 units/mL, Intravenous or Subcutaneous. Proposed code `HEPARINSODIU-INJE-5000UNITSML` would stay inactive. Route could not be paired to one form. Formulary status: Listed - verify core/complementary section. Safety flag: High-alert anticoagulant; protocol and monitoring required.
- Heparin sodium — Injection, other concentration per product, Intravenous or Subcutaneous. Not proposed for import. Uncertain or blank strength. Route could not be paired to one form. Formulary status: Listed - verify core/complementary section. Safety flag: High-alert anticoagulant; protocol and monitoring required

### Adult · Protamine sulfate

- Protamine sulfate — Injection, 10 mg/mL, Intravenous. Proposed code `PROTAMINESUL-INJE-10MGML` would stay inactive. Formulary status: Expanded candidate - validate local stock and product label. Safety flag: High-alert reversal agent.

### Adult · Phytomenadione (vitamin K1)

- Phytomenadione (vitamin K1) — Injection, 1 mg/mL or 10 mg/mL, Intravenous or intramuscular. Proposed code `PHYTOMENADIO-INJE-1MGMLOR10MGML` would stay inactive. Route could not be paired to one form. Formulary status: Expanded candidate - validate local stock and product label.
- Phytomenadione (vitamin K1) — Tablet, 10 mg, Oral. Proposed code `PHYTOMENADIO-TABL-10MG` would stay inactive. Uncertain or blank strength. Formulary status: Expanded candidate - validate local stock and product label.

### Adult · Eplerenone

- Eplerenone — Tablet, 25 mg, Oral. Proposed code `EPLERENONE-TABL-25MG` would stay inactive. Formulary status: Listed - verify core/complementary section.
- Eplerenone — Tablet, 50 mg, Oral. Proposed code `EPLERENONE-TABL-50MG` would stay inactive. Formulary status: Listed - verify core/complementary section.

### Adult · Carvedilol

- Carvedilol — Tablet, 6.25 mg, Oral. Proposed code `CARVEDILOL-TABL-625MG` would stay inactive. Formulary status: Expanded candidate - validate local stock and product label.
- Carvedilol — Tablet, 12.5 mg, Oral. Proposed code `CARVEDILOL-TABL-125MG` would stay inactive. Formulary status: Expanded candidate - validate local stock and product label.
- Carvedilol — Tablet, 25 mg, Oral. Proposed code `CARVEDILOL-TABL-25MG` would stay inactive. Formulary status: Expanded candidate - validate local stock and product label.

### Adult · Metoprolol

- Metoprolol — Tablet, 25 mg, Oral. Proposed code `METOPROLOL-TABL-25MG` would stay inactive. Formulary status: Expanded candidate - validate local stock and product label.
- Metoprolol — Tablet, 50 mg, Oral. Proposed code `METOPROLOL-TABL-50MG` would stay inactive. Formulary status: Expanded candidate - validate local stock and product label.
- Metoprolol — Tablet, 100 mg, Oral. Proposed code `METOPROLOL-TABL-100MG` would stay inactive. Formulary status: Expanded candidate - validate local stock and product label.
- Metoprolol — Tablet, IV product where stocked, Oral. Not proposed for import. Uncertain or blank strength. Formulary status: Expanded candidate - validate local stock and product label

### Adult · Propranolol

- Propranolol — Tablet, 10 mg, Oral. Proposed code `PROPRANOLOL-TABL-10MG` would stay inactive. Formulary status: Expanded candidate - validate local stock and product label.
- Propranolol — Tablet, 20 mg, Oral. Proposed code `PROPRANOLOL-TABL-20MG` would stay inactive. Formulary status: Expanded candidate - validate local stock and product label.
- Propranolol — Tablet, 40 mg, Oral. Proposed code `PROPRANOLOL-TABL-40MG` would stay inactive. Formulary status: Expanded candidate - validate local stock and product label.
- Propranolol — Oral Liquid, product-specific, Oral. Not proposed for import. Uncertain or blank strength. Formulary status: Expanded candidate - validate local stock and product label

### Adult · Adenosine

- Adenosine — Injection, 3 mg/mL (2 mL vial), Intravenous. Proposed code `ADENOSINE-INJE-3MGML2MLVIAL` would stay inactive. Uncertain or blank strength. Formulary status: Expanded candidate - validate local stock and product label. Safety flag: High-alert vasoactive medicine.

### Adult · Apixaban

- Apixaban — Tablet, 2.5 mg, Oral. Proposed code `APIXABAN-TABL-25MG` would stay inactive. Formulary status: Expanded candidate - validate local stock and product label. Safety flag: High-alert anticoagulant; protocol and monitoring required.
- Apixaban — Tablet, 5 mg, Oral. Proposed code `APIXABAN-TABL-5MG` would stay inactive. Formulary status: Expanded candidate - validate local stock and product label. Safety flag: High-alert anticoagulant; protocol and monitoring required.

### Adult · Rivaroxaban

- Rivaroxaban — Tablet, 2.5 mg, Oral. Proposed code `RIVAROXABAN-TABL-25MG` would stay inactive. Formulary status: Expanded candidate - validate local stock and product label. Safety flag: High-alert anticoagulant; protocol and monitoring required.
- Rivaroxaban — Tablet, 10 mg, Oral. Proposed code `RIVAROXABAN-TABL-10MG` would stay inactive. Formulary status: Expanded candidate - validate local stock and product label. Safety flag: High-alert anticoagulant; protocol and monitoring required.
- Rivaroxaban — Tablet, 15 mg, Oral. Proposed code `RIVAROXABAN-TABL-15MG` would stay inactive. Formulary status: Expanded candidate - validate local stock and product label. Safety flag: High-alert anticoagulant; protocol and monitoring required.
- Rivaroxaban — Tablet, 20 mg, Oral. Proposed code `RIVAROXABAN-TABL-20MG` would stay inactive. Formulary status: Expanded candidate - validate local stock and product label. Safety flag: High-alert anticoagulant; protocol and monitoring required.

### Adult · Torasemide (torsemide)

- Torasemide (torsemide) — Tablet, 5 mg, Oral. Proposed code `TORASEMIDETO-TABL-5MG` would stay inactive. Formulary status: Expanded candidate - validate local stock and product label.
- Torasemide (torsemide) — Tablet, 10 mg, Oral. Proposed code `TORASEMIDETO-TABL-10MG` would stay inactive. Formulary status: Expanded candidate - validate local stock and product label.
- Torasemide (torsemide) — Injection, presentation verify product, Intravenous. Not proposed for import. Uncertain or blank strength. Formulary status: Expanded candidate - validate local stock and product label

### Adult · Mannitol

- Mannitol — Infusion, 10%, Intravenous. Proposed code `MANNITOL-INFU-10` would stay inactive. Formulary status: Listed - verify core/complementary section.
- Mannitol — Infusion, 20%, Intravenous. Proposed code `MANNITOL-INFU-20` would stay inactive. Formulary status: Listed - verify core/complementary section.

### Adult · Vildagliptin

- Vildagliptin — Tablet, 50 mg, Oral. Proposed code `VILDAGLIPTIN-TABL-50MG` would stay inactive. Formulary status: Listed - verify source presentation and status.

### Adult · Insulin detemir

- Insulin detemir — Injection, 100 units/mL cartridge, Subcutaneous. Proposed code `INSULINDETEM-INJE-100UNITSMLCARTRIDG` would stay inactive. Formulary status: Listed - verify source presentation and status. Safety flag: HIGH-ALERT; dose in units.

### Adult · Insulin glulisine

- Insulin glulisine — Injection, 100 units/mL vial / cartridge / pen, Subcutaneous. Proposed code `INSULINGLULI-INJE-100UNITSMLVIALCART` would stay inactive. Formulary status: Listed - verify source presentation and status. Safety flag: HIGH-ALERT; dose in units.

### Adult · Intermediate-acting insulin (NPH/isophane)

- Intermediate-acting insulin (NPH/isophane) — Injection, 100 units/mL vial, Subcutaneous. Proposed code `INTERMEDIATE-INJE-100UNITSMLVIAL` would stay inactive. Formulary status: Listed - verify source presentation and status. Safety flag: HIGH-ALERT; dose in units.

### Adult · Glucagon

- Glucagon — Injection, 1 mg kit, Intravenous or intramuscular. Proposed code `GLUCAGON-INJE-1MGKIT` would stay inactive. Route could not be paired to one form. Formulary status: Listed - verify source presentation and status. Safety flag: HIGH-ALERT emergency medicine.
- Glucagon — Injection, verify product presentation, Intravenous or intramuscular. Not proposed for import. Uncertain or blank strength. Route could not be paired to one form. Formulary status: Listed - verify source presentation and status. Safety flag: HIGH-ALERT emergency medicine

### Adult · Carbimazole

- Carbimazole — Tablet, 5 mg, Oral. Proposed code `CARBIMAZOLE-TABL-5MG` would stay inactive. Formulary status: Listed - verify source presentation and status.

### Adult · Propylthiouracil

- Propylthiouracil — Tablet, 50 mg, Oral. Proposed code `PROPYLTHIOUR-TABL-50MG` would stay inactive. Formulary status: Listed - verify source presentation and status.

### Adult · Levothyroxine

- Levothyroxine — Tablet, 50 mcg, Oral. Proposed code `LEVOTHYROXIN-TABL-50MCG` would stay inactive. Formulary status: Listed - verify source presentation and status.
- Levothyroxine — Tablet, 100 mcg, Oral. Proposed code `LEVOTHYROXIN-TABL-100MCG` would stay inactive. Formulary status: Listed - verify source presentation and status.

### Adult · Liothyronine

- Liothyronine — Tablet, 20 mcg, Oral. Proposed code `LIOTHYRONINE-TABL-20MCG` would stay inactive. Formulary status: Listed - verify source presentation and status. Safety flag: Specialist use.

### Adult · Lugol's solution

- Lugol's solution — Oral Liquid, Potassium iodide 100 mg/mL + iodine 50 mg/mL, Oral. Proposed code `LUGOLSSOLUTI-ORAL-POTASSIUMIODIDE100` would stay inactive. Formulary status: Listed - verify source presentation and status. Safety flag: Specialist / short-term use.

### Adult · Potassium iodide

- Potassium iodide — Tablet, 65 mg, Oral. Proposed code `POTASSIUMIOD-TABL-65MG` would stay inactive. Formulary status: Listed - verify source presentation and status. Safety flag: Specialist / indication-specific.
- Potassium iodide — Tablet, 130 mg, Oral. Proposed code `POTASSIUMIOD-TABL-130MG` would stay inactive. Formulary status: Listed - verify source presentation and status. Safety flag: Specialist / indication-specific.
- Potassium iodide — Oral Liquid, 65 mg/mL, Oral. Proposed code `POTASSIUMIOD-ORAL-65MGML` would stay inactive. Formulary status: Listed - verify source presentation and status. Safety flag: Specialist / indication-specific.

### Adult · Beclomethasone

- Beclomethasone — Inhaler, 100 mcg/dose, Inhaled. Proposed code `BECLOMETHASO-INHA-100MCGDOSE` would stay inactive. Formulary status: Listed - verify source presentation and status.
- Beclomethasone — Inhaler, 200 mcg/dose, Inhaled. Proposed code `BECLOMETHASO-INHA-200MCGDOSE` would stay inactive. Formulary status: Listed - verify source presentation and status.

### Adult · Theophylline

- Theophylline — Tablet, / modified-release product-specific, Oral. Not proposed for import. Uncertain or blank strength. Formulary status: Listed - verify source presentation and status

### Adult · Aminophylline

- Aminophylline — Injection, strength not stated, Intravenous. Not proposed for import. Uncertain or blank strength. Formulary status: Listed - verify source presentation and status. Safety flag: High-alert; therapeutic drug monitoring
- Aminophylline — Injection, concentration per product label, Intravenous. Not proposed for import. Uncertain or blank strength. Formulary status: Listed - verify source presentation and status. Safety flag: High-alert; therapeutic drug monitoring

### Adult · Chlorphenamine (chlorpheniramine)

- Chlorphenamine (chlorpheniramine) — Oral Liquid, 2 mg/5 mL, Oral. Existing code `CHLORPHENAMI-ORAL-2MG5ML` left unchanged. Formulary status: Listed - verify source presentation and status.
- Chlorphenamine (chlorpheniramine) — Injection, 10 mg/mL, Intravenous or intramuscular. Existing code `CHLORPHENAMI-INJE-10MGML` left unchanged. Route could not be paired to one form. Formulary status: Listed - verify source presentation and status.
- Chlorphenamine (chlorpheniramine) — Tablet, 4 mg, Oral. Proposed code `CHLORPHENAMI-TABL-4MG` would stay inactive. Formulary status: Listed - verify source presentation and status.

### Adult · Cetirizine

- Cetirizine — Tablet, 10 mg, Oral. Proposed code `CETIRIZINE-TABL-10MG` would stay inactive. Formulary status: Candidate / restricted - pharmacist approval required.
- Cetirizine — Oral Liquid, 5 mg/5 mL (validate stock), Oral. Proposed code `CETIRIZINE-ORAL-5MG5MLVALIDATESTOC` would stay inactive. Uncertain or blank strength. Formulary status: Candidate / restricted - pharmacist approval required.

### Adult · Methylprednisolone

- Methylprednisolone — Injection, presentations vary, Intravenous or intramuscular. Not proposed for import. Uncertain or blank strength. Route could not be paired to one form. Formulary status: Candidate / restricted - pharmacist approval required. Safety flag: Restricted/specialist; verify product
- Methylprednisolone — Tablet, presentations vary, Oral. Not proposed for import. Uncertain or blank strength. Formulary status: Candidate / restricted - pharmacist approval required. Safety flag: Restricted/specialist; verify product

### Adult · Pantoprazole

- Pantoprazole — Tablet, 20 mg, Oral. Proposed code `PANTOPRAZOLE-TABL-20MG` would stay inactive. Formulary status: Candidate - pharmacist approval and stock verification.
- Pantoprazole — Tablet, 40 mg, Oral. Proposed code `PANTOPRAZOLE-TABL-40MG` would stay inactive. Formulary status: Candidate - pharmacist approval and stock verification.
- Pantoprazole — Injection, 40 mg, Intravenous. Proposed code `PANTOPRAZOLE-INJE-40MG` would stay inactive. Formulary status: Candidate - pharmacist approval and stock verification.

### Adult · Ranitidine

- Ranitidine — Tablet, 150 mg, Oral. Proposed code `RANITIDINE-TABL-150MG` would stay inactive. Formulary status: National EML listed - verify exact status and stocked product.
- Ranitidine — Tablet, 300 mg, Oral. Proposed code `RANITIDINE-TABL-300MG` would stay inactive. Formulary status: National EML listed - verify exact status and stocked product.
- Ranitidine — Injection, 25 mg/mL - check current regulatory status/availability, Intravenous. Proposed code `RANITIDINE-INJE-25MGMLCHECKCURRENT` would stay inactive. Formulary status: National EML listed - verify exact status and stocked product.

### Adult · Magnesium trisilicate

- Magnesium trisilicate — Tablet, Mixture/tablet - exact stocked formulation required, Oral. Not proposed for import. Uncertain or blank strength. Formulary status: National EML listed - verify exact status and stocked product

### Adult · Hyoscine butylbromide

- Hyoscine butylbromide — Tablet, 10 mg, Oral. Proposed code `HYOSCINEBUTY-TABL-10MG` would stay inactive. Formulary status: National EML listed - verify exact status and stocked product.
- Hyoscine butylbromide — Injection, 20 mg/mL, Intravenous or intramuscular. Proposed code `HYOSCINEBUTY-INJE-20MGML` would stay inactive. Route could not be paired to one form. Formulary status: National EML listed - verify exact status and stocked product.

### Adult · Promethazine

- Promethazine — Tablet, 10 mg, Oral. Proposed code `PROMETHAZINE-TABL-10MG` would stay inactive. Formulary status: National EML listed - verify exact status and stocked product.
- Promethazine — Tablet, 25 mg, Oral. Proposed code `PROMETHAZINE-TABL-25MG` would stay inactive. Formulary status: National EML listed - verify exact status and stocked product.
- Promethazine — Oral Liquid, 5 mg/5 mL, Oral. Proposed code `PROMETHAZINE-ORAL-5MG5ML` would stay inactive. Formulary status: National EML listed - verify exact status and stocked product.
- Promethazine — Injection, 25 mg/mL, Intravenous or intramuscular. Proposed code `PROMETHAZINE-INJE-25MGML` would stay inactive. Route could not be paired to one form. Formulary status: National EML listed - verify exact status and stocked product.

### Adult · Cyclizine

- Cyclizine — Tablet, 25 mg, Oral. Proposed code `CYCLIZINE-TABL-25MG` would stay inactive. Formulary status: National EML listed - verify exact status and stocked product.
- Cyclizine — Tablet, 50 mg, Oral. Proposed code `CYCLIZINE-TABL-50MG` would stay inactive. Formulary status: National EML listed - verify exact status and stocked product.
- Cyclizine — Injection, 50 mg/mL, Intravenous or intramuscular. Proposed code `CYCLIZINE-INJE-50MGML` would stay inactive. Route could not be paired to one form. Formulary status: National EML listed - verify exact status and stocked product.

### Adult · Domperidone

- Domperidone — Tablet, 10 mg, Oral. Proposed code `DOMPERIDONE-TABL-10MG` would stay inactive. Formulary status: National EML listed - verify exact status and stocked product.
- Domperidone — Oral Liquid, product-specific, Oral. Not proposed for import. Uncertain or blank strength. Formulary status: National EML listed - verify exact status and stocked product

### Adult · Liquid paraffin

- Liquid paraffin — Oral Liquid, strength not stated, Oral. Not proposed for import. Uncertain or blank strength. Formulary status: National EML listed - verify exact status and stocked product
- Liquid paraffin — Oral Liquid, concentration/grade per product label, Oral. Not proposed for import. Uncertain or blank strength. Formulary status: National EML listed - verify exact status and stocked product

### Adult · Senna

- Senna — Tablet, 7.5 mg sennosides, Oral. Proposed code `SENNA-TABL-75MGSENNOSIDES` would stay inactive. Formulary status: National EML listed - verify exact status and stocked product.
- Senna — Oral Liquid, 7.5 mg/5 mL, Oral. Proposed code `SENNA-ORAL-75MG5ML` would stay inactive. Formulary status: National EML listed - verify exact status and stocked product.

### Adult · Docusate sodium

- Docusate sodium — Capsule, 100 mg, Oral. Proposed code `DOCUSATESODI-CAPS-100MG` would stay inactive. Formulary status: National EML listed - verify exact status and stocked product.
- Docusate sodium — Oral Liquid, 50 mg/5 mL, Oral. Proposed code `DOCUSATESODI-ORAL-50MG5ML` would stay inactive. Formulary status: National EML listed - verify exact status and stocked product.

### Adult · Oral rehydration salts (low osmolarity)

- Oral rehydration salts (low osmolarity) — Oral Liquid, Powder sachets to prepare 200 mL, Oral. Proposed code `ORALREHYDRAT-ORAL-POWDERSACHETSTOPRE` would stay inactive. Formulary status: National EML listed - verify exact status and stocked product.
- Oral rehydration salts (low osmolarity) — Oral Liquid, 500 mL, Oral. Proposed code `ORALREHYDRAT-ORAL-500ML` would stay inactive. Formulary status: National EML listed - verify exact status and stocked product.
- Oral rehydration salts (low osmolarity) — Oral Liquid, 1 L, Oral. Proposed code `ORALREHYDRAT-ORAL-1L` would stay inactive. Formulary status: National EML listed - verify exact status and stocked product.
- Oral rehydration salts (low osmolarity) — Oral Liquid, WHO low-osmolarity formula, Oral. Not proposed for import. Uncertain or blank strength. Formulary status: National EML listed - verify exact status and stocked product

### Adult · Zinc sulfate

- Zinc sulfate — Tablet, 20 mg elemental zinc dispersible tablet, Oral. Proposed code `ZINCSULFATE-TABL-20MGELEMENTALZINCD` would stay inactive. Formulary status: National EML listed - verify exact status and stocked product.
- Zinc sulfate — Oral Liquid, 20 mg elemental zinc dispersible tablet, Oral. Proposed code `ZINCSULFATE-ORAL-20MGELEMENTALZINCD` would stay inactive. Formulary status: National EML listed - verify exact status and stocked product.
- Zinc sulfate — Tablet, product-specific salt strength, Oral. Not proposed for import. Uncertain or blank strength. Formulary status: National EML listed - verify exact status and stocked product

### Adult · Loperamide

- Loperamide — Capsule, 2 mg, Oral. Proposed code `LOPERAMIDE-CAPS-2MG` would stay inactive. Formulary status: Candidate - pharmacist approval and stock verification.
- Loperamide — Tablet, 2 mg, Oral. Proposed code `LOPERAMIDE-TABL-2MG` would stay inactive. Formulary status: Candidate - pharmacist approval and stock verification.

### Adult · Calcium gluconate

- Calcium gluconate — Injection, 100 mg/mL in 10 mL ampoule, Intravenous. Proposed code `CALCIUMGLUCO-INJE-100MGMLIN10MLAMPOU` would stay inactive. Formulary status: National EML listed - verify exact status and stocked product.

### Adult · Sodium bicarbonate

- Sodium bicarbonate — Injection, 8.4% and other product strengths, Intravenous. Proposed code `SODIUMBICARB-INJE-84ANDOTHERPRODUCTS` would stay inactive. Formulary status: National EML listed - verify exact status and stocked product.
- Sodium bicarbonate — Injection, verify label, Intravenous. Not proposed for import. Uncertain or blank strength. Formulary status: National EML listed - verify exact status and stocked product

### Adult · Ferrous salts (elemental iron)

- Ferrous salts (elemental iron) — Tablet, equivalent to 60 mg elemental iron, Oral. Proposed code `FERROUSSALTS-TABL-EQUIVALENTTO60MGEL` would stay inactive. Formulary status: Listed or candidate - verify exact product.
- Ferrous salts (elemental iron) — Oral Liquid, equivalent to 25 mg iron/mL, Oral. Proposed code `FERROUSSALTS-ORAL-EQUIVALENTTO25MGIR` would stay inactive. Formulary status: Listed or candidate - verify exact product.

### Adult · Folic acid

- Folic acid — Tablet, 400 mcg, Oral. Proposed code `FOLICACID-TABL-400MCG` would stay inactive. Formulary status: Listed or candidate - verify exact product.
- Folic acid — Tablet, 1 mg, Oral. Proposed code `FOLICACID-TABL-1MG` would stay inactive. Formulary status: Listed or candidate - verify exact product.
- Folic acid — Tablet, 5 mg, Oral. Proposed code `FOLICACID-TABL-5MG` would stay inactive. Formulary status: Listed or candidate - verify exact product.
- Folic acid — Injection, 5 mg/mL, Intravenous or intramuscular. Proposed code `FOLICACID-INJE-5MGML` would stay inactive. Route could not be paired to one form. Formulary status: Listed or candidate - verify exact product.

### Adult · Hydroxocobalamin (vitamin B12)

- Hydroxocobalamin (vitamin B12) — Injection, 1 mg in 1 mL ampoule, Intramuscular. Proposed code `HYDROXOCOBAL-INJE-1MGIN1MLAMPOULE` would stay inactive. Formulary status: Listed or candidate - verify exact product.

### Adult · Thiamine (vitamin B1)

- Thiamine (vitamin B1) — Capsule, 50 mg, Oral. Proposed code `THIAMINEVITA-CAPS-50MG` would stay inactive. Formulary status: Listed or candidate - verify exact product.
- Thiamine (vitamin B1) — Tablet, 50 mg, Oral. Proposed code `THIAMINEVITA-TABL-50MG` would stay inactive. Formulary status: Listed or candidate - verify exact product.
- Thiamine (vitamin B1) — Tablet, 100 mg, Oral. Proposed code `THIAMINEVITA-TABL-100MG` would stay inactive. Formulary status: Listed or candidate - verify exact product.
- Thiamine (vitamin B1) — Injection, 100 mg/mL, Intravenous or intramuscular. Proposed code `THIAMINEVITA-INJE-100MGML` would stay inactive. Route could not be paired to one form. Formulary status: Listed or candidate - verify exact product.

### Adult · Ascorbic acid (vitamin C)

- Ascorbic acid (vitamin C) — Tablet, 50 mg, Oral. Proposed code `ASCORBICACID-TABL-50MG` would stay inactive. Formulary status: Listed or candidate - verify exact product.
- Ascorbic acid (vitamin C) — Tablet, 100 mg, Oral. Proposed code `ASCORBICACID-TABL-100MG` would stay inactive. Formulary status: Listed or candidate - verify exact product.

### Adult · Retinol (vitamin A)

- Retinol (vitamin A) — Capsule, 100,000 IU, Oral. Proposed code `RETINOLVITAM-CAPS-100000IU` would stay inactive. Formulary status: Listed or candidate - verify exact product.
- Retinol (vitamin A) — Capsule, 200,000 IU, Oral. Proposed code `RETINOLVITAM-CAPS-200000IU` would stay inactive. Formulary status: Listed or candidate - verify exact product.
- Retinol (vitamin A) — Capsule, other presentations per programme, Oral. Not proposed for import. Uncertain or blank strength. Formulary status: Listed or candidate - verify exact product

### Adult · Erythropoietin

- Erythropoietin — Injection, Pre-filled syringes, Subcutaneous or Intravenous. Not proposed for import. Uncertain or blank strength. Route could not be paired to one form. Formulary status: Listed or candidate - verify exact product. Safety flag: High-alert biologic; specialist monitoring
- Erythropoietin — Injection, multiple strengths 1,000-40,000 IU (confirm exact stocked SKU), Subcutaneous or Intravenous. Proposed code `ERYTHROPOIET-INJE-MULTIPLESTRENGTHS1` would stay inactive. Uncertain or blank strength. Route could not be paired to one form. Formulary status: Listed or candidate - verify exact product. Safety flag: High-alert biologic; specialist monitoring.

### Adult · Iron sucrose

- Iron sucrose — Injection, 20 mg/mL (common presentation, Intravenous. Proposed code `IRONSUCROSE-INJE-20MGMLCOMMONPRESEN` would stay inactive. Uncertain or blank strength. Formulary status: Listed or candidate - verify exact product. Safety flag: High-alert infusion; monitor reaction.
- Iron sucrose — Injection, verify label), Intravenous. Not proposed for import. Uncertain or blank strength. Formulary status: Listed or candidate - verify exact product. Safety flag: High-alert infusion; monitor reaction

### Adult · Iron dextran

- Iron dextran — Injection, strength not stated, Intravenous or intramuscular. Not proposed for import. Uncertain or blank strength. Route could not be paired to one form. Formulary status: Listed or candidate - verify exact product. Safety flag: High-alert infusion; monitor reaction
- Iron dextran — Injection, strength and test-dose requirements per product label, Intravenous or intramuscular. Not proposed for import. Uncertain or blank strength. Route could not be paired to one form. Formulary status: Listed or candidate - verify exact product. Safety flag: High-alert infusion; monitor reaction

### Adult · Albumin human

- Albumin human — Infusion, 5%, Intravenous. Proposed code `ALBUMINHUMAN-INFU-5` would stay inactive. Formulary status: EML/restricted - pharmacy and specialist approval.
- Albumin human — Infusion, 20%, Intravenous. Proposed code `ALBUMINHUMAN-INFU-20` would stay inactive. Formulary status: EML/restricted - pharmacy and specialist approval.
- Albumin human — Infusion, 25% solutions - configure actual licensed product, Intravenous. Not proposed for import. Uncertain or blank strength. Formulary status: EML/restricted - pharmacy and specialist approval

### Adult · Coagulation factor VIII

- Coagulation factor VIII — Injection, Vials labelled in IU, Intravenous. Not proposed for import. Uncertain or blank strength. Formulary status: EML/restricted - pharmacy and specialist approval. Safety flag: Specialist; cold-chain and lot tracking
- Coagulation factor VIII — Injection, exact strengths product-specific, Intravenous. Not proposed for import. Uncertain or blank strength. Formulary status: EML/restricted - pharmacy and specialist approval. Safety flag: Specialist; cold-chain and lot tracking

### Adult · Coagulation factor IX

- Coagulation factor IX — Injection, 500 IU/vial, Intravenous. Proposed code `COAGULATIONF-INJE-500IUVIAL` would stay inactive. Formulary status: EML/restricted - pharmacy and specialist approval. Safety flag: Specialist; cold-chain and lot tracking.
- Coagulation factor IX — Injection, 1,000 IU/vial, Intravenous. Proposed code `COAGULATIONF-INJE-1000IUVIAL` would stay inactive. Formulary status: EML/restricted - pharmacy and specialist approval. Safety flag: Specialist; cold-chain and lot tracking.

### Adult · Cryoprecipitate

- Cryoprecipitate — Unspecified, Blood-bank product, Intravenous. Not proposed for import. Uncertain or blank strength. Formulary status: EML/restricted - pharmacy and specialist approval
- Cryoprecipitate — Unspecified, unit/pool quantity defined by blood bank, Intravenous. Not proposed for import. Uncertain or blank strength. Formulary status: EML/restricted - pharmacy and specialist approval

### Adult · Fresh frozen plasma

- Fresh frozen plasma — Unspecified, Blood-bank unit product, Intravenous. Not proposed for import. Uncertain or blank strength. Formulary status: EML/restricted - pharmacy and specialist approval

### Adult · Packed red blood cells

- Packed red blood cells — Unspecified, Blood-bank unit product, Intravenous. Not proposed for import. Uncertain or blank strength. Formulary status: EML/restricted - pharmacy and specialist approval

### Adult · Naloxone

- Naloxone — Injection, 0.4 mg/mL, Intravenous or intramuscular. Proposed code `NALOXONE-INJE-04MGML` would stay inactive. Route could not be paired to one form. Formulary status: Listed or candidate - verify exact product.

### Adult · Pralidoxime

- Pralidoxime — Injection, strength not stated, Intravenous or intramuscular. Not proposed for import. Uncertain or blank strength. Route could not be paired to one form. Formulary status: Listed or candidate - verify exact product
- Pralidoxime — Injection, product strength to verify, Intravenous or intramuscular. Not proposed for import. Uncertain or blank strength. Route could not be paired to one form. Formulary status: Listed or candidate - verify exact product

### Adult · Dimercaprol

- Dimercaprol — Injection, strength not stated, Intramuscular. Not proposed for import. Uncertain or blank strength. Formulary status: Listed or candidate - verify exact product. Safety flag: Specialist toxicology
- Dimercaprol — Injection, product presentation verify, Intramuscular. Not proposed for import. Uncertain or blank strength. Formulary status: Listed or candidate - verify exact product. Safety flag: Specialist toxicology

### Adult · Succimer (DMSA)

- Succimer (DMSA) — Capsule, 100 mg (common product, Oral. Proposed code `SUCCIMERDMSA-CAPS-100MGCOMMONPRODUCT` would stay inactive. Formulary status: Listed or candidate - verify exact product. Safety flag: Specialist toxicology.
- Succimer (DMSA) — Capsule, verify local stock), Oral. Not proposed for import. Uncertain or blank strength. Formulary status: Listed or candidate - verify exact product. Safety flag: Specialist toxicology

### Adult · Deferoxamine

- Deferoxamine — Injection, 500 mg vial (verify stock), Intravenous or intramuscular. Proposed code `DEFEROXAMINE-INJE-500MGVIALVERIFYSTO` would stay inactive. Uncertain or blank strength. Route could not be paired to one form. Formulary status: Listed or candidate - verify exact product. Safety flag: Specialist toxicology.

### Adult · Carbetocin

- Carbetocin — Injection, Heat-stable injection 100 mcg/mL, Intravenous or intramuscular. Proposed code `CARBETOCIN-INJE-HEATSTABLEINJECTIO` would stay inactive. Route could not be paired to one form. Formulary status: Restricted / specialist; approval required. Safety flag: Specialist obstetric protocol.

### Adult · Tetanus toxoid

- Tetanus toxoid — Injection, ampoules and multidose vials, Intramuscular. Not proposed for import. Uncertain or blank strength. Safety flag: Vaccine; lot/batch/expiry/cold-chain and dose-series tracking
- Tetanus toxoid — Injection, record manufacturer, antigen potency, vial doses and cold-chain label, Intramuscular. Not proposed for import. Uncertain or blank strength. Safety flag: Vaccine; lot/batch/expiry/cold-chain and dose-series tracking

### Adult · Tetanus-containing vaccine (Td/TT/Tdap per programme)

- Tetanus-containing vaccine (Td/TT/Tdap per programme) — Injection, Product-specific antigen content and vial/pack size, Intramuscular. Not proposed for import. Uncertain or blank strength

### Adult · Anti-tetanus serum

- Anti-tetanus serum — Injection, 1,500 IU, Intravenous or intramuscular. Proposed code `ANTITETANUSS-INJE-1500IU` would stay inactive. Route could not be paired to one form.
- Anti-tetanus serum — Injection, 10,000 IU per vial, Intravenous or intramuscular. Proposed code `ANTITETANUSS-INJE-10000IUPERVIAL` would stay inactive. Route could not be paired to one form.

### Adult · Anti-tetanus immunoglobulin (TIG)

- Anti-tetanus immunoglobulin (TIG) — Injection, adult product-specific, Intramuscular. Not proposed for import. Uncertain or blank strength

### Adult · Anti-rabies immunoglobulin

- Anti-rabies immunoglobulin — Injection, verify exact brand/pack, Intramuscular. Not proposed for import. Uncertain or blank strength

### Adult · Rabies vaccine

- Rabies vaccine — Injection, Lyophilised, Intramuscular. Not proposed for import. Uncertain or blank strength. Safety flag: Vaccine; lot/batch/expiry/cold-chain
- Rabies vaccine — Injection, potency/product-specific (2.5 IU/mL presentation in national list), Intramuscular. Proposed code `RABIESVACCIN-INJE-POTENCYPRODUCTSPEC` would stay inactive. Safety flag: Vaccine; lot/batch/expiry/cold-chain.

### Adult · Anti-snake venom

- Anti-snake venom — Injection, manufacturer-specific, Intravenous. Not proposed for import. Uncertain or blank strength

### Adult · BCG vaccine

- BCG vaccine — Injection, Lyophilised 10-dose / 20-dose vial with diluent. Proposed code `BCGVACCINE-INJE-LYOPHILISED10DOSE2` would stay inactive. Safety flag: Vaccine; reconstitution and multidose-vial discard controls.

### Adult · Cholera vaccine

- Cholera vaccine — Oral Liquid, single-dose vial, Oral. Not proposed for import. Uncertain or blank strength. Safety flag: Vaccine; cold-chain

### Adult · Pentavalent DPT-HepB-Hib vaccine

- Pentavalent DPT-HepB-Hib vaccine — Injection, Liquid injection 10-dose vial, Intramuscular. Proposed code `PENTAVALENTD-INJE-LIQUIDINJECTION10D` would stay inactive. Safety flag: Vaccine; cold-chain and lot tracking.

### Adult · Haemophilus influenzae type b vaccine

- Haemophilus influenzae type b vaccine — Injection, Liquid, Intramuscular. Not proposed for import. Uncertain or blank strength. Safety flag: Vaccine; cold-chain
- Haemophilus influenzae type b vaccine — Injection, commonly 10-dose vial per NEML, Intramuscular. Not proposed for import. Safety flag: Vaccine; cold-chain

### Adult · HPV vaccine

- HPV vaccine — Injection, Liquid, Intramuscular. Not proposed for import. Uncertain or blank strength. Safety flag: Vaccine; cold-chain
- HPV vaccine — Injection, vial presentation per programme, Intramuscular. Not proposed for import. Uncertain or blank strength. Safety flag: Vaccine; cold-chain

### Adult · Measles vaccine

- Measles vaccine — Injection, Lyophilised injection 10-dose vial, Subcutaneous. Proposed code `MEASLESVACCI-INJE-LYOPHILISEDINJECTI` would stay inactive. Safety flag: Vaccine; reconstitution and discard tracking.

### Adult · Polio vaccine (OPV/IPV)

- Polio vaccine (OPV/IPV) — Oral Liquid, OPV 20-dose vial, Oral. Proposed code `POLIOVACCINE-ORAL-OPV20DOSEVIAL` would stay inactive. Uncertain or blank strength. Route could not be paired to one form. Safety flag: Vaccine; cold-chain.
- Polio vaccine (OPV/IPV) — Unspecified, Other forms listed without separate strengths: Oral liquid;, Oral or Intramuscular. Not proposed for import. Uncertain or blank strength. Route could not be paired to one form. Safety flag: Vaccine; cold-chain
- Polio vaccine (OPV/IPV) — Oral Liquid, IPV 5-dose / 10-dose vial, Oral. Proposed code `POLIOVACCINE-ORAL-IPV5DOSE10DOSEVIAL` would stay inactive. Uncertain or blank strength. Route could not be paired to one form. Safety flag: Vaccine; cold-chain.

### Adult · Pneumococcal conjugate vaccine

- Pneumococcal conjugate vaccine — Injection, Liquid injection 2-dose / 4-dose vial (child EML), Intramuscular. Proposed code `PNEUMOCOCCAL-INJE-LIQUIDINJECTION2DO` would stay inactive. Safety flag: Vaccine; cold-chain.
- Pneumococcal conjugate vaccine — Injection, other stock presentation per product, Intramuscular. Not proposed for import. Uncertain or blank strength. Safety flag: Vaccine; cold-chain

### Adult · Rotavirus vaccine

- Rotavirus vaccine — Oral Liquid, Oral 5-dose vial, Oral. Proposed code `ROTAVIRUSVAC-ORAL-ORAL5DOSEVIAL` would stay inactive. Safety flag: Vaccine; cold-chain.

### Adult · Yellow fever vaccine

- Yellow fever vaccine — Injection, Lyophilised injection 10-dose vial, Subcutaneous. Proposed code `YELLOWFEVERV-INJE-LYOPHILISEDINJECTI` would stay inactive. Safety flag: Vaccine; reconstitution and cold-chain.

### Adult · Meningococcal vaccine

- Meningococcal vaccine — Injection, Lyophilised injection 10-dose vial, Intramuscular or Subcutaneous. Proposed code `MENINGOCOCCA-INJE-LYOPHILISEDINJECTI` would stay inactive. Route could not be paired to one form. Safety flag: Vaccine; cold-chain.

### Adult · Typhoid vaccine

- Typhoid vaccine — Injection, Injectable 25 mcg/0.5 mL, Intramuscular. Proposed code `TYPHOIDVACCI-INJE-INJECTABLE25MCG05M` would stay inactive. Uncertain or blank strength. Route could not be paired to one form. Safety flag: Vaccine; verify exact product.
- Typhoid vaccine — Unspecified, Other forms listed without separate strengths: Injection; capsule, Intramuscular or Oral. Not proposed for import. Uncertain or blank strength. Route could not be paired to one form. Safety flag: Vaccine; verify exact product
- Typhoid vaccine — Capsule, presentation also listed, Oral. Not proposed for import. Uncertain or blank strength. Safety flag: Vaccine; verify exact product

### Adult · Hepatitis B immunoglobulin

- Hepatitis B immunoglobulin — Injection, adult product-specific, Intramuscular. Not proposed for import. Uncertain or blank strength

### Adult · Phenobarbital

- Phenobarbital — Tablet, 15 mg, Oral. Proposed code `PHENOBARBITA-TABL-15MG` would stay inactive. Safety flag: Controlled / high-alert; therapeutic monitoring.
- Phenobarbital — Tablet, 30 mg, Oral. Proposed code `PHENOBARBITA-TABL-30MG` would stay inactive. Safety flag: Controlled / high-alert; therapeutic monitoring.
- Phenobarbital — Tablet, 60 mg, Oral. Proposed code `PHENOBARBITA-TABL-60MG` would stay inactive. Safety flag: Controlled / high-alert; therapeutic monitoring.
- Phenobarbital — Tablet, 100 mg, Oral. Proposed code `PHENOBARBITA-TABL-100MG` would stay inactive. Safety flag: Controlled / high-alert; therapeutic monitoring.
- Phenobarbital — Injection, product-specific, Intravenous or intramuscular. Not proposed for import. Uncertain or blank strength. Route could not be paired to one form. Safety flag: Controlled / high-alert; therapeutic monitoring

### Adult · Phenytoin

- Phenytoin — Capsule, 100 mg, Oral. Proposed code `PHENYTOIN-CAPS-100MG` would stay inactive. Safety flag: High-alert; narrow therapeutic index.
- Phenytoin — Injection, 50 mg/mL, Intravenous. Proposed code `PHENYTOIN-INJE-50MGML` would stay inactive. Safety flag: High-alert; narrow therapeutic index.
- Phenytoin — Oral Liquid, product-specific, Oral. Not proposed for import. Uncertain or blank strength. Safety flag: High-alert; narrow therapeutic index

### Adult · Ethosuximide

- Ethosuximide — Capsule, 250 mg, Oral. Proposed code `ETHOSUXIMIDE-CAPS-250MG` would stay inactive. Safety flag: Specialist.
- Ethosuximide — Oral Liquid, 250 mg/5 mL, Oral. Proposed code `ETHOSUXIMIDE-ORAL-250MG5ML` would stay inactive. Safety flag: Specialist.

### Adult · Lamotrigine

- Lamotrigine — Tablet, 25 mg, Oral. Proposed code `LAMOTRIGINE-TABL-25MG` would stay inactive. Formulary status: Expanded candidate - pharmacy approval. Safety flag: Specialist; titration and rash alert.
- Lamotrigine — Tablet, 50 mg, Oral. Proposed code `LAMOTRIGINE-TABL-50MG` would stay inactive. Formulary status: Expanded candidate - pharmacy approval. Safety flag: Specialist; titration and rash alert.
- Lamotrigine — Tablet, 100 mg, Oral. Proposed code `LAMOTRIGINE-TABL-100MG` would stay inactive. Formulary status: Expanded candidate - pharmacy approval. Safety flag: Specialist; titration and rash alert.
- Lamotrigine — Tablet, 200 mg, Oral. Proposed code `LAMOTRIGINE-TABL-200MG` would stay inactive. Formulary status: Expanded candidate - pharmacy approval. Safety flag: Specialist; titration and rash alert.

### Adult · Sertraline

- Sertraline — Tablet, 25 mg, Oral. Proposed code `SERTRALINE-TABL-25MG` would stay inactive. Formulary status: Expanded candidate - pharmacy approval.
- Sertraline — Tablet, 50 mg, Oral. Proposed code `SERTRALINE-TABL-50MG` would stay inactive. Formulary status: Expanded candidate - pharmacy approval.
- Sertraline — Tablet, 100 mg, Oral. Proposed code `SERTRALINE-TABL-100MG` would stay inactive. Formulary status: Expanded candidate - pharmacy approval.

### Adult · Biperiden

- Biperiden — Injection, 5 mg/mL (product-specific), Intravenous or intramuscular. Proposed code `BIPERIDEN-INJE-5MGMLPRODUCTSPECIF` would stay inactive. Route could not be paired to one form.

### Adult · Levodopa + carbidopa

- Levodopa + carbidopa — Tablet, 100/25 mg, Oral. Proposed code `LEVODOPACARB-TABL-10025MG` would stay inactive. Formulary status: Expanded candidate - pharmacy approval. Safety flag: Specialist; timing/interaction alerts.
- Levodopa + carbidopa — Tablet, 250/25 mg (verify stocked products), Oral. Proposed code `LEVODOPACARB-TABL-25025MGVERIFYSTOCK` would stay inactive. Uncertain or blank strength. Formulary status: Expanded candidate - pharmacy approval. Safety flag: Specialist; timing/interaction alerts.

### Adult · Donepezil

- Donepezil — Tablet, 5 mg, Oral. Proposed code `DONEPEZIL-TABL-5MG` would stay inactive. Safety flag: Specialist.

### Adult · Pregabalin

- Pregabalin — Capsule, 25 mg, Oral. Proposed code `PREGABALIN-CAPS-25MG` would stay inactive. Formulary status: Expanded candidate - pharmacy approval.
- Pregabalin — Capsule, 75 mg, Oral. Proposed code `PREGABALIN-CAPS-75MG` would stay inactive. Formulary status: Expanded candidate - pharmacy approval.
- Pregabalin — Capsule, 150 mg, Oral. Proposed code `PREGABALIN-CAPS-150MG` would stay inactive. Formulary status: Expanded candidate - pharmacy approval.
- Pregabalin — Capsule, 300 mg, Oral. Proposed code `PREGABALIN-CAPS-300MG` would stay inactive. Formulary status: Expanded candidate - pharmacy approval.

### Adult · Gabapentin

- Gabapentin — Capsule, 100 mg, Oral. Proposed code `GABAPENTIN-CAPS-100MG` would stay inactive. Formulary status: Expanded candidate - pharmacy approval.
- Gabapentin — Capsule, 300 mg, Oral. Proposed code `GABAPENTIN-CAPS-300MG` would stay inactive. Formulary status: Expanded candidate - pharmacy approval.
- Gabapentin — Capsule, 400 mg, Oral. Proposed code `GABAPENTIN-CAPS-400MG` would stay inactive. Formulary status: Expanded candidate - pharmacy approval.
- Gabapentin — Tablet, 600 mg, Oral. Proposed code `GABAPENTIN-TABL-600MG` would stay inactive. Formulary status: Expanded candidate - pharmacy approval.

### Adult · Diclofenac

- Diclofenac — Tablet, 25 mg, Oral. Proposed code `DICLOFENAC-TABL-25MG` would stay inactive. Formulary status: Expanded candidate - pharmacy approval.
- Diclofenac — Tablet, 50 mg, Oral. Proposed code `DICLOFENAC-TABL-50MG` would stay inactive. Formulary status: Expanded candidate - pharmacy approval.
- Diclofenac — Injection, 25 mg/mL, Intramuscular. Proposed code `DICLOFENAC-INJE-25MGML` would stay inactive. Formulary status: Expanded candidate - pharmacy approval.
- Diclofenac — Injection, gel 1%, Intramuscular. Proposed code `DICLOFENAC-INJE-GEL1` would stay inactive. Formulary status: Expanded candidate - pharmacy approval.
- Diclofenac — Suppository, per product, Rectal. Not proposed for import. Uncertain or blank strength. Formulary status: Expanded candidate - pharmacy approval

### Adult · Celecoxib

- Celecoxib — Capsule, 100 mg, Oral. Proposed code `CELECOXIB-CAPS-100MG` would stay inactive. Formulary status: Expanded candidate - pharmacy approval.
- Celecoxib — Capsule, 200 mg, Oral. Proposed code `CELECOXIB-CAPS-200MG` would stay inactive. Formulary status: Expanded candidate - pharmacy approval.

### Adult · Febuxostat

- Febuxostat — Tablet, 40 mg, Oral. Proposed code `FEBUXOSTAT-TABL-40MG` would stay inactive. Safety flag: Specialist / cardiovascular review.
- Febuxostat — Tablet, 80 mg, Oral. Proposed code `FEBUXOSTAT-TABL-80MG` would stay inactive. Safety flag: Specialist / cardiovascular review.

### Adult · Colchicine

- Colchicine — Tablet, 0.5 mg, Oral. Proposed code `COLCHICINE-TABL-05MG` would stay inactive. Formulary status: Expanded candidate - pharmacy approval.
- Colchicine — Tablet, 1 mg depending on product, Oral. Proposed code `COLCHICINE-TABL-1MGDEPENDINGONPROD` would stay inactive. Formulary status: Expanded candidate - pharmacy approval.

### Adult · Fentanyl

- Fentanyl — Injection, 25 mcg/mL, Intravenous. Proposed code `FENTANYL-INJE-25MCGML` would stay inactive. Safety flag: Controlled; high-alert opioid.
- Fentanyl — Injection, 50 mcg/mL, Intravenous. Proposed code `FENTANYL-INJE-50MCGML` would stay inactive. Safety flag: Controlled; high-alert opioid.
- Fentanyl — Injection, patches 12 mcg/h, Intravenous. Proposed code `FENTANYL-INJE-PATCHES12MCGH` would stay inactive. Safety flag: Controlled; high-alert opioid.
- Fentanyl — Injection, 25 mcg/h, Intravenous. Proposed code `FENTANYL-INJE-25MCGH` would stay inactive. Safety flag: Controlled; high-alert opioid.
- Fentanyl — Injection, 75 mcg/h, Intravenous. Proposed code `FENTANYL-INJE-75MCGH` would stay inactive. Safety flag: Controlled; high-alert opioid.

### Adult · Pethidine

- Pethidine — Injection, 50 mg/mL, Intravenous or intramuscular. Proposed code `PETHIDINE-INJE-50MGML` would stay inactive. Route could not be paired to one form. Safety flag: Controlled; high-alert opioid.

### Adult · Pentazocine

- Pentazocine — Injection, 30 mg/mL, Intravenous or intramuscular. Proposed code `PENTAZOCINE-INJE-30MGML` would stay inactive. Route could not be paired to one form.

### Adult · Dihydrocodeine

- Dihydrocodeine — Injection, 50 mg/mL, Intravenous or intramuscular. Proposed code `DIHYDROCODEI-INJE-50MGML` would stay inactive. Route could not be paired to one form.

### Adult · Chloramphenicol (ophthalmic)

- Chloramphenicol (ophthalmic) — Ointment, Eye ointment, Topical. Not proposed for import. Uncertain or blank strength
- Chloramphenicol (ophthalmic) — Ointment, strength as marketed product, Topical. Not proposed for import. Uncertain or blank strength

### Adult · Prilocaine

- Prilocaine — Cream, Topical/injection formulation, Topical. Not proposed for import. Uncertain or blank strength. Formulary status: Candidate/restricted - verify product and facility stock

### Adult · Mupirocin

- Mupirocin — Ointment, 2%, Topical. Proposed code `MUPIROCIN-OINT-2` would stay inactive. Formulary status: Candidate/restricted - verify product and facility stock.

### Adult · Ketoconazole

- Ketoconazole — Cream, 2%, Topical. Proposed code `KETOCONAZOLE-CREA-2` would stay inactive. Formulary status: Candidate/restricted - verify product and facility stock.
- Ketoconazole — Cream, shampoo 2%, Topical. Proposed code `KETOCONAZOLE-CREA-SHAMPOO2` would stay inactive. Formulary status: Candidate/restricted - verify product and facility stock.
- Ketoconazole — Tablet, 200 mg where registered/approved, Oral. Proposed code `KETOCONAZOLE-TABL-200MGWHEREREGISTER` would stay inactive. Formulary status: Candidate/restricted - verify product and facility stock.

### Adult · Methotrexate

- Methotrexate — Tablet, 2.5 mg, Oral. Proposed code `METHOTREXATE-TABL-25MG` would stay inactive. Formulary status: Restricted / oncology / specialist-only; do not activate without service approval. Safety flag: Cytotoxic; specialist-only; weekly-vs-daily safety alert.
- Methotrexate — Injection, 25 mg/mL (product-specific), Subcutaneous or Intramuscular. Proposed code `METHOTREXATE-INJE-25MGMLPRODUCTSPECI` would stay inactive. Route could not be paired to one form. Formulary status: Restricted / oncology / specialist-only; do not activate without service approval. Safety flag: Cytotoxic; specialist-only; weekly-vs-daily safety alert.

### Adult · Cyclophosphamide

- Cyclophosphamide — Injection, 500 mg, Intravenous. Proposed code `CYCLOPHOSPHA-INJE-500MG` would stay inactive. Formulary status: Restricted / oncology / specialist-only; do not activate without service approval. Safety flag: Cytotoxic; specialist-only.
- Cyclophosphamide — Injection, 1 g (product-specific), Intravenous. Proposed code `CYCLOPHOSPHA-INJE-1GPRODUCTSPECIFIC` would stay inactive. Formulary status: Restricted / oncology / specialist-only; do not activate without service approval. Safety flag: Cytotoxic; specialist-only.

### Adult · Cisplatin

- Cisplatin — Injection, concentrate 1 mg/mL or product-specific, Intravenous. Proposed code `CISPLATIN-INJE-CONCENTRATE1MGMLOR` would stay inactive. Formulary status: Restricted / oncology / specialist-only; do not activate without service approval. Safety flag: Cytotoxic; specialist-only.

### Adult · Carboplatin

- Carboplatin — Injection, 10 mg/mL (product-specific), Intravenous. Proposed code `CARBOPLATIN-INJE-10MGMLPRODUCTSPECI` would stay inactive. Formulary status: Restricted / oncology / specialist-only; do not activate without service approval. Safety flag: Cytotoxic; specialist-only.

### Adult · Doxorubicin

- Doxorubicin — Injection, 2 mg/mL (product-specific), Intravenous. Proposed code `DOXORUBICIN-INJE-2MGMLPRODUCTSPECIF` would stay inactive. Formulary status: Restricted / oncology / specialist-only; do not activate without service approval. Safety flag: Cytotoxic; specialist-only.

### Adult · Paclitaxel

- Paclitaxel — Injection, concentrate 6 mg/mL (product-specific), Intravenous. Proposed code `PACLITAXEL-INJE-CONCENTRATE6MGMLPR` would stay inactive. Formulary status: Restricted / oncology / specialist-only; do not activate without service approval. Safety flag: Cytotoxic; specialist-only.

### Adult · Docetaxel

- Docetaxel — Injection, concentrate 20 mg/mL or product-specific, Intravenous. Proposed code `DOCETAXEL-INJE-CONCENTRATE20MGMLO` would stay inactive. Formulary status: Restricted / oncology / specialist-only; do not activate without service approval. Safety flag: Cytotoxic; specialist-only.

### Adult · Vincristine

- Vincristine — Injection, 1 mg/mL (product-specific), Intravenous. Proposed code `VINCRISTINE-INJE-1MGMLPRODUCTSPECIF` would stay inactive. Formulary status: Restricted / oncology / specialist-only; do not activate without service approval. Safety flag: Cytotoxic; fatal intrathecal error alert.

### Adult · 5-Fluorouracil

- 5-Fluorouracil — Injection, 50 mg/mL (product-specific), Intravenous. Proposed code `FLUOROURACIL-INJE-50MGMLPRODUCTSPECI` would stay inactive. Formulary status: Restricted / oncology / specialist-only; do not activate without service approval. Safety flag: Cytotoxic; specialist-only.

### Adult · Imatinib

- Imatinib — Tablet, 100 mg, Oral. Proposed code `IMATINIB-TABL-100MG` would stay inactive. Formulary status: Restricted / oncology / specialist-only; do not activate without service approval. Safety flag: Specialist-only.
- Imatinib — Tablet, 400 mg, Oral. Proposed code `IMATINIB-TABL-400MG` would stay inactive. Formulary status: Restricted / oncology / specialist-only; do not activate without service approval. Safety flag: Specialist-only.

### Adult · Tamoxifen

- Tamoxifen — Tablet, 10 mg, Oral. Proposed code `TAMOXIFEN-TABL-10MG` would stay inactive. Formulary status: Restricted / oncology / specialist-only; do not activate without service approval. Safety flag: Specialist-only.
- Tamoxifen — Tablet, 20 mg, Oral. Proposed code `TAMOXIFEN-TABL-20MG` would stay inactive. Formulary status: Restricted / oncology / specialist-only; do not activate without service approval. Safety flag: Specialist-only.

### Adult · Letrozole

- Letrozole — Tablet, 2.5 mg, Oral. Proposed code `LETROZOLE-TABL-25MG` would stay inactive. Formulary status: Restricted / oncology / specialist-only; do not activate without service approval. Safety flag: Specialist-only.

### Adult · Anastrozole

- Anastrozole — Tablet, 1 mg, Oral. Proposed code `ANASTROZOLE-TABL-1MG` would stay inactive. Formulary status: Restricted / oncology / specialist-only; do not activate without service approval. Safety flag: Specialist-only.

### Adult · Bevacizumab

- Bevacizumab — Injection, 25 mg/mL, Intravenous. Proposed code `BEVACIZUMAB-INJE-25MGML` would stay inactive. Formulary status: Restricted / oncology / specialist-only; do not activate without service approval. Safety flag: High-cost biologic; specialist-only.

### Adult · Rituximab

- Rituximab — Injection, 10 mg/mL (100 mg/10 mL, Intravenous. Proposed code `RITUXIMAB-INJE-10MGML100MG10ML` would stay inactive. Formulary status: Restricted / oncology / specialist-only; do not activate without service approval.
- Rituximab — Injection, 500 mg/50 mL), Intravenous. Proposed code `RITUXIMAB-INJE-500MG50ML` would stay inactive. Formulary status: Restricted / oncology / specialist-only; do not activate without service approval.

### Adult · Adalimumab

- Adalimumab — Injection, 40 mg/0.8 mL, Subcutaneous. Proposed code `ADALIMUMAB-INJE-40MG08ML` would stay inactive. Formulary status: Restricted / oncology / specialist-only; do not activate without service approval. Safety flag: Biologic; specialist-only; cold-chain.
- Adalimumab — Injection, 40 mg/0.4 mL, Subcutaneous. Proposed code `ADALIMUMAB-INJE-40MG04ML` would stay inactive. Formulary status: Restricted / oncology / specialist-only; do not activate without service approval. Safety flag: Biologic; specialist-only; cold-chain.

### Adult · Etanercept

- Etanercept — Injection, 25 mg/0.5 mL, Subcutaneous. Proposed code `ETANERCEPT-INJE-25MG05ML` would stay inactive. Formulary status: Restricted / oncology / specialist-only; do not activate without service approval. Safety flag: Biologic; specialist-only; cold-chain.
- Etanercept — Injection, 50 mg/mL, Subcutaneous. Proposed code `ETANERCEPT-INJE-50MGML` would stay inactive. Formulary status: Restricted / oncology / specialist-only; do not activate without service approval. Safety flag: Biologic; specialist-only; cold-chain.

### Adult · Tocilizumab

- Tocilizumab — Injection, 20 mg/mL, Intravenous or Subcutaneous. Proposed code `TOCILIZUMAB-INJE-20MGML` would stay inactive. Route could not be paired to one form. Formulary status: Restricted / oncology / specialist-only; do not activate without service approval. Safety flag: Biologic; specialist-only.
- Tocilizumab — Injection, 162 mg/0.9 mL, Intravenous or Subcutaneous. Proposed code `TOCILIZUMAB-INJE-162MG09ML` would stay inactive. Route could not be paired to one form. Formulary status: Restricted / oncology / specialist-only; do not activate without service approval. Safety flag: Biologic; specialist-only.

### Adult · Ciclosporin

- Ciclosporin — Capsule, 25 mg, Oral. Proposed code `CICLOSPORIN-CAPS-25MG` would stay inactive. Formulary status: Restricted / oncology / specialist-only; do not activate without service approval.
- Ciclosporin — Capsule, 50 mg, Oral. Proposed code `CICLOSPORIN-CAPS-50MG` would stay inactive. Formulary status: Restricted / oncology / specialist-only; do not activate without service approval.
- Ciclosporin — Capsule, 100 mg, Oral. Proposed code `CICLOSPORIN-CAPS-100MG` would stay inactive. Formulary status: Restricted / oncology / specialist-only; do not activate without service approval.
- Ciclosporin — Oral Liquid, 100 mg/mL, Oral. Proposed code `CICLOSPORIN-ORAL-100MGML` would stay inactive. Formulary status: Restricted / oncology / specialist-only; do not activate without service approval.
- Ciclosporin — Injection, 50 mg/mL, Intravenous. Proposed code `CICLOSPORIN-INJE-50MGML` would stay inactive. Formulary status: Restricted / oncology / specialist-only; do not activate without service approval.

### Adult · Tacrolimus

- Tacrolimus — Capsule, 0.5 mg, Oral. Proposed code `TACROLIMUS-CAPS-05MG` would stay inactive. Formulary status: Restricted / oncology / specialist-only; do not activate without service approval.
- Tacrolimus — Capsule, 1 mg, Oral. Proposed code `TACROLIMUS-CAPS-1MG` would stay inactive. Formulary status: Restricted / oncology / specialist-only; do not activate without service approval.
- Tacrolimus — Capsule, 5 mg, Oral. Proposed code `TACROLIMUS-CAPS-5MG` would stay inactive. Formulary status: Restricted / oncology / specialist-only; do not activate without service approval.
- Tacrolimus — Capsule, granules and injection per product, Oral. Not proposed for import. Uncertain or blank strength. Formulary status: Restricted / oncology / specialist-only; do not activate without service approval

### Adult · Azathioprine

- Azathioprine — Tablet, 50 mg, Oral. Proposed code `AZATHIOPRINE-TABL-50MG` would stay inactive. Formulary status: Restricted / oncology / specialist-only; do not activate without service approval. Safety flag: Specialist; CBC/LFT monitoring.
- Azathioprine — Injection, 50 mg vial (where stocked), Intravenous. Proposed code `AZATHIOPRINE-INJE-50MGVIALWHERESTOCK` would stay inactive. Uncertain or blank strength. Formulary status: Restricted / oncology / specialist-only; do not activate without service approval. Safety flag: Specialist; CBC/LFT monitoring.

### Adult · Mycophenolate mofetil

- Mycophenolate mofetil — Capsule, 250 mg, Oral. Proposed code `MYCOPHENOLAT-CAPS-250MG` would stay inactive. Formulary status: Restricted / oncology / specialist-only; do not activate without service approval. Safety flag: Specialist; pregnancy prevention alert.
- Mycophenolate mofetil — Tablet, 500 mg, Oral. Proposed code `MYCOPHENOLAT-TABL-500MG` would stay inactive. Formulary status: Restricted / oncology / specialist-only; do not activate without service approval. Safety flag: Specialist; pregnancy prevention alert.
- Mycophenolate mofetil — Tablet, suspension 200 mg/mL, Oral. Proposed code `MYCOPHENOLAT-TABL-SUSPENSION200MGML` would stay inactive. Formulary status: Restricted / oncology / specialist-only; do not activate without service approval. Safety flag: Specialist; pregnancy prevention alert.

### Paediatric · Caffeine citrate

- Caffeine citrate — Injection, 20 mg/mL (equivalent to 10 mg caffeine base/mL), Intravenous. Proposed code `CAFFEINECITR-INJE-20MGMLEQUIVALENTTO` would stay inactive. Formulary status: Specialist / NICU restricted. Safety flag: High-alert neonatal medicine; express caffeine citrate vs caffeine-base basis clearly.
- Caffeine citrate — Oral Liquid, 20 mg/mL (10 mg base/mL), Oral. Proposed code `CAFFEINECITR-ORAL-20MGML10MGBASEML` would stay inactive. Formulary status: Specialist / NICU restricted. Safety flag: High-alert neonatal medicine; express caffeine citrate vs caffeine-base basis clearly.

### Paediatric · Chlorhexidine digluconate

- Chlorhexidine digluconate — Gel, Gel 7.1% delivering 4% chlorhexidine, Topical. Proposed code `CHLORHEXIDIN-GEL-GEL71DELIVERING4CH` would stay inactive. Formulary status: Listed - exact core/complementary status to verify in source.

### Paediatric · Ibuprofen

- Ibuprofen — Injection, 5 mg/mL (specialist neonatal presentation), Intravenous. Proposed code `IBUPROFEN-INJE-5MGMLSPECIALISTNEO` would stay inactive. Formulary status: Specialist / NICU restricted.
- Ibuprofen — Injection, separate oral formulations per product, Intravenous. Not proposed for import. Uncertain or blank strength. Formulary status: Specialist / NICU restricted
- Ibuprofen — Capsule, 200 mg, Oral. Existing code `IBUPROFEN-CAPS-200MG` left unchanged. Formulary status: Specialist / NICU restricted.
- Ibuprofen — Capsule, 400 mg, Oral. Existing code `IBUPROFEN-CAPS-400MG` left unchanged. Formulary status: Specialist / NICU restricted.
- Ibuprofen — Tablet, 200 mg, Oral. Existing code `IBUPROFEN-TABL-200MG` left unchanged. Formulary status: Specialist / NICU restricted.
- Ibuprofen — Tablet, 400 mg, Oral. Existing code `IBU-400` left unchanged. Formulary status: Specialist / NICU restricted.
- Ibuprofen — Capsule, neonatal IV presentation 5 mg/mL is separate, Oral. Proposed code `IBUPROFEN-CAPS-NEONATALIVPRESENTA` would stay inactive. Formulary status: Specialist / NICU restricted.
- Ibuprofen — Tablet, neonatal IV presentation 5 mg/mL is separate, Oral. Proposed code `IBUPROFEN-TABL-NEONATALIVPRESENTA` would stay inactive. Formulary status: Specialist / NICU restricted.

### Paediatric · Surfactant preparations

- Surfactant preparations — Unspecified, Product-specific concentration and vial presentation. Not proposed for import. Uncertain or blank strength. Formulary status: Candidate; validate exact surfactant product. Safety flag: High-alert; product-specific dose; cold-chain/storage by label
- Surfactant preparations — Unspecified, configure each surfactant separately. Not proposed for import. Uncertain or blank strength. Formulary status: Candidate; validate exact surfactant product. Safety flag: High-alert; product-specific dose; cold-chain/storage by label

### Paediatric · Paracetamol

- Paracetamol — Oral Liquid, 125 mg/5 mL, Oral. Existing code `PARACETAMOL-ORAL-125MG5ML` left unchanged. Formulary status: Core medicine; verify stock.
- Paracetamol — Suppository, 100 mg, Rectal. Existing code `PARACETAMOL-SUPP-100MG` left unchanged. Formulary status: Core medicine; verify stock.
- Paracetamol — Tablet, 125 mg, Oral. Existing code `PARACETAMOL-TABL-125MG` left unchanged. Formulary status: Core medicine; verify stock.
- Paracetamol — Tablet, 500 mg, Oral. Existing code `PARA-500` left unchanged. Formulary status: Core medicine; verify stock.
- Paracetamol — Injection, 150 mg/mL, Intravenous. Existing code `PARACETAMOL-INJE-150MGML` left unchanged. Formulary status: Core medicine; verify stock.

### Paediatric · Acetylsalicylic acid (aspirin)

- Acetylsalicylic acid (aspirin) — Tablet, 75 mg, Oral. Proposed code `ACETYLSALICY-TABL-75MG` would stay inactive. Formulary status: Restricted paediatric use.
- Acetylsalicylic acid (aspirin) — Tablet, 150 mg, Oral. Proposed code `ACETYLSALICY-TABL-150MG` would stay inactive. Formulary status: Restricted paediatric use.
- Acetylsalicylic acid (aspirin) — Tablet, 300 mg, Oral. Existing code `ACETYLSALICY-TABL-300MG` left unchanged. Formulary status: Restricted paediatric use.

### Paediatric · Epinephrine (adrenaline)

- Epinephrine (adrenaline) — Injection, 1 mg/mL (1 mL ampoule), Intravenous or intramuscular. Existing code `EPINEPHRINEA-INJE-1MGML` left unchanged. Route could not be paired to one form. Safety flag: High-alert; concentration/route warning.

### Paediatric · Dexamethasone

- Dexamethasone — Injection, 4 mg/mL, Intravenous or intramuscular. Existing code `DEXAMETHASON-INJE-4MGML` left unchanged. Route could not be paired to one form. Formulary status: Core; verify product.
- Dexamethasone — Oral Liquid, 0.5 mg/5 mL (where stocked), Oral. Proposed code `DEXAMETHASON-ORAL-05MG5MLWHERESTOCKE` would stay inactive. Uncertain or blank strength. Formulary status: Core; verify product.

### Paediatric · Hydrocortisone

- Hydrocortisone — Injection, 100 mg sodium succinate vial, Intravenous or intramuscular. Proposed code `HYDROCORTISO-INJE-100MGSODIUMSUCCINA-PAED` would stay inactive. Route could not be paired to one form. Safety flag: High-alert; product reconstitution record.

### Paediatric · Prednisolone

- Prednisolone — Oral Liquid, 5 mg/mL, Oral. Existing code `PREDNISOLONE-ORAL-5MGML` left unchanged. Formulary status: Core; verify formulation.
- Prednisolone — Tablet, 5 mg, Oral. Existing code `PREDNISOLONE-TABL-5MG` left unchanged. Formulary status: Core; verify formulation.

### Paediatric · Chlorphenamine

- Chlorphenamine — Oral Liquid, 2 mg/5 mL, Oral. Existing code `CHLORPHENAMI-ORAL-2MG5ML` left unchanged. Formulary status: Listed - verify status.
- Chlorphenamine — Injection, 10 mg/mL, Intravenous or intramuscular. Existing code `CHLORPHENAMI-INJE-10MGML` left unchanged. Route could not be paired to one form. Formulary status: Listed - verify status.

### Paediatric · Promethazine

- Promethazine — Oral Liquid, 5 mg/5 mL, Oral. Proposed code `PROMETHAZINE-ORAL-5MG5ML-PAED` would stay inactive. Formulary status: Age-restricted.
- Promethazine — Tablet, 10 mg, Oral. Proposed code `PROMETHAZINE-TABL-10MG-PAED` would stay inactive. Formulary status: Age-restricted.
- Promethazine — Injection, 25 mg/mL, Intramuscular. Proposed code `PROMETHAZINE-INJE-25MGML-PAED` would stay inactive. Formulary status: Age-restricted.

### Paediatric · Ondansetron

- Ondansetron — Tablet, 4 mg, Oral. Existing code `ONDANSETRON-TABL-4MG` left unchanged. Formulary status: Listed; exact complementary status check.
- Ondansetron — Tablet, 8 mg, Oral. Existing code `ONDANSETRON-TABL-8MG` left unchanged. Formulary status: Listed; exact complementary status check.
- Ondansetron — Oral Liquid, 4 mg/5 mL, Oral. Existing code `ONDANSETRON-ORAL-4MG5ML` left unchanged. Formulary status: Listed; exact complementary status check.
- Ondansetron — Injection, 2 mg/mL, Intravenous. Existing code `ONDANSETRON-INJE-2MGML` left unchanged. Formulary status: Listed; exact complementary status check.

### Paediatric · Metoclopramide

- Metoclopramide — Tablet, 10 mg, Oral. Existing code `METOCLOPRAMI-TABL-10MG` left unchanged. Formulary status: Restricted by age/indication.
- Metoclopramide — Oral Liquid, and injection presentations per product, Oral. Not proposed for import. Uncertain or blank strength. Formulary status: Restricted by age/indication

### Paediatric · Salbutamol

- Salbutamol — Nebuliser Solution, concentration per product, Inhaled. Not proposed for import. Uncertain or blank strength
- Salbutamol — Nebuliser Solution, oral form only if approved, Inhaled. Not proposed for import. Uncertain or blank strength

### Paediatric · Ipratropium bromide

- Ipratropium bromide — Inhaler, 20 mcg/actuation, Inhaled. Proposed code `IPRATROPIUMB-INHA-20MCGACTUATION-PAED` would stay inactive. Formulary status: Listed; verify status.
- Ipratropium bromide — Nebuliser Solution, 0.02%, Inhaled. Existing code `IPRATROPIUMB-NEBU-002` left unchanged. Formulary status: Listed; verify status.

### Paediatric · Oxygen

- Oxygen — Medical Gas, strength not stated, Inhaled. Not proposed for import. Uncertain or blank strength
- Oxygen — Medical Gas, device / delivery concentration separately prescribed, Inhaled. Not proposed for import. Uncertain or blank strength

### Paediatric · Amoxicillin

- Amoxicillin — Tablet, presentations per NEMLc, Oral. Not proposed for import. Uncertain or blank strength
- Amoxicillin — Oral Liquid, strengths must match registered product, Oral. Not proposed for import. Uncertain or blank strength

### Paediatric · Amoxicillin + clavulanic acid

- Amoxicillin + clavulanic acid — Oral Liquid, 125/31.25 mg per 5 mL, Oral. Existing code `AMOXICILLINC-ORAL-125MG3125MG5ML` left unchanged. Formulary status: Access/Watch status verify.
- Amoxicillin + clavulanic acid — Oral Liquid, 250/62.5 mg per 5 mL, Oral. Existing code `AMOXICILLINC-ORAL-250MG625MG5ML` left unchanged. Formulary status: Access/Watch status verify.
- Amoxicillin + clavulanic acid — Tablet, 250/125 mg, Oral. Existing code `AMOXICILLINC-TABL-250MG125MG` left unchanged. Formulary status: Access/Watch status verify.
- Amoxicillin + clavulanic acid — Tablet, 500/125 mg, Oral. Existing code `COAMOX-625` left unchanged. Formulary status: Access/Watch status verify.
- Amoxicillin + clavulanic acid — Tablet, 875/125 mg, Oral. Existing code `AMOXICILLINC-TABL-875MG125MG` left unchanged. Formulary status: Access/Watch status verify.
- Amoxicillin + clavulanic acid — Injection, 500/100 mg, Intravenous. Existing code `AMOXICILLINC-INJE-500MG100MG` left unchanged. Formulary status: Access/Watch status verify.
- Amoxicillin + clavulanic acid — Injection, 1 g/200 mg, Intravenous. Existing code `AMOXICILLINC-INJE-1G200MG` left unchanged. Formulary status: Access/Watch status verify.

### Paediatric · Ampicillin

- Ampicillin — Injection, 500 mg, Intravenous or intramuscular. Existing code `AMPICILLIN-INJE-500MG` left unchanged. Route could not be paired to one form.
- Ampicillin — Injection, 1 g, Intravenous or intramuscular. Existing code `AMPICILLIN-INJE-1G` left unchanged. Route could not be paired to one form.

### Paediatric · Benzylpenicillin

- Benzylpenicillin — Injection, 600 mg (1 million IU), Intravenous or intramuscular. Existing code `BENZYLPENICI-INJE-600MG1MILLIONUNITS` left unchanged. Route could not be paired to one form.
- Benzylpenicillin — Injection, 3 g (5 million IU), Intravenous or intramuscular. Existing code `BENZYLPENICI-INJE-3G5MILLIONUNITS` left unchanged. Route could not be paired to one form.

### Paediatric · Ceftriaxone

- Ceftriaxone — Injection, 250 mg, Intravenous or intramuscular. Existing code `CEFTRIAXONE-INJE-250MG` left unchanged. Route could not be paired to one form.
- Ceftriaxone — Injection, 500 mg, Intravenous or intramuscular. Existing code `CEFTRIAXONE-INJE-500MG` left unchanged. Route could not be paired to one form.
- Ceftriaxone — Injection, 1 g (confirm NEMLc strength), Intravenous or intramuscular. Existing code `CEFTRIAXONE-INJE-1G` left unchanged. Uncertain or blank strength. Route could not be paired to one form.
- Ceftriaxone — Injection, other products label-specific, Intravenous or intramuscular. Not proposed for import. Uncertain or blank strength. Route could not be paired to one form

### Paediatric · Cloxacillin

- Cloxacillin — Injection, 500 mg, Intravenous or intramuscular. Existing code `CLOXACILLIN-INJE-500MG` left unchanged. Route could not be paired to one form.

### Paediatric · Chloramphenicol

- Chloramphenicol — Capsule, 250 mg, Oral. Proposed code `CHLORAMPHENI-CAPS-250MG-PAED` would stay inactive. Formulary status: Restricted / specific meningitis indication. Safety flag: Specialist-only; neonatal toxicity warning.
- Chloramphenicol — Oral Liquid, 150 mg/5 mL, Oral. Proposed code `CHLORAMPHENI-ORAL-150MG5ML-PAED` would stay inactive. Formulary status: Restricted / specific meningitis indication. Safety flag: Specialist-only; neonatal toxicity warning.
- Chloramphenicol — Injection, 1 g vial, Intravenous. Proposed code `CHLORAMPHENI-INJE-1GVIAL-PAED` would stay inactive. Formulary status: Restricted / specific meningitis indication. Safety flag: Specialist-only; neonatal toxicity warning.

### Paediatric · Gentamicin

- Gentamicin — Injection, concentration and ampoule per product label, Intravenous or intramuscular. Not proposed for import. Uncertain or blank strength. Route could not be paired to one form. Safety flag: High-alert; therapeutic drug monitoring

### Paediatric · Nitrofurantoin

- Nitrofurantoin — Tablet, paediatric suspension product-specific, Oral. Not proposed for import. Uncertain or blank strength

### Paediatric · Rifampicin

- Rifampicin — Capsule, dispersible paediatric FDC products per TB programme, Oral. Not proposed for import. Uncertain or blank strength
- Rifampicin — Tablet, dispersible paediatric FDC products per TB programme, Oral. Not proposed for import. Uncertain or blank strength

### Paediatric · Isoniazid

- Isoniazid — Tablet, dispersible paediatric formulations per national programme, Oral. Not proposed for import. Uncertain or blank strength

### Paediatric · Pyrazinamide

- Pyrazinamide — Tablet, Paediatric dispersible / fixed dose combinations per national programme, Oral. Not proposed for import. Uncertain or blank strength

### Paediatric · Ethambutol

- Ethambutol — Tablet, Paediatric dispersible / fixed dose combinations per national programme, Oral. Not proposed for import. Uncertain or blank strength

### Paediatric · Mebendazole

- Mebendazole — Oral Liquid, per product, Oral. Not proposed for import. Uncertain or blank strength

### Paediatric · Artesunate

- Artesunate — Injection, 60 mg/mL vial with 5% sodium bicarbonate solvent, Intravenous or intramuscular. Proposed code `ARTESUNATE-INJE-60MGMLVIALWITH5SOD` would stay inactive. Route could not be paired to one form.
- Artesunate — Injection, rectal suppository 50 mg, Intravenous or intramuscular. Proposed code `ARTESUNATE-INJE-RECTALSUPPOSITORY5-PAED` would stay inactive. Route could not be paired to one form.
- Artesunate — Injection, 100 mg, Intravenous or intramuscular. Proposed code `ARTESUNATE-INJE-100MG-PAED` would stay inactive. Route could not be paired to one form.
- Artesunate — Injection, 200 mg, Intravenous or intramuscular. Proposed code `ARTESUNATE-INJE-200MG-PAED` would stay inactive. Route could not be paired to one form.

### Paediatric · Mefloquine

- Mefloquine — Tablet, 250 mg (verify local product), Oral. Proposed code `MEFLOQUINE-TABL-250MGVERIFYLOCALPR` would stay inactive. Uncertain or blank strength. Formulary status: Restricted indication.

### Paediatric · Sulfadoxine + pyrimethamine

- Sulfadoxine + pyrimethamine — Tablet, 500 mg + 25 mg, Oral. Proposed code `SULFADOXINEP-TABL-500MG25MG-PAED` would stay inactive. Formulary status: Programme-restricted.

### Paediatric · Praziquantel

- Praziquantel — Tablet, 600 mg, Oral. Proposed code `PRAZIQUANTEL-TABL-600MG-PAED` would stay inactive. Formulary status: Listed; verify use.
- Praziquantel — Tablet, paediatric use per weight/indication, Oral. Not proposed for import. Uncertain or blank strength. Formulary status: Listed; verify use

### Paediatric · Ivermectin

- Ivermectin — Tablet, 3 mg, Oral. Proposed code `IVERMECTIN-TABL-3MG-PAED` would stay inactive. Formulary status: Restricted by age/weight.

### Paediatric · Oral rehydration salts (low osmolarity)

- Oral rehydration salts (low osmolarity) — Oral Liquid, low-osmolarity formula per national EML, Oral. Not proposed for import. Uncertain or blank strength

### Paediatric · Zinc sulfate

- Zinc sulfate — Tablet, syrup strength per product label, Oral. Not proposed for import. Uncertain or blank strength

### Paediatric · Omeprazole

- Omeprazole — Capsule, 10 mg, Oral. Existing code `OMEPRAZOLE-CAPS-10MG` left unchanged. Formulary status: Listed / presentation verify.
- Omeprazole — Capsule, 20 mg, Oral. Existing code `OMEP-20` left unchanged. Formulary status: Listed / presentation verify.
- Omeprazole — Capsule, paediatric liquid/compounded formulation must be validated, Oral. Not proposed for import. Uncertain or blank strength. Formulary status: Listed / presentation verify

### Paediatric · Rabeprazole

- Rabeprazole — Tablet, 20 mg, Oral. Existing code `RABEPRAZOLE-TABL-20MG` left unchanged. Formulary status: Complementary/restricted check.

### Paediatric · Sodium chloride 0.9%

- Sodium chloride 0.9% — Infusion, 0.9%, Intravenous. Existing code `NS-500` left unchanged. Safety flag: High-alert neonatal fluid/electrolyte.
- Sodium chloride 0.9% — Infusion, only stocked bag volumes, Intravenous. Not proposed for import. Uncertain or blank strength. Safety flag: High-alert neonatal fluid/electrolyte

### Paediatric · Sodium chloride 0.45%

- Sodium chloride 0.45% — Infusion, only stocked bag volumes, Intravenous. Not proposed for import. Uncertain or blank strength

### Paediatric · Glucose (dextrose)

- Glucose (dextrose) — Infusion, 10%, Intravenous. Existing code `GLUCOSEDEXTR-INFU-10` left unchanged. Uncertain or blank strength. Route could not be paired to one form. Safety flag: High-alert; concentration and infusion-rate safeguards.
- Glucose (dextrose) — Unspecified, Other forms listed without separate strengths: Injection;, Intravenous. Not proposed for import. Uncertain or blank strength. Route could not be paired to one form. Safety flag: High-alert; concentration and infusion-rate safeguards
- Glucose (dextrose) — Infusion, 50%, Intravenous. Existing code `GLUCOSEDEXTR-INFU-50` left unchanged. Uncertain or blank strength. Route could not be paired to one form. Safety flag: High-alert; concentration and infusion-rate safeguards.
- Glucose (dextrose) — Injection, exact presentation per neonatal/paediatric protocol, Intravenous. Not proposed for import. Uncertain or blank strength. Safety flag: High-alert; concentration and infusion-rate safeguards

### Paediatric · Potassium chloride

- Potassium chloride — Injection, 20 mEq, Intravenous. Existing code `POTASSIUMCHL-INJE-20MEQ` left unchanged. Safety flag: High-alert electrolyte; hard stop.
- Potassium chloride — Injection, 40 mEq, Intravenous. Existing code `POTASSIUMCHL-INJE-40MEQ` left unchanged. Safety flag: High-alert electrolyte; hard stop.
- Potassium chloride — Injection, oral product presentations per label, Intravenous. Not proposed for import. Uncertain or blank strength. Safety flag: High-alert electrolyte; hard stop

### Paediatric · Magnesium sulfate

- Magnesium sulfate — Injection, 50% in 2 mL, Intravenous or intramuscular. Existing code `MAGNESIUMSUL-INJE-50IN2ML` left unchanged. Route could not be paired to one form.
- Magnesium sulfate — Injection, 20% in 5 or 10 mL, Intravenous or intramuscular. Proposed code `MAGNESIUMSUL-INJE-20IN5OR10ML` would stay inactive. Route could not be paired to one form.

### Paediatric · Furosemide

- Furosemide — Tablet, 10 mg, Oral. Proposed code `FUROSEMIDE-TABL-10MG` would stay inactive. Formulary status: Core/verify.
- Furosemide — Tablet, 20 mg, Oral. Existing code `FUROSEMIDE-TABL-20MG` left unchanged. Formulary status: Core/verify.
- Furosemide — Tablet, 40 mg, Oral. Existing code `FUROSEMIDE-TABL-40MG` left unchanged. Formulary status: Core/verify.
- Furosemide — Injection, 10 mg/mL in 2 mL ampoule, Intravenous. Proposed code `FUROSEMIDE-INJE-10MGMLIN2MLAMPOULE-PAED` would stay inactive. Formulary status: Core/verify.

### Paediatric · Hydrochlorothiazide

- Hydrochlorothiazide — Tablet, 12.5 mg, Oral. Existing code `HYDROCHLOROT-TABL-125MG` left unchanged. Formulary status: Complementary.
- Hydrochlorothiazide — Tablet, 25 mg, Oral. Existing code `HYDROCHLOROT-TABL-25MG` left unchanged. Formulary status: Complementary.

### Paediatric · Spironolactone

- Spironolactone — Tablet, 25 mg, Oral. Existing code `SPIRONOLACTO-TABL-25MG` left unchanged. Formulary status: Complementary.

### Paediatric · Mannitol

- Mannitol — Infusion, 10%, Intravenous. Proposed code `MANNITOL-INFU-10-PAED` would stay inactive. Formulary status: Complementary.
- Mannitol — Infusion, 20%, Intravenous. Proposed code `MANNITOL-INFU-20-PAED` would stay inactive. Formulary status: Complementary.

### Paediatric · Insulin injection (soluble)

- Insulin injection (soluble) — Injection, 100 units/mL in 10 mL vial, Subcutaneous or Intravenous. Proposed code `INSULININJEC-INJE-100UNITSMLIN10MLVI` would stay inactive. Route could not be paired to one form. Safety flag: HIGH-ALERT; independent check.

### Paediatric · Intermediate-acting insulin (NPH/isophane)

- Intermediate-acting insulin (NPH/isophane) — Injection, 100 units/mL in 10 mL vial, Subcutaneous. Proposed code `INTERMEDIATE-INJE-100UNITSMLIN10MLVI` would stay inactive. Safety flag: HIGH-ALERT.

### Paediatric · Metformin

- Metformin — Tablet, 500 mg (hydrochloride), Oral. Existing code `MET-500` left unchanged. Formulary status: Complementary/restricted. Safety flag: Specialist; age indication validation.

### Paediatric · Carbimazole

- Carbimazole — Tablet, 5 mg, Oral. Proposed code `CARBIMAZOLE-TABL-5MG-PAED` would stay inactive. Formulary status: Complementary. Safety flag: Specialist; CBC/LFT and pregnancy warning.

### Paediatric · Propranolol

- Propranolol — Tablet, 20 mg, Oral. Proposed code `PROPRANOLOL-TABL-20MG-PAED` would stay inactive. Formulary status: Core / specialist.
- Propranolol — Tablet, 40 mg, Oral. Proposed code `PROPRANOLOL-TABL-40MG-PAED` would stay inactive. Formulary status: Core / specialist.

### Paediatric · Folic acid

- Folic acid — Injection, 5 mg/mL, Intravenous or intramuscular. Proposed code `FOLICACID-INJE-5MGML-PAED` would stay inactive. Route could not be paired to one form.

### Paediatric · Hydroxyurea

- Hydroxyurea — Capsule, 200 mg, Oral. Proposed code `HYDROXYUREA-CAPS-200MG` would stay inactive. Formulary status: Complementary / specialist. Safety flag: Cytotoxic handling and monitoring.
- Hydroxyurea — Capsule, 300 mg, Oral. Proposed code `HYDROXYUREA-CAPS-300MG` would stay inactive. Formulary status: Complementary / specialist. Safety flag: Cytotoxic handling and monitoring.
- Hydroxyurea — Tablet, 100 mg, Oral. Proposed code `HYDROXYUREA-TABL-100MG` would stay inactive. Formulary status: Complementary / specialist. Safety flag: Cytotoxic handling and monitoring.
- Hydroxyurea — Tablet, 1,000 mg, Oral. Proposed code `HYDROXYUREA-TABL-1000MG` would stay inactive. Formulary status: Complementary / specialist. Safety flag: Cytotoxic handling and monitoring.

### Paediatric · Non-iron containing multivitamins

- Non-iron containing multivitamins — Tablet, Syrup, Oral. Not proposed for import. Uncertain or blank strength. Formulary status: Core/verify
- Non-iron containing multivitamins — Tablet, chewable tablet, Oral. Not proposed for import. Uncertain or blank strength. Formulary status: Core/verify

### Paediatric · Pyridoxine (vitamin B6)

- Pyridoxine (vitamin B6) — Tablet, and oral solution product-specific, Oral. Not proposed for import. Uncertain or blank strength. Formulary status: Programme/verify

### Paediatric · Chlorpromazine

- Chlorpromazine — Injection, 25 mg/mL in 2 mL ampoule, Intravenous or intramuscular. Proposed code `CHLORPROMAZI-INJE-25MGMLIN2MLAMPOULE` would stay inactive. Route could not be paired to one form. Formulary status: Restricted.

### Paediatric · Lorazepam

- Lorazepam — Injection, 2 mg/mL, Intravenous. Existing code `LORAZEPAM-INJE-2MGML` left unchanged. Formulary status: Restricted.
- Lorazepam — Injection, 4 mg/mL, Intravenous. Existing code `LORAZEPAM-INJE-4MGML` left unchanged. Formulary status: Restricted.
- Lorazepam — Tablet, s are product-specific, Oral. Not proposed for import. Uncertain or blank strength. Formulary status: Restricted

### Paediatric · Diazepam

- Diazepam — Injection, 5 mg/mL, Intravenous. Existing code `DIAZEPAM-INJE-5MGML` left unchanged. Formulary status: Restricted / emergency.
- Diazepam — Oral Liquid, and rectal products according to approved product, Oral. Not proposed for import. Uncertain or blank strength. Formulary status: Restricted / emergency

### Paediatric · Sodium valproate

- Sodium valproate — Oral Liquid, Syrup 200 mg/5 mL, Oral. Proposed code `SODIUMVALPRO-ORAL-SYRUP200MG5ML` would stay inactive. Formulary status: Restricted / specialist.
- Sodium valproate — Tablet, Syrup 200 mg/5 mL, Oral. Proposed code `SODIUMVALPRO-TABL-SYRUP200MG5ML` would stay inactive. Formulary status: Restricted / specialist.
- Sodium valproate — Capsule, Syrup 200 mg/5 mL, Oral. Proposed code `SODIUMVALPRO-CAPS-SYRUP200MG5ML` would stay inactive. Formulary status: Restricted / specialist.
- Sodium valproate — Tablet, /capsule presentations product-specific, Oral. Not proposed for import. Uncertain or blank strength. Formulary status: Restricted / specialist

### Paediatric · Carbamazepine

- Carbamazepine — Oral Liquid, product-specific, Oral. Not proposed for import. Uncertain or blank strength

### Paediatric · Phenobarbital

- Phenobarbital — Tablet, /oral liquid/injection, Oral. Not proposed for import. Uncertain or blank strength. Formulary status: Restricted / specialist
- Phenobarbital — Tablet, exact product strength to verify, Oral. Not proposed for import. Uncertain or blank strength. Formulary status: Restricted / specialist

### Paediatric · Phenytoin

- Phenytoin — Capsule, 100 mg, Oral. Proposed code `PHENYTOIN-CAPS-100MG-PAED` would stay inactive. Formulary status: Restricted / specialist. Safety flag: High-alert; narrow therapeutic index.
- Phenytoin — Injection, 50 mg/mL, Intravenous. Proposed code `PHENYTOIN-INJE-50MGML-PAED` would stay inactive. Formulary status: Restricted / specialist. Safety flag: High-alert; narrow therapeutic index.
- Phenytoin — Oral Liquid, product-specific, Oral. Not proposed for import. Uncertain or blank strength. Formulary status: Restricted / specialist. Safety flag: High-alert; narrow therapeutic index

### Paediatric · Risperidone

- Risperidone — Tablet, 0.5 mg, Oral. Existing code `RISPERIDONE-TABL-05MG` left unchanged. Formulary status: Complementary/restricted.
- Risperidone — Tablet, 1 mg, Oral. Proposed code `RISPERIDONE-TABL-1MG-PAED` would stay inactive. Formulary status: Complementary/restricted.
- Risperidone — Tablet, 2 mg, Oral. Existing code `RISPERIDONE-TABL-2MG` left unchanged. Formulary status: Complementary/restricted.
- Risperidone — Oral Liquid, product-specific, Oral. Not proposed for import. Uncertain or blank strength. Formulary status: Complementary/restricted

### Paediatric · Fluoxetine

- Fluoxetine — Tablet, /capsule 20 mg, Oral. Proposed code `FLUOXETINE-TABL-CAPSULE20MG` would stay inactive. Formulary status: Complementary.

### Paediatric · Amitriptyline

- Amitriptyline — Tablet, 25 mg, Oral. Existing code `AMITRIPTYLIN-TABL-25MG` left unchanged. Formulary status: Complementary.

### Paediatric · Aciclovir

- Aciclovir — Tablet, IV product 250 mg vial, Oral. Proposed code `ACICLOVIR-TABL-IVPRODUCT250MGVIAL` would stay inactive. Uncertain or blank strength.

### Paediatric · Clotrimazole

- Clotrimazole — Cream, Topical cream 1%, Topical. Proposed code `CLOTRIMAZOLE-CREA-TOPICALCREAM1` would stay inactive. Uncertain or blank strength. Route could not be paired to one form.
- Clotrimazole — Unspecified, Other forms listed without separate strengths: Cream; topical, Topical. Not proposed for import. Uncertain or blank strength. Route could not be paired to one form
- Clotrimazole — Cream, lozenge/vaginal form not assumed for young children, Topical. Not proposed for import. Uncertain or blank strength

### Paediatric · Miconazole

- Miconazole — Gel, Oral gel and topical cream strengths per product label, Topical. Not proposed for import. Uncertain or blank strength

### Paediatric · Benzyl benzoate

- Benzyl benzoate — Lotion, Lotion 25%, Topical. Proposed code `BENZYLBENZOA-LOTI-LOTION25-PAED` would stay inactive. Formulary status: Age-restricted.

### Paediatric · Chlorhexidine

- Chlorhexidine — Gel, Gel 4% (from 7.1% digluconate), Topical. Proposed code `CHLORHEXIDIN-GEL-GEL4FROM71DIGLUCON` would stay inactive. Uncertain or blank strength. Route could not be paired to one form.
- Chlorhexidine — Unspecified, Other forms listed without separate strengths: Gel;, Topical. Not proposed for import. Uncertain or blank strength. Route could not be paired to one form

### Paediatric · Tetanus toxoid

- Tetanus toxoid — Injection, ampoules and multidose vials, Intramuscular. Not proposed for import. Uncertain or blank strength

### Paediatric · Anti-tetanus serum

- Anti-tetanus serum — Injection, 1,500 IU, Intramuscular. Proposed code `ANTITETANUSS-INJE-1500IU-PAED` would stay inactive. Formulary status: Restricted.
- Anti-tetanus serum — Injection, 10,000 IU per vial, Intramuscular. Proposed code `ANTITETANUSS-INJE-10000IUPERVIAL-PAED` would stay inactive. Formulary status: Restricted.

### Paediatric · Anti-tetanus immunoglobulin

- Anti-tetanus immunoglobulin — Injection, 250 IU, Intramuscular. Proposed code `ANTITETANUSI-INJE-250IU` would stay inactive. Formulary status: Restricted.
- Anti-tetanus immunoglobulin — Injection, 500 IU in 1 mL vial, Intramuscular. Proposed code `ANTITETANUSI-INJE-500IUIN1MLVIAL` would stay inactive. Formulary status: Restricted.

### Paediatric · Hepatitis B immunoglobulin

- Hepatitis B immunoglobulin — Injection, 220 IU/mL vial, Intramuscular. Proposed code `HEPATITISBIM-INJE-220IUMLVIAL` would stay inactive. Formulary status: Restricted.

### Paediatric · Human immunoglobulin

- Human immunoglobulin — Infusion, IM 16%, Intravenous. Proposed code `HUMANIMMUNOG-INFU-IM16` would stay inactive. Uncertain or blank strength. Route could not be paired to one form. Formulary status: Complementary/restricted.
- Human immunoglobulin — Unspecified, Other forms listed without separate strengths: Injection;, Intramuscular or Intravenous or Subcutaneous. Not proposed for import. Uncertain or blank strength. Route could not be paired to one form. Formulary status: Complementary/restricted
- Human immunoglobulin — Infusion, IV 5% or 10%, Intravenous. Proposed code `HUMANIMMUNOG-INFU-IV5OR10` would stay inactive. Uncertain or blank strength. Route could not be paired to one form. Formulary status: Complementary/restricted.
- Human immunoglobulin — Infusion, SC 15% or 16% protein, Intravenous. Proposed code `HUMANIMMUNOG-INFU-SC15OR16PROTEIN` would stay inactive. Uncertain or blank strength. Route could not be paired to one form. Formulary status: Complementary/restricted.

### Paediatric · Anti-snake venom

- Anti-snake venom — Injection, Polyvalent 10 mL, Intravenous. Proposed code `ANTISNAKEVEN-INJE-POLYVALENT10ML-PAED` would stay inactive. Formulary status: Restricted.
- Anti-snake venom — Injection, 20 mL presentations, Intravenous. Proposed code `ANTISNAKEVEN-INJE-20MLPRESENTATIONS-PAED` would stay inactive. Formulary status: Restricted.

### Paediatric · Polio vaccine (OPV/IPV)

- Polio vaccine (OPV/IPV) — Oral Liquid, OPV 20-dose vial, Oral. Proposed code `POLIOVACCINE-ORAL-OPV20DOSEVIAL-PAED` would stay inactive. Uncertain or blank strength. Route could not be paired to one form.
- Polio vaccine (OPV/IPV) — Unspecified, Other forms listed without separate strengths: Oral liquid;, Oral or Intramuscular. Not proposed for import. Uncertain or blank strength. Route could not be paired to one form
- Polio vaccine (OPV/IPV) — Oral Liquid, IPV 5-dose/10-dose vial, Oral. Proposed code `POLIOVACCINE-ORAL-IPV5DOSE10DOSEVIAL-PAED` would stay inactive. Uncertain or blank strength. Route could not be paired to one form.

### Paediatric · HPV vaccine

- HPV vaccine — Injection, Liquid, Intramuscular. Not proposed for import. Uncertain or blank strength
- HPV vaccine — Injection, programme product presentation, Intramuscular. Not proposed for import. Uncertain or blank strength

### Paediatric · Cholera vaccine

- Cholera vaccine — Oral Liquid, single-dose vial, Oral. Not proposed for import. Uncertain or blank strength

### Paediatric · Typhoid vaccine

- Typhoid vaccine — Injection, oral capsule, Intramuscular. Not proposed for import. Uncertain or blank strength

## Suggested aliases

These names were listed as search synonyms on a generic that already exists. They were not written onto the catalogue.

- Paracetamol (`PARACETAMOL-TABL-125MG`): acetaminophen. Not written.
- Acetylsalicylic acid (aspirin) (`ACETYLSALICY-CAPS-300MG`): ASA. Not written.
- Furosemide (`FUROSEMIDE-TABL-20MG`): frusemide. Not written.
- Chlorphenamine (`CHLORPHENAMI-ORAL-2MG5ML`): chlorpheniramine. Not written.
- Amoxicillin + clavulanic acid: Co-amoxiclav and Amoxicillin/Clavulanate. From the legacy reconciliation sheet. Not written.
