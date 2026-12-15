// Examples not rulings. Rath uses a sample r10 planet and 40 to centre.
export function orbit(sheet,X,Y,S){
 const c=(x,y,r,attr)=>`<circle cx="${X(x)}" cy="${Y(y)}" r="${S*r}" ${attr}/>`
 const t=(x,y,label)=>`<text x="${X(x)}" y="${Y(y)}" font-family="DejaVu Sans" font-size="12">${label}</text>`
 const dash='fill="none" stroke="#888" stroke-dasharray="5 3"'
 if(sheet===86)return c(40,60,10,dash)+c(40,60,20,dash)+c(40,60,40,dash)+[[17,49],[60,40],[53,83]].map(([x,y])=>c(x,y,1,'fill="#999"')).join('')+t(97,70,'MERGED RINGS · 10cm from rim')+t(97,76,'GRAVITY · 30cm from rim')+t(97,82,'Example radius and moons')+t(97,88,'40cm to centre assumed')
 if(sheet===152)return t(75,95,'5cm ring width')+t(75,101,'25cm from centre')+t(75,107,'origin assumed')+t(4,67,'NECRONS')
 return ''
}
