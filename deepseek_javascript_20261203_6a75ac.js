function reglages(app){
 if(window.cloudBox)app.append(window.cloudBox());
 app.append(box(title('Langue'),langButton()));
 
 const shop=field('shop','Nom de la boutique',{value:data.shop,maxLength:40});
 app.append(box(title('Boutique'),shop,btn('Enregistrer le nom',()=>{data.shop=shop.value.trim();done('Nom enregistré.')})));

 // NOUVEAU : Bloc de sécurité
 const pin = field('pin','Code secret (4 chiffres)',{type:'password', value:data.pin, maxLength:4, inputMode:'numeric'});
 const rec = field('rec','Numéro de récupération (ex: 0700000000)',{type:'tel', value:data.rec});
 app.append(box(
   title('Sécurité'),
   note('Définissez un code pour verrouiller l’application, et un numéro pour le récupérer en cas d’oubli.'),
   pin, rec,
   btn('Enregistrer la sécurité', ()=>{
     if(pin.value && !/^\d{4}$/.test(pin.value)) return say('Le code doit avoir exactement 4 chiffres.');
     data.pin = pin.value;
     data.rec = sameDigits(rec.value);
     locked = !!data.pin; // Verrouille si un code est défini
     done('Sécurité mise à jour.');
   }, 'main')
 ));
}