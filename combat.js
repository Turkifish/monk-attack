const Engine={
 defaults:{level:15,bab:15,str:5,aomf:3,focus:1,runeforge:1,wrath:1,diceN:2,diceM:10,flurry:2,powerHit:4,powerDmg:8,critMin:19,critMult:2,critFocus:4,styles:2,kiMax:16,jabbing:true},
 char:o=>({...Engine.defaults,...o.character}),
 top(o){let c=this.char(o);return c.bab+c.str+c.aomf+c.focus+c.runeforge+c.wrath+o.atk+(o.bane?2:0)+(o.speed?1:0)-(o.power?c.powerHit:0)},
 hit:(r,b,ac)=>r===20||(r!==1&&r+b>=ac),
 sequence(o){let q=[],n=0,t=this.top(o),c=this.char(o);const add=(label,b=t,extra=false)=>q.push({label,b,n:extra?null:++n});if(o.single){add('Single attack');return q}if(o.flurry)for(let i=0;i<c.flurry;i++)add('Flurry');if(o.ki)add('Ki');if(o.medusa==='start'){add('Medusa',t,true);add('Medusa',t,true)}if(o.speed)add('Haste');for(let i=0;i<Math.max(1,Math.min(4,Math.ceil(c.bab/5)));i++)add('Iterative',t-5*i);return q},
 flat(o,s=0){let c=this.char(o);return c.str+c.aomf+c.runeforge+c.wrath+o.dmg+(o.power?c.powerDmg:0)+(o.bane?2:0)+(o.hammer?s:0)},
 extras(o,h=0){return [['Fire',o.fire?1:0],['Cold',o.cold?1:0],['Bane',o.bane?1:0],['Jabbing',this.char(o).jabbing?(h===0?0:h===1?2:4):0]].filter(x=>x[1])},
 formula(o){let c=this.char(o),f=this.flat(o);return `${c.diceN}d${c.diceM} ${f<0?'-':'+'} ${Math.abs(f)}`+this.extras(o).map(([name,n])=>` + ${n}d6 ${name.toLowerCase()}`).join('')},
 damage(o,h,s,crit,roll){let c=this.char(o),base=roll(c.diceN,c.diceM),flat=this.flat(o,s),parts=[`${c.diceN}d${c.diceM}: ${base}`,`Flat: ${flat}`];if(o.hammer&&s)parts.push(`Hammer included: +${s}`);let total=(base+flat)*(crit?c.critMult:1);if(crit)parts.push(`Critical ×${c.critMult}`);for(let [name,n] of this.extras(o,h)){let v=roll(n,6);total+=v;parts.push(`${name} ${n}d6: ${v}`)}return {total,parts}}
};if(typeof module!=='undefined')module.exports=Engine;
