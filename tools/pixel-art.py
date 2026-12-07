# Single source of truth for the site's pixel art. Generates src/components/pixel/sprites.js
# (run: python3 tools/pixel-art.py) and preview PNGs in tools/pixel-preview/. All drawings are original; one art pixel = one grid cell.
PAL = {  # shared palette (site palette + a few muted accents)
  'o': '#2a1a10',  # outline — dark umber, 1px everywhere
  'O': '#4a2e1c',  # soft outline / inner line
  'c': '#f2e8d2', 's': '#dcc9a0', 'S': '#b99a68',   # cream / shade / deep shade
  'g': '#dcb05a', 'G': '#b07a2a', 'h': '#f0d58a',   # gold / deep gold / highlight
  'q': '#c27f35', 'n': '#94461f',                    # ochre, sienna
  'r': '#b5432a', 'R': '#8a2f1e',                    # comb red (muted)
  'y': '#e3b341', 'Y': '#b98a24',                    # beak / legs
  'w': '#8a5a34', 'W': '#6a4226', 'L': '#b07a48',    # wood
  'v': '#7d8a43', 'V': '#56602c',                    # grass
  'p': '#e9dbbb', 'P': '#d5bd93',                    # parchment / sandstone
  'u': '#140d08', 'U': '#21150d',                    # umber backgrounds
  'b': '#6f86a0',                                    # muted blue (screen glow)
}
# chicken body keys: a=light, m=mid, d=dark (palette-swapped per breed)
BREEDS = {
  'cream':  {'a': '#f2e8d2', 'm': '#dcc9a0', 'd': '#b99a68'},
  'brown':  {'a': '#c98a52', 'm': '#a8683a', 'd': '#7a4524'},
  'grey':   {'a': '#c9c2b6', 'm': '#9a948a', 'd': '#6e675f'},
  'blue':   {'a': '#a9b8c8', 'm': '#7f93a8', 'd': '#58697c'},
  'golden': {'a': '#f0d58a', 'm': '#dcb05a', 'd': '#b07a2a'},
}

CHICKEN = {
 'idle': [
  "................",
  "..........oo....",
  ".........orro...",
  "........oaaaoo..",
  "........oaoaaoy.",
  "........oaaaayyo",
  "..o.....oaaaao..",
  ".oao...oaaaaao..",
  ".oaao.oaaaaaao..",
  ".omaaoaaaaaaaao.",
  ".omaaammmaaaaao.",
  "..omaammmmaaao..",
  "..odmmmmmmmdo...",
  "...oodddddoo....",
  ".....oy.oy......",
  "....oyy.yyo.....",
 ],
 'step': [
  "................",
  "..........oo....",
  ".........orro...",
  "........oaaaoo..",
  "........oaoaaoy.",
  "........oaaaayyo",
  "..o.....oaaaao..",
  ".oao...oaaaaao..",
  ".oaao.oaaaaaao..",
  ".omaaoaaaaaaaao.",
  ".omaaammmaaaaao.",
  "..omaammmmaaao..",
  "..odmmmmmmmdo...",
  "...oodddddoo....",
  "......oyoy......",
  ".....oyyyyo.....",
 ],
 'sleep': [
  "................",
  "................",
  "................",
  "................",
  "................",
  "..........oo....",
  ".........orro...",
  "..o.....oaaaoo..",
  ".oao...oaaaaaoy.",
  ".oaao.oaoooaayyo",
  ".omaaoaaaaaaao..",
  ".omaaammmaaaaao.",
  "..omaammmmaaaao.",
  "..odmmmmmmmmdo..",
  "...ooddddddoo...",
  ".....oooooo.....",
 ],
}
HEN = {  # the small hen: same family, scaled for scenes (11 x 10)
 'idle': [
  "......oo...",
  ".....orro..",
  ".....oaaoo.",
  ".o...oaoayy",
  "oao.oaaaao.",
  "omaoaaaaao.",
  "omammmaaao.",
  ".odmmmmdo..",
  "..ooooooo..",
  "...y..y....",
 ],
 'step': [
  "......oo...",
  ".....orro..",
  ".....oaaoo.",
  ".o...oaoayy",
  "oao.oaaaao.",
  "omaoaaaaao.",
  "omammmaaao.",
  ".odmmmmdo..",
  "..ooooooo..",
  "....yy.....",
 ],
 'sleep': [
  "...........",
  "...........",
  "...........",
  "......oo...",
  ".o...orro..",
  "oao.oaaaaoy",
  "omaoaooaao.",
  "omammmaaao.",
  ".odmmmmmdo.",
  "..ooooooo..",
 ],
 'peck': [
  "...........",
  "...........",
  "...........",
  ".o.........",
  "oao.oooo...",
  "omaoaaaaoo.",
  "omammmaaaor",
  ".odmmmmdoaao",
  "..oooooooaoy",
  "...y..y..oo.",
 ],
}

EGG = {
 'egg': [
  "...oo...",
  "..ohgo..",
  ".ohhggo.",
  ".ohgggo.",
  "ohhggGGo",
  "ohgggGGo",
  "ogggGGGo",
  "ogggGGGo",
  ".oGGGGo.",
  "..oooo..",
 ],
 'crack': [
  "...oo...",
  "..ohgo..",
  ".ohhggo.",
  ".ohoogo.",
  "oho..oGo",
  "ohgoGGGo",
  "ogggGGGo",
  "ogggGGGo",
  ".oGGGGo.",
  "..oooo..",
 ],
}
CHICK = [  # golden chick hatched out of the egg (10 wide)
  "...oooo...",
  "..ohhhho..",
  ".ohhohhoy.",
  ".ohhhhhyyo",
  "ohhhgggoo.",
  "oghggggGo.",
  ".oGgggGGo.",
  "..oooooo..",
  "...oy.oy..",
]
# Small Bagan-style stupa (bell dome on stepped terraces), lit from upper left
PAGODA = [  # Bagan stupa: htee finial, ringed spire, bell dome, three terraces, shrine door
  "...........o...........",
  "..........ogo..........",
  "...........o...........",
  "..........oho..........",
  "..........ogo..........",
  ".........oooo..........",
  ".........ohgGo.........",
  ".........ooooo.........",
  ".........ohgGo.........",
  "........ooooooo........",
  "........ohhgGGo........",
  "......ooohggGGooo......",
  ".....ohhhggggGGGGo.....",
  "....ohhgggggggGGGGo....",
  "....ohgggggggggGGGo....",
  "...ohhgggggggggGGGGo...",
  "...ohggggggggggGGGGo...",
  "..ooooooooooooooooooo..",
  "..ohhgggggggggggGGGGo..",
  ".ooooooooooooooooooooo.",
  ".ohhggggggggggggGGGGGo.",
  "ooooooooooooooooooooooo",
  "ohhgggggggoooggGGGGGGGo",
  "ohgggggggoUUUoGGGGGGGGo",
  "ohgggggggoUUUoGGGGGGGGo",
  "ooooooooooooooooooooooo",
]
STUPA_S = [  # small stupa for distant silhouettes
  "......o......",
  ".....oho.....",
  "......o......",
  ".....ogo.....",
  "....ooooo....",
  "....ohgGo....",
  "...ohhgGGo...",
  "..ohhggGGGo..",
  "..ohgggGGGo..",
  ".ooooooooooo.",
  ".ohhgggGGGGo.",
  "ooooooooooooo",
  "ohhggoooGGGGo",
  "ohggoUUUoGGGo",
  "ooooooooooooo",
]
# Wooden coop with a little ramp; the sign is drawn separately so text stays real
COOP = [
  ".........oooo..........",
  "........oLLLLo.........",
  ".......oLwwwwLo........",
  "......oLwwwwwwLo.......",
  ".....oLwwwwwwwwLo......",
  "....oLwwwwwwwwwwLo.....",
  "...oLwwwwwwwwwwwwLo....",
  "..oooooooooooooooooo...",
  "...oWwWwWwWwWwWwWwo....",
  "...oWwWwWoooooWwWwo....",
  "...oWwWwouuuuuowWwo....",
  "...oWwWwouuuuuowWwo....",
  "...oWwWwouuuuuowWwo....",
  "...oooooooooooooooo....",
  "..........oLo..........",
  ".........oLLo..........",
  "........oLLo...........",
]
SIGNPOST = [  # 2 posts; board is HTML text on a CSS pixel-bordered board
  "o..o",
]
GRASS = [
  ".v...v..",
  ".vV.vV.v",
  "vVVvVVvV",
]
FLOWER = [
  ".h.",
  "hgh",
  ".V.",
  ".V.",
]
# Profile workstation: desk, CRT-ish monitor showing a line of handwriting, lamp,
# a bundle of palm-leaf manuscripts tied with cord, a mug. 56 x 34.
DESK = [
  "......................................................o.",
  "...............oooooooooooooooooooo..................oho",
  "...............oSSSSSSSSSSSSSSSSSSo.................oggo",
  "...............oSuuuuuuuuuuuuuuuuSo................ohggGo",
  "...............oSuuuuuuuuuuuuuuuuSo...............oooooo.",
  "...............oSuuguuuuuuuuuuuuuSo...............o.o....",
  "...............oSugugugguuggugguuSo..............o..o....",
  "...............oSuggugugguguuguguSo.............o...o....",
  "...............oSuuuuuuuuuuuuuuuuSo............o....o....",
  "...............oSuccccccccccuuuuuSo............o....o....",
  "...............oSuuuuuuuuuuuuuuuuSo............o....o....",
  "...............oSSSSSSSSSSSSSSSSSSo............o....o....",
  "...............oooooooooooooooooooo............o....o....",
  ".......................oSSo....................o....o....",
  "..oooooooooooo.......ooSSSSoo.........oooo.....o....o....",
  ".oPPPPPPPPPPPPo.....oSSSSSSSSo.......occco...oooooooooo..",
  "oooooooooooooooo...oooooooooooo......occcoo..oWWWWWWWWo..",
  "opPPPPPPrPPPPPPo.....................occcoco.oooooooooo..",
  "oooooooooooooooo.....................occcoo..............",
  "opPPPPPPrPPPPPPPo....................oooo................",
  "oooooooooooooooooooooooooooooooooooooooooooooooooooooooooo",
  "oLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLo",
  "owwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwo",
  "oooooooooooooooooooooooooooooooooooooooooooooooooooooooooo",
  "..owo................................................owo..",
  "..owo................................................owo..",
  "..owo................................................owo..",
  "..owo................................................owo..",
  "..owo................................................owo..",
  "..owo................................................owo..",
  "..owo................................................owo..",
  "..oWo................................................oWo..",
  "..ooo................................................ooo..",
]
# Document markers for the research record and chronology (11 x 11)
MARK = {
 'journal': [  # bound journal, gold spine
  "..ooooooo..",
  ".ogoppppPo.",
  ".ogopoooPo.",
  ".ogoppppPo.",
  ".ogopoooPo.",
  ".ogoppppPo.",
  ".ogopoooPo.",
  ".ogoppppPo.",
  ".oGoPPPPPo.",
  "..ooooooo..",
  "...........",
 ],
 'conference': [  # lectern with a gold seal
  "...........",
  ".ooooooooo.",
  ".oLLLLLLLo.",
  ".ooooooooo.",
  "...owwwo...",
  "...owgwo...",
  "...owwwo...",
  "...owwwo...",
  "..ooooooo..",
  "..oWWWWWo..",
  "..ooooooo..",
 ],
 'patent': [  # certificate with ribboned seal
  "ooooooooo..",
  "oppppppPo..",
  "opoooopPo..",
  "oppppppPo..",
  "opooooooo..",
  "opppppoggo.",
  "oPPPPoghhgo",
  "ooooooggggo",
  "......orrro",
  "......or.ro",
  "......oo.oo",
 ],
 'dataset': [  # stack of three disks
  "..ooooooo..",
  ".ogggggggo.",
  ".oooooooooo",
  ".ohgggggGGo",
  ".oooooooooo",
  ".ohgggggGGo",
  ".oooooooooo",
  ".ohgggggGGo",
  "..ooooooo..",
  "...........",
  "...........",
 ],
 'research': [  # notebook with pencil
  ".oooooooo..",
  ".oppppppPo.",
  ".oPoooopPo.",
  ".oppppppPo.",
  ".oPooooopo.",
  ".oppppppPo.",
  ".oPooopPPo.",
  ".oppppppoyo",
  ".ooooooooyo",
  ".........oo",
  "...........",
 ],
 'teach': [  # slate with a Burmese-looking chalk loop
  "ooooooooooo",
  "oLLLLLLLLLo",
  "oLUUUUUUULo",
  "oLUccUUUULo",
  "oLUcUcUUULo",
  "oLUUccUcULo",
  "oLUUUUUccLo",
  "oLLLLLLLLLo",
  "ooooooooooo",
  "..o.....o..",
  "..o.....o..",
 ],
 'coop': [  # mini coop for DatarrX in the chronology
  ".....o.....",
  "....oLo....",
  "...oLwLo...",
  "..oLwwwLo..",
  ".oLwwwwwLo.",
  "ooooooooooo",
  ".oWwoooWwo.",
  ".oWwouoWwo.",
  ".oWwouoWwo.",
  ".ooooooooo.",
  "...........",
 ],
}

def _peck():
    idle=[list(r) for r in CHICKEN['idle']]
    out=[r[:] for r in idle]
    # head + neck (cols 8..15, rows 1..5) bob down 3 rows, beak tips to the ground
    for y in range(1,9):
        for x in range(8,16): out[y][x]='.' if y<6 else out[y][x]
    for y in range(1,6):
        for x in range(8,16):
            if idle[y][x]!='.': out[y+3][x]=idle[y][x]
    out[9][8]='o'; out[10][13]='a'; out[10][14]='o'
    return [''.join(r) for r in out]
CHICKEN['peck']=_peck()

def _lamp(rows):
    rows=[list(r) for r in rows]
    for y in range(5,15):
        for x in range(44,len(rows[y])):
            if rows[y][x]=='o': rows[y][x]='S'
    return [''.join(r) for r in rows]
DESK=_lamp(DESK)

def pad(rows):
    w=max(len(r) for r in rows); return [r.ljust(w,'.') for r in rows]

def all_sprites():
    d = {}
    for k,v in HEN.items(): d['hen_'+k]=v
    for k,v in EGG.items(): d['egg_'+k]=v
    d['chick']=CHICK; d['pagoda']=PAGODA; d['stupa_s']=STUPA_S; d['grass']=GRASS
    for k,v in MARK.items(): d['mark_'+k]=v
    return {k: pad(v) for k,v in d.items()}

def check():
    for name, rows in all_sprites().items():
        w={len(r) for r in rows}
        if len(w)!=1: print('RAGGED', name, [ (i,len(r)) for i,r in enumerate(rows)])
        for r in rows:
            for ch in r:
                if ch!='.' and ch not in PAL and ch not in 'amd': print('BADKEY', name, ch)

def png(rows, path, scale=8, breed='cream', bg=None):
    from PIL import Image
    H=len(rows); W=len(rows[0]); im=Image.new('RGBA',(W*scale,H*scale),bg or (0,0,0,0))
    pal={**PAL, **BREEDS[breed]}
    px=im.load()
    for y,r in enumerate(rows):
        for x,ch in enumerate(r):
            if ch=='.': continue
            c=pal[ch].lstrip('#'); col=tuple(int(c[i:i+2],16) for i in (0,2,4))+(255,)
            for dy in range(scale):
                for dx in range(scale): px[x*scale+dx,y*scale+dy]=col
    im.save(path)



ROOM_SRC = r'''
# The Profile room: a layered, grounded pixel scene (104 x 70 art pixels).
# Static base + swappable layers (window day/night, screen pages, lamp light,
# steam). Every layer is the same size so they stack at (0,0).
W, H = 104, 70
import os
LOGO_SRC = os.environ.get('DATARRX_LOGO', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'datarrx-logo.png'))
EXTRA_PAL = {
  'k': '#1a110b',  # wall speckle
  'j': '#2b1b11',  # wainscot
  'f': '#4a2e1c', 'F': '#3a2416', 'e': '#5a3822',   # floor planks / seams / highlight
  'N': '#1d2532', 'M': '#2a3446',                    # night sky / horizon haze
  'D': '#9fb0ba', 'E': '#c9c2a6',                    # day sky / day horizon
  'x': '#5f171e', 'X': '#f7f1e3',                    # DatarrX maroon / white
  'l': '#f6dc8e',                                    # lamp light
  'i': '#3c2618',                                    # deep shadow
  'K': '#2f3a2a',                                    # screen glass dark
  't': '#8fd0a0',                                    # unused safety
}
def _logo():
    # 24 x 24: the logo's silhouette sampled from the supplied artwork, with the
    # centre D redrawn by hand on the same grid (pixel squares, stem, bowl and
    # counter at their measured positions).
    from PIL import Image
    im=Image.open(LOGO_SRC).convert('L').resize((24,24),Image.BOX); px=im.load()
    g=[['X' if px[x,y]>128 else 'x' for x in range(24)] for y in range(24)]
    D={9:"XXxXxxXX",10:"XxXXxxxX",11:"XXxxXxxX",12:"XXxxXxxX",13:"XxXXxxxX",14:"XXxXxxXX"}
    for y,r in D.items():
        for i,ch in enumerate(r): g[y][9+i]=ch
    return [''.join(r) for r in g]
LOGO = _logo()

def blank(): return [['.']*W for _ in range(H)]
def rect(g,x0,y0,x1,y1,k):
    for y in range(max(0,y0),min(H,y1+1)):
        for x in range(max(0,x0),min(W,x1+1)): g[y][x]=k
def put(g,x,y,k):
    if 0<=x<W and 0<=y<H: g[y][x]=k
def stamp(g,x0,y0,rows):
    for y,r in enumerate(rows):
        for x,ch in enumerate(r):
            if ch!='.': put(g,x0+x,y0+y,ch)
def rows(g): return [''.join(r) for r in g]

def base():
    g=blank()
    # wall with a faint plaster speckle (deterministic)
    rect(g,0,0,W-1,53,'U')
    for y in range(0,40):
        for x in range(W):
            if (x*7+y*13)%37==0 or (x*11+y*5)%53==0: g[y][x]='k'
    # wainscot panels
    rect(g,0,40,W-1,53,'j'); rect(g,0,40,W-1,40,'w'); rect(g,0,41,W-1,41,'O')
    for x in range(6,W,14): rect(g,x,43,x,52,'i'); rect(g,x+1,43,x+1,52,'O')
    # baseboard + floor planks
    rect(g,0,54,W-1,55,'W'); rect(g,0,54,W-1,54,'w')
    rect(g,0,56,W-1,H-1,'f')
    for i,y in enumerate(range(58,H,4)):
        rect(g,0,y,W-1,y,'F')
        off=(i*11)%17
        for x in range(off,W,17): put(g,x,y+1,'F'); put(g,x,y+2,'F'); put(g,x,y+3,'F')
    for x in range(0,W,9): put(g,x,57,'e')
    # rug (Burmese-ish stepped border) — sienna with gold steps
    rect(g,20,61,92,66,'n'); rect(g,20,61,92,61,'R'); rect(g,20,66,92,66,'R')
    for x in range(22,91,4): put(g,x,63,'g'); put(g,x+1,64,'g'); put(g,x+2,63,'g')
    rect(g,19,62,19,65,'q'); rect(g,93,62,93,65,'q')

    # ---- window frame (glass is a layer) x4..25 y6..29
    rect(g,3,5,26,30,'W'); rect(g,4,6,25,29,'o')
    rect(g,3,5,26,5,'L'); rect(g,3,31,27,32,'L'); rect(g,3,33,27,33,'W')   # sill
    # ---- shelf with books and a palm-leaf bundle, x30..56
    rect(g,30,15,57,16,'L'); rect(g,30,17,57,17,'W')
    stamp(g,32,18,["oo","Wo","o."]); stamp(g,54,18,["oo","oW",".o"])
    books=[('n',7),('g',9),('q',8),('S',7),('b',9),('n',8),('G',6)]
    x=31
    for c,h in books:
        rect(g,x,15-h,x+1,14,c); put(g,x,15-h,'o'); put(g,x+1,15-h,'o')
        rect(g,x,15-h+2,x+1,15-h+2,'h' if c in 'gG' else 'c')
        x+=3 if c!='S' else 2
    # leaning book
    stamp(g,x+1,8,["....oo","...oqo","..oqo.",".oqo..","oqo...","oo...."])
    # palm-leaf bundle lying flat, tied with red cord
    rect(g,44,12,56,14,'p'); rect(g,44,12,56,12,'c'); rect(g,44,14,56,14,'P')
    rect(g,43,12,43,14,'w'); rect(g,57,12,57,14,'w')
    rect(g,49,11,49,14,'r'); rect(g,52,11,52,14,'r')
    # ---- framed DatarrX logo x64..87 y4..27
    FX,FY=74,1
    rect(g,FX,FY,FX+27,FY+27,'o'); rect(g,FX+1,FY+1,FX+26,FY+26,'g')
    rect(g,FX+1,FY+1,FX+26,FY+1,'h'); rect(g,FX+1,FY+1,FX+1,FY+26,'h'); rect(g,FX+26,FY+2,FX+26,FY+26,'G'); rect(g,FX+2,FY+26,FX+26,FY+26,'G')
    stamp(g,FX+2,FY+2,LOGO)
    rect(g,FX+1,FY+28,FX+27,FY+28,'k')                    # shadow under the frame
    put(g,FX+13,0,'o'); put(g,FX+14,0,'o')                 # hanging wire
    # ---- chair (side view, facing the desk) x93..101
    rect(g,98,31,100,52,'W'); rect(g,98,31,98,52,'w')          # back post
    rect(g,94,38,101,40,'w'); rect(g,94,38,101,38,'L')          # seat
    rect(g,95,41,96,58,'W'); rect(g,99,41,100,58,'W')           # legs
    rect(g,96,46,99,46,'W')
    for y in (32,35): rect(g,97,y,97,y+1,'W')
    # ---- desk x26..92, top y38-39
    rect(g,25,37,93,37,'L'); rect(g,25,38,93,39,'w'); rect(g,25,39,93,39,'W')
    rect(g,26,40,43,58,'w'); rect(g,26,40,26,58,'L'); rect(g,43,40,43,58,'W')   # pedestal
    rect(g,26,58,43,58,'W')
    for y0 in (42,47):
        rect(g,28,y0,41,y0+3,'W'); rect(g,29,y0+1,40,y0+2,'w'); put(g,34,y0+1,'g'); put(g,35,y0+1,'g')
    rect(g,28,52,41,55,'W'); rect(g,29,53,40,54,'w'); put(g,34,53,'g'); put(g,35,53,'g')
    rect(g,88,40,90,58,'w'); rect(g,90,40,90,58,'W'); rect(g,88,40,88,58,'L')    # leg
    rect(g,44,40,87,41,'W')                                                      # apron
    rect(g,44,42,87,53,'i')                                                      # under-desk shade (wall)
    rect(g,44,42,87,43,'k')
    # floor shadows (ground everything)
    rect(g,24,59,46,59,'i'); rect(g,86,59,92,59,'i'); rect(g,93,59,102,59,'i')
    # ---- monitor x46..71 y20..34, stand
    rect(g,46,20,71,34,'o'); rect(g,47,21,70,33,'S'); rect(g,47,21,70,21,'c'); rect(g,47,21,47,33,'c')
    rect(g,48,22,69,32,'K')                      # glass (pages are layers)
    put(g,69,33,'g')                              # power light
    rect(g,56,35,61,35,'S'); rect(g,55,36,62,36,'S'); rect(g,55,36,62,36,'P')
    # keyboard
    rect(g,48,36,54,36,'o'); rect(g,63,36,68,36,'o')
    for x in range(48,55,2): put(g,x,36,'S')
    for x in range(63,69,2): put(g,x,36,'S')
    # ---- manuscripts stack x28..42 y32..36
    for i,y in enumerate((33,35)):
        rect(g,28+i,y,42-i,y+1,'p'); rect(g,28+i,y,42-i,y,'c'); put(g,27+i,y,'w'); put(g,27+i,y+1,'w'); put(g,43-i,y,'w'); put(g,43-i,y+1,'w')
        put(g,34,y,'r'); put(g,34,y+1,'r')
    rect(g,30,31,40,32,'P'); rect(g,30,31,40,31,'p'); put(g,35,31,'r'); put(g,35,32,'r')
    # ---- mug x73..77
    stamp(g,72,32,["oooo.","occo.","occoo","occo.o","occoo","oooo."])
    # ---- lamp (off state is drawn here; light is a layer)
    rect(g,82,36,89,36,'o'); rect(g,83,35,88,35,'o'); rect(g,84,35,87,35,'W')
    rect(g,87,31,87,34,'S')
    for i in range(3): put(g,86-i,30-i,'S')           # arm up-left
    stamp(g,77,29,["..oooo.",".oGGGGo","oGGGGGo","ooooooo"])  # shade
    # ---- potted plant, floor left x4..12
    stamp(g,4,48,["..v..v...","v.vV.vV.v",".vVvvVvV.","vVvVvvVvV",".vVvVVvv.","..oooooo.","..oqqqqo.","..oqqnqo.","..oqqqqo.","...oooo.."])
    rect(g,5,58,13,58,'i')
    return g

def window(day=False):
    g=blank()
    sky='D' if day else 'N'; hz='E' if day else 'M'
    rect(g,5,7,24,28,sky); rect(g,5,22,24,28,hz)
    if day:
        stamp(g,19,9,[".hh.","hhhh","hhhh",".hh."])
        for x,y in ((8,10),(9,10),(10,10),(9,9),(13,13),(14,13),(15,13)): put(g,x,y,'c')
    else:
        stamp(g,17,9,[".cc.","cc..","cc..",".cc."])
        for x,y in ((7,9),(11,12),(14,8),(8,16),(22,15),(12,18)): put(g,x,y,'c')
    # Bagan on the horizon (silhouettes)
    sil='S' if day else 'o'
    stamp(g,6,19,["...o...","..ooo..","..ooo..",".ooooo.","ooooooo"]) if not day else None
    for x0,hgt in ((6,7),(14,9),(19,5)):
        top=28-hgt
        for i in range(hgt):
            w=max(0,(i*2)//3)
            rect(g,x0+3-w,top+i,x0+3+w,top+i,'i' if day else 'o')
        put(g,x0+3,top-1,'i' if day else 'o')
    rect(g,5,27,24,28,'i' if day else 'o')
    # mullions over glass
    rect(g,14,7,15,28,'L'); rect(g,5,17,24,17,'L')
    return g

def screen(page):
    g=blank()
    if page=='line':   # a line of handwriting being labelled
        stamp(g,49,23,[
          "..g.................",
          ".g.g.gg..g...gg..g..",
          "g..g.g.gg.g.g..g.g.g",
          ".gg...g...gg....g..g"])
        rect(g,49,28,62,28,'c'); rect(g,49,30,57,30,'S')
    elif page=='digits':  # a digit grid with a prediction bar
        stamp(g,49,23,[
          ".ccc.",
          "c...c",
          "...c.",
          ".cc..",
          "...c.",
          "c...c",
          ".ccc."])
        rect(g,57,24,68,24,'g'); rect(g,57,26,61,26,'S'); rect(g,57,28,59,28,'S'); rect(g,57,30,58,30,'S')
    elif page=='bars':    # an ensemble's feature importances, longest first
        for i,(n,k) in enumerate(((18,'g'),(14,'g'),(10,'q'),(7,'q'),(5,'S'))):
            put(g,49,23+2*i,'S'); rect(g,50,23+2*i,50+n,23+2*i,k)
    elif page=='loss':    # a falling loss curve
        pts=[(49,23),(51,25),(53,27),(55,28),(57,29),(60,30),(63,30),(66,31),(68,31)]
        for (x0,y0),(x1,y1) in zip(pts,pts[1:]):
            for t in range(0,11):
                put(g,round(x0+(x1-x0)*t/10),round(y0+(y1-y0)*t/10),'g')
        rect(g,48,32,69,32,'S')
    return g

def lamp_light():
    g=blank()
    stamp(g,78,33,[".lllll."])
    for y in range(34,37):
        spread=(y-33)+2
        for x in range(80-spread,82+spread+1):
            if (x+y)%2==0: put(g,x,y,'l')
    rect(g,70,37,92,37,'l')
    return g

def steam(frame):
    g=blank()
    pts=[(73,30),(74,29),(73,28),(74,27)] if frame==0 else [(74,30),(73,29),(74,28),(75,26)]
    for x,y in pts: put(g,x,y,'c')
    return g

def sprites():
    return {
      'room': rows(base()),
      'room_window_night': rows(window(False)),
      'room_window_day': rows(window(True)),
      'room_screen_line': rows(screen('line')),
      'room_screen_digits': rows(screen('digits')),
      'room_screen_loss': rows(screen('loss')),
      'room_screen_bars': rows(screen('bars')),
      'room_light': rows(lamp_light()),
      'room_steam0': rows(steam(0)),
      'room_steam1': rows(steam(1)),
    }

'''
YARD_SRC = r'''
W, H = 100, 34
FONT5 = {
 'D':['11110','10001','10001','10001','10001','10001','11110'],
 'A':['01110','10001','10001','11111','10001','10001','10001'],
 'T':['11111','00100','00100','00100','00100','00100','00100'],
 'R':['11110','10001','10001','11110','10100','10010','10001'],
 'X':['10001','10001','01010','00100','01010','10001','10001'],
 'a':['00000','00000','01110','00001','01111','10001','01111'],
 't':['00100','00100','01110','00100','00100','00100','00011'],
 'r':['00000','00000','10110','11001','10000','10000','10000'],
}
def blank(): return [['.']*W for _ in range(H)]
def rect(g,x0,y0,x1,y1,k):
    for y in range(max(0,y0),min(H,y1+1)):
        for x in range(max(0,x0),min(W,x1+1)): g[y][x]=k
def put(g,x,y,k):
    if 0<=x<W and 0<=y<H: g[y][x]=k
def stamp(g,x0,y0,rows):
    for y,r in enumerate(rows):
        for x,ch in enumerate(r):
            if ch!='.': put(g,x0+x,y0+y,ch)
def yard():
    g=blank()
    # ground: grass lip, soil, a few stones
    rect(g,0,27,W-1,H-1,'f'); rect(g,0,27,W-1,28,'v'); rect(g,0,29,W-1,29,'V')
    for x in range(0,W,5): put(g,x,26,'v'); put(g,x+2,26,'V')
    for x,y in ((9,31),(31,32),(58,31),(77,32),(86,30)): put(g,x,y,'F'); put(g,x+1,y,'e')
    # fence behind (left)
    for x in range(0,22,5):
        rect(g,x,17,x+1,26,'w'); put(g,x,16,'L'); put(g,x+1,16,'W'); rect(g,x+1,17,x+1,26,'W')
    rect(g,0,19,21,19,'L'); rect(g,0,23,21,23,'L')
    # coop x22..46 (roof, plank walls, door, window, ramp on the ground)
    stamp(g,22,4,[
      "...........oo...........",
      "..........oLLo..........",
      ".........oLwwLo.........",
      "........oLwwwwLo........",
      ".......oLwwwwwwLo.......",
      "......oLwwwwwwwwLo......",
      ".....oLwwwwwwwwwwLo.....",
      "....oLwwwwwwwwwwwwLo....",
      "...oooooooooooooooooo...",
      "....oWwWwWwWwWwWwWwo....",
      "....oWwWoooWwWwWwWwo....",
      "....oWwWohoWwooooowo....",
      "....oWwWoooWwouuuowo....",
      "....oWwWwWwWwouuuowo....",
      "....oWwWwWwWwouuuowo....",
      "....oWwWwWwWwouuuowo....",
      "....oWwWwWwWwouuuowo....",
      "....ooooooooooooooooo...",
    ])
    # ramp down to the ground from the door
    for i in range(6): rect(g,40+i,22+i//2,41+i,22+i//2,'L'); put(g,40+i,23+i//2,'W')
    # signpost x51..99: board with pixel lettering, two posts into the ground
    rect(g,51,4,99,16,'o'); rect(g,52,5,98,15,'w'); rect(g,52,5,98,5,'L'); rect(g,52,15,98,15,'W')
    x=55
    for ch in 'DatarrX':
        k='h' if ch=='X' else 'c'
        for yy,row in enumerate(FONT5[ch]):
            for xx,b in enumerate(row):
                if b=='1': put(g,x+xx,7+yy,k)
        x+=6
    rect(g,57,17,58,27,'W'); rect(g,57,17,57,27,'w')
    rect(g,91,17,92,27,'W'); rect(g,91,17,91,27,'w')
    # grass tufts and two flowers in front
    stamp(g,48,24,[".v..v.","vVvvVv"]); stamp(g,66,24,["v.v.","VvVv"])
    stamp(g,76,22,[".h.","hgh",".V.",".V."]); stamp(g,13,23,[".h.","hgh",".V.",".V."])
    return [''.join(r) for r in g]
'''

def yard_sprite():
    ns={}
    exec(YARD_SRC, ns)
    return {'yard': ns['yard']()}

def room_sprites():
    ns={'__file__': __file__}
    exec(ROOM_SRC, ns)
    return ns['sprites'](), ns['EXTRA_PAL']

def emit_js(path):
    import json
    d=all_sprites()
    rs, extra = room_sprites()
    d.update(rs)
    d.update(yard_sprite())
    PAL.update(extra)
    lines=['// Generated by pixel/art.py — original pixel art for the portfolio. Do not edit by hand.',
           '// One string per row; "." is transparent; letters index PAL (a/m/d are breed colours).',
           'export const PAL = '+json.dumps(PAL)+'',
           'export const BREEDS = '+json.dumps(BREEDS)+'',
           'export const SPRITES = {']
    for k,v in d.items():
        lines.append(f'  {k}: '+json.dumps(v)+',')
    lines.append('}')
    open(path,'w').write('\n'.join(lines)+'\n')


if __name__=='__main__':
    import os
    from PIL import Image
    check()
    ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    OUT=os.path.join(ROOT,'tools','pixel-preview'); os.makedirs(OUT,exist_ok=True)
    emit_js(os.path.join(ROOT,'src','components','pixel','sprites.js'))
    sheet=Image.new('RGB',(1400,1300),(20,13,8)); x=y=10
    def put(path):
        global x,y
        im=Image.open(path)
        if x+im.width>1390: x=10; y+=150
        sheet.paste(im,(x,y),im); x+=im.width+16
    for b in BREEDS:
        for st in HEN:
            f=os.path.join(OUT,f'hen_{b}_{st}.png'); png(pad(HEN[st]), f, 8, b); put(f)
    x=10; y+=150
    for name,rows in all_sprites().items():
        if name.startswith('hen'): continue
        f=os.path.join(OUT,f'{name}.png'); png(rows, f, 4 if name=='desk' else 8); put(f)
    sheet.save(os.path.join(OUT,'sheet.png'))
