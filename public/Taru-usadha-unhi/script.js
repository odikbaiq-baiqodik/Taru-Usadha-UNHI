(function(){
    var script = {
 "start": "this.playAudioList([this.audio_3398E077_3FCF_AA78_41C9_BFCCFC3466AC]); this.init()",
 "vrPolyfillScale": 0.5,
 "data": {
  "name": "Player445"
 },
 "children": [
  "this.MainViewer",
  "this.Container_33639262_3C5A_56B1_41C4_E426F844BEA2",
  "this.Container_2CBBFE3B_3F7D_3F86_4192_4E9F672E212F",
  "this.veilPopupPanorama",
  "this.zoomImagePopupPanorama",
  "this.closeButtonPopupPanorama"
 ],
 "id": "rootPlayer",
 "width": "100%",
 "paddingBottom": 0,
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "paddingRight": 0,
 "overflow": "visible",
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "top",
 "minHeight": 20,
 "propagateClick": false,
 "backgroundPreloadEnabled": true,
 "buttonToggleMute": "this.IconButton_2CBA1E3B_3F7D_3F86_41C3_8BCB4E7B0110",
 "definitions": [{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 96.06,
  "hfov": 129,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_540D9A07_4377_818D_41BA_3BE5E96E6BC2",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "rotationY": 0,
 "rotationX": 0,
 "hfov": 10.25,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "popupMaxWidth": "95%",
 "yaw": -18.63,
 "popupDistance": 100,
 "hideEasing": "cubic_out",
 "id": "popup_2CE4D0A1_3F20_0E4E_41CA_0207E4139365",
 "class": "PopupPanoramaOverlay",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/popup_2CE4D0A1_3F20_0E4E_41CA_0207E4139365_0_0.png",
    "width": 1024,
    "class": "ImageResourceLevel",
    "height": 768
   },
   {
    "url": "media/popup_2CE4D0A1_3F20_0E4E_41CA_0207E4139365_0_1.png",
    "width": 512,
    "class": "ImageResourceLevel",
    "height": 384
   }
  ]
 },
 "pitch": 5.1,
 "hideDuration": 500,
 "showDuration": 500,
 "popupMaxHeight": "95%"
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B3554030_94B1_3834_41C9_475DE0CD0469",
 "class": "SlideInEffect"
},
{
 "audio": {
  "mp3Url": "media/audio_2FD1B9D6_3EF6_7C39_41CE_EF543FEA4676.mp3",
  "oggUrl": "media/audio_2FD1B9D6_3EF6_7C39_41CE_EF543FEA4676.ogg",
  "class": "AudioResource"
 },
 "data": {
  "label": "Ketapang.m4a"
 },
 "id": "audio_2FD1B9D6_3EF6_7C39_41CE_EF543FEA4676",
 "class": "MediaAudio",
 "autoplay": true
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B6258D2F_9491_082B_41DE_9AF337AA3DF5",
 "class": "SlideInEffect"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": -152.72,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_54D70A39_4377_8185_41A6_D695F4E28DD8",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": -38.47,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_592E7C19_4377_8185_41C7_1E5785F9D134",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30E67D7E_3A60_312B_41C8_4684C9090882_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30E67D7E_3A60_312B_41C8_4684C9090882_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30E67D7E_3A60_312B_41C8_4684C9090882_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30E67D7E_3A60_312B_41C8_4684C9090882_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30E67D7E_3A60_312B_41C8_4684C9090882_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30E67D7E_3A60_312B_41C8_4684C9090882_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30E67D7E_3A60_312B_41C8_4684C9090882_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30E67D7E_3A60_312B_41C8_4684C9090882_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30E67D7E_3A60_312B_41C8_4684C9090882_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30E67D7E_3A60_312B_41C8_4684C9090882_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30E67D7E_3A60_312B_41C8_4684C9090882_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30E67D7E_3A60_312B_41C8_4684C9090882_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30E67D7E_3A60_312B_41C8_4684C9090882_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30E67D7E_3A60_312B_41C8_4684C9090882_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30E67D7E_3A60_312B_41C8_4684C9090882_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30E67D7E_3A60_312B_41C8_4684C9090882_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30E67D7E_3A60_312B_41C8_4684C9090882_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30E67D7E_3A60_312B_41C8_4684C9090882_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30E67D7E_3A60_312B_41C8_4684C9090882_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30E67D7E_3A60_312B_41C8_4684C9090882_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30E67D7E_3A60_312B_41C8_4684C9090882_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30E67D7E_3A60_312B_41C8_4684C9090882_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30E67D7E_3A60_312B_41C8_4684C9090882_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30E67D7E_3A60_312B_41C8_4684C9090882_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_30E67D7E_3A60_312B_41C8_4684C9090882_t.jpg"
  }
 ],
 "label": "IMG_20260512_173311_806",
 "hfov": 360,
 "overlays": [
  "this.overlay_16D847F3_3DD9_1618_41A3_773373E32B47",
  "this.overlay_1155DAE0_3DE7_1E39_41CC_0B3170517810",
  "this.overlay_139BDFD9_3DE7_1608_41B7_4A3AA42A3BCA",
  "this.popup_3005527E_3F20_72B5_41B0_888AB65749AA"
 ],
 "id": "panorama_30E67D7E_3A60_312B_41C8_4684C9090882",
 "pitch": 0,
 "adjacentPanoramas": [
  {
   "backwardYaw": -113.01,
   "yaw": 85.86,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_3036FDB9_3A61_F129_41BE_AA107B11A049"
  },
  {
   "backwardYaw": 103.85,
   "yaw": -95.06,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_303AE719_3A63_D2E9_41CD_1427C7646CF9"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "partial": false,
 "class": "Panorama",
 "thumbnailUrl": "media/panorama_30E67D7E_3A60_312B_41C8_4684C9090882_t.jpg"
},
{
 "rotationY": 0,
 "rotationX": 0,
 "hfov": 3.44,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "popupMaxWidth": "95%",
 "yaw": -123.25,
 "popupDistance": 100,
 "hideEasing": "cubic_out",
 "id": "popup_314B3CA5_3EDA_AA7F_41B7_EE03DF934DBA",
 "class": "PopupPanoramaOverlay",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/popup_314B3CA5_3EDA_AA7F_41B7_EE03DF934DBA_0_0.png",
    "width": 1024,
    "class": "ImageResourceLevel",
    "height": 768
   },
   {
    "url": "media/popup_314B3CA5_3EDA_AA7F_41B7_EE03DF934DBA_0_1.png",
    "width": 512,
    "class": "ImageResourceLevel",
    "height": 384
   }
  ]
 },
 "pitch": -5.73,
 "hideDuration": 500,
 "showDuration": 500,
 "popupMaxHeight": "95%"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": -147.33,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_541ADA11_4377_8185_41C6_125D99444C0F",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 0,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "panorama_303B1AF5_3A63_D339_41C2_0BC19F4940EE_camera",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "rotationY": 0,
 "rotationX": 0,
 "hfov": 10.26,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "popupMaxWidth": "95%",
 "yaw": -11.84,
 "popupDistance": 100,
 "hideEasing": "cubic_out",
 "id": "popup_31CF85B0_3EF2_9479_41C9_B2D1A357E64C",
 "class": "PopupPanoramaOverlay",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/popup_31CF85B0_3EF2_9479_41C9_B2D1A357E64C_0_0.png",
    "width": 1024,
    "class": "ImageResourceLevel",
    "height": 768
   },
   {
    "url": "media/popup_31CF85B0_3EF2_9479_41C9_B2D1A357E64C_0_1.png",
    "width": 512,
    "class": "ImageResourceLevel",
    "height": 384
   }
  ]
 },
 "pitch": 4.48,
 "hideDuration": 500,
 "showDuration": 500,
 "popupMaxHeight": "95%"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": -147.95,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_54E81A19_4377_8182_417D_1FFB5DF91D9E",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 136.94,
  "hfov": 129,
  "class": "PanoramaCameraPosition",
  "pitch": 6.45
 },
 "id": "panorama_3004D1FB_3A60_5129_419B_DFA67A89D712_camera",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 83.43,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_5BD77AFE_4377_867F_41D0_D78C5792DB89",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B3FEF8A1_94B1_08D4_41E1_B824963794F5",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 0,
  "hfov": 129,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "panorama_3018EDA0_3A60_51D8_41C5_079B6892BF39_camera",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 89.4,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_5A0A7B9C_4377_8682_419A_0EB35B67D6D7",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 97.77,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_5AE87BAD_4377_8682_41B8_EB31F63F8ADF",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "viewerArea": "this.MainViewer",
 "buttonZoomIn": "this.IconButton_2CBA0E3B_3F7D_3F86_41C1_F095E6015E30",
 "buttonZoomOut": "this.IconButton_2CBACE3B_3F7D_3F86_418B_9E396388AB00",
 "id": "MainViewerMapPlayer",
 "class": "MapPlayer",
 "movementMode": "constrained"
},
{
 "id": "album_26FBF66D_3C75_FEB3_41B8_C667F4A79E89",
 "class": "PhotoAlbum",
 "playList": "this.album_26FBF66D_3C75_FEB3_41B8_C667F4A79E89_AlbumPlayList",
 "label": "Photo Album Pohon Jarak",
 "thumbnailUrl": "media/album_26FBF66D_3C75_FEB3_41B8_C667F4A79E89_t.png"
},
{
 "rotationY": 0,
 "rotationX": 0,
 "hfov": 10.2,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "popupMaxWidth": "95%",
 "yaw": -16.99,
 "popupDistance": 100,
 "hideEasing": "cubic_out",
 "id": "popup_2CEF6686_3EF7_9419_41A4_5E2131EF926D",
 "class": "PopupPanoramaOverlay",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/popup_2CEF6686_3EF7_9419_41A4_5E2131EF926D_0_0.png",
    "width": 1024,
    "class": "ImageResourceLevel",
    "height": 768
   },
   {
    "url": "media/popup_2CEF6686_3EF7_9419_41A4_5E2131EF926D_0_1.png",
    "width": 512,
    "class": "ImageResourceLevel",
    "height": 384
   }
  ]
 },
 "pitch": 7.91,
 "hideDuration": 500,
 "showDuration": 500,
 "popupMaxHeight": "95%"
},
{
 "audio": {
  "mp3Url": "media/audio_31925079_3C57_582D_41C6_698D23301E63.mp3",
  "oggUrl": "media/audio_31925079_3C57_582D_41C6_698D23301E63.ogg",
  "class": "AudioResource"
 },
 "data": {
  "label": "Audio1"
 },
 "id": "audio_31925079_3C57_582D_41C6_698D23301E63",
 "class": "PanoramaAudio",
 "autoplay": true
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_896FA3EA_9493_3854_41BE_C6AF134EA53D",
 "class": "SlideInEffect"
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_898D54CF_9493_386B_41C9_EE8C51220E79",
 "class": "SlideInEffect"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 3.29,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_5B934B3E_4377_87FF_41C6_48E5FD094655",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "rotationY": 0,
 "rotationX": 0,
 "hfov": 10.22,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "popupMaxWidth": "95%",
 "yaw": -7.31,
 "popupDistance": 100,
 "hideEasing": "cubic_out",
 "id": "popup_3005527E_3F20_72B5_41B0_888AB65749AA",
 "class": "PopupPanoramaOverlay",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/popup_3005527E_3F20_72B5_41B0_888AB65749AA_0_0.png",
    "width": 1024,
    "class": "ImageResourceLevel",
    "height": 768
   },
   {
    "url": "media/popup_3005527E_3F20_72B5_41B0_888AB65749AA_0_1.png",
    "width": 512,
    "class": "ImageResourceLevel",
    "height": 384
   }
  ]
 },
 "pitch": 7.09,
 "hideDuration": 500,
 "showDuration": 500,
 "popupMaxHeight": "95%"
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_8AF862CB_9491_386B_41D8_7AAC1CAD5207",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B34BF78D_94B1_F8EC_41CF_9FD95971A634",
 "class": "SlideInEffect"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": -96.06,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_545269F2_4377_8287_41B5_6283DC9A7D08",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "audio": {
  "mp3Url": "media/audio_1C55F8BC_3CAA_7391_41CA_3A5EB9B8D9EF.mp3",
  "oggUrl": "media/audio_1C55F8BC_3CAA_7391_41CA_3A5EB9B8D9EF.ogg",
  "class": "AudioResource"
 },
 "data": {
  "label": "Pohon beringin.m4a"
 },
 "id": "audio_1C55F8BC_3CAA_7391_41CA_3A5EB9B8D9EF",
 "class": "MediaAudio",
 "autoplay": true
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B5F508CE_9491_086D_41E1_D7C227D4EE39",
 "class": "SlideInEffect"
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_6EB6DA23_7EF4_C424_41CD_C7E215878810",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "rotationY": 0,
 "rotationX": 0,
 "hfov": 10.15,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "popupMaxWidth": "95%",
 "yaw": -171.97,
 "popupDistance": 100,
 "hideEasing": "cubic_out",
 "id": "popup_2EDB9EE4_3EF6_7419_41C4_6D6253026BCB",
 "class": "PopupPanoramaOverlay",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/popup_2EDB9EE4_3EF6_7419_41C4_6D6253026BCB_0_0.png",
    "width": 1024,
    "class": "ImageResourceLevel",
    "height": 768
   },
   {
    "url": "media/popup_2EDB9EE4_3EF6_7419_41C4_6D6253026BCB_0_1.png",
    "width": 512,
    "class": "ImageResourceLevel",
    "height": 384
   }
  ]
 },
 "pitch": 9.63,
 "hideDuration": 500,
 "showDuration": 500,
 "popupMaxHeight": "95%"
},
{
 "rotationY": 0,
 "rotationX": 0,
 "hfov": 10.29,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "popupMaxWidth": "95%",
 "yaw": 7.93,
 "popupDistance": 100,
 "hideEasing": "cubic_out",
 "id": "popup_2D7CCF94_3F20_1276_41A8_4E34FA105A23",
 "class": "PopupPanoramaOverlay",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/popup_2D7CCF94_3F20_1276_41A8_4E34FA105A23_0_0.png",
    "width": 1024,
    "class": "ImageResourceLevel",
    "height": 768
   },
   {
    "url": "media/popup_2D7CCF94_3F20_1276_41A8_4E34FA105A23_0_1.png",
    "width": 512,
    "class": "ImageResourceLevel",
    "height": 384
   }
  ]
 },
 "pitch": 0.84,
 "hideDuration": 500,
 "showDuration": 500,
 "popupMaxHeight": "95%"
},
{
 "rotationY": 0,
 "rotationX": 0,
 "hfov": 10.19,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "popupMaxWidth": "95%",
 "yaw": -9.37,
 "popupDistance": 100,
 "hideEasing": "cubic_out",
 "id": "popup_2E41265F_3F20_32F2_41C1_9B7736D1F688",
 "class": "PopupPanoramaOverlay",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/popup_2E41265F_3F20_32F2_41C1_9B7736D1F688_0_0.png",
    "width": 1024,
    "class": "ImageResourceLevel",
    "height": 768
   },
   {
    "url": "media/popup_2E41265F_3F20_32F2_41C1_9B7736D1F688_0_1.png",
    "width": 512,
    "class": "ImageResourceLevel",
    "height": 384
   }
  ]
 },
 "pitch": 8.39,
 "hideDuration": 500,
 "showDuration": 500,
 "popupMaxHeight": "95%"
},
{
 "rotationY": 0,
 "rotationX": 0,
 "hfov": 10.27,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "popupMaxWidth": "95%",
 "yaw": 28.93,
 "popupDistance": 100,
 "hideEasing": "cubic_out",
 "id": "popup_53DC6B6B_435B_8785_418B_CBD302568169",
 "class": "PopupPanoramaOverlay",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/popup_53DC6B6B_435B_8785_418B_CBD302568169_0_0.png",
    "width": 1024,
    "class": "ImageResourceLevel",
    "height": 768
   },
   {
    "url": "media/popup_53DC6B6B_435B_8785_418B_CBD302568169_0_1.png",
    "width": 512,
    "class": "ImageResourceLevel",
    "height": 384
   }
  ]
 },
 "pitch": 4.27,
 "hideDuration": 500,
 "showDuration": 500,
 "popupMaxHeight": "95%"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 45.27,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_5A3D0B97_4377_868D_41B4_F2C422D3C002",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_8A2EDCC6_949F_085D_41C7_FD6618A3A0DE",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "audio": {
  "mp3Url": "media/audio_2D0193F4_3F06_7B49_41CB_1048BC69E474.mp3",
  "oggUrl": "media/audio_2D0193F4_3F06_7B49_41CB_1048BC69E474.ogg",
  "class": "AudioResource"
 },
 "data": {
  "label": "Bunga telang.m4a (1)"
 },
 "id": "audio_2D0193F4_3F06_7B49_41CB_1048BC69E474",
 "class": "MediaAudio",
 "autoplay": true
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B067415B_9491_F874_41D1_8A279D72E996",
 "class": "SlideInEffect"
},
{
 "rotationY": 0,
 "rotationX": 0,
 "hfov": 9.9,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "popupMaxWidth": "95%",
 "yaw": -14.32,
 "popupDistance": 100,
 "hideEasing": "cubic_out",
 "id": "popup_2CA9E9BF_3EF6_BC67_41C6_882619698F66",
 "class": "PopupPanoramaOverlay",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/popup_2CA9E9BF_3EF6_BC67_41C6_882619698F66_0_0.png",
    "width": 1024,
    "class": "ImageResourceLevel",
    "height": 768
   },
   {
    "url": "media/popup_2CA9E9BF_3EF6_BC67_41C6_882619698F66_0_1.png",
    "width": 512,
    "class": "ImageResourceLevel",
    "height": 384
   }
  ]
 },
 "pitch": -15.85,
 "hideDuration": 500,
 "showDuration": 500,
 "popupMaxHeight": "95%"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 6.11,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_5A826BE7_4377_868D_41BB_5C94A30B9C7B",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 72.58,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_5B2C5A7F_4377_867D_41C3_2285DEB82AA2",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 0,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "panorama_3036D19A_3A60_31EB_41C7_382462CAA6D0_camera",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": -89.33,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_59FB0C42_4377_8186_41C5_87B6C970F79A",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B0C95277_9493_783C_41D6_8FAD5310A7B0",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": -112.12,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_5493AA59_4377_8185_41C6_5D5D100B2975",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_8B6AABCE_9491_086D_41E0_5DCDB3CA3E52",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": -102.17,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_5AA42BD7_4377_868D_41C6_5515E348B331",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "rotationY": 0,
 "rotationX": 0,
 "hfov": 10.19,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "popupMaxWidth": "95%",
 "yaw": 8.27,
 "popupDistance": 100,
 "hideEasing": "cubic_out",
 "id": "popup_52333124_435C_8382_41B5_7F4D7489CFA9",
 "class": "PopupPanoramaOverlay",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/popup_52333124_435C_8382_41B5_7F4D7489CFA9_0_0.png",
    "width": 1024,
    "class": "ImageResourceLevel",
    "height": 768
   },
   {
    "url": "media/popup_52333124_435C_8382_41B5_7F4D7489CFA9_0_1.png",
    "width": 512,
    "class": "ImageResourceLevel",
    "height": 384
   }
  ]
 },
 "pitch": -8.22,
 "hideDuration": 500,
 "showDuration": 500,
 "popupMaxHeight": "95%"
},
{
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_313846DD_3A60_5369_41A7_DDA3DD5AAE59_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_313846DD_3A60_5369_41A7_DDA3DD5AAE59_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_313846DD_3A60_5369_41A7_DDA3DD5AAE59_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_313846DD_3A60_5369_41A7_DDA3DD5AAE59_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_313846DD_3A60_5369_41A7_DDA3DD5AAE59_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_313846DD_3A60_5369_41A7_DDA3DD5AAE59_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_313846DD_3A60_5369_41A7_DDA3DD5AAE59_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_313846DD_3A60_5369_41A7_DDA3DD5AAE59_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_313846DD_3A60_5369_41A7_DDA3DD5AAE59_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_313846DD_3A60_5369_41A7_DDA3DD5AAE59_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_313846DD_3A60_5369_41A7_DDA3DD5AAE59_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_313846DD_3A60_5369_41A7_DDA3DD5AAE59_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_313846DD_3A60_5369_41A7_DDA3DD5AAE59_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_313846DD_3A60_5369_41A7_DDA3DD5AAE59_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_313846DD_3A60_5369_41A7_DDA3DD5AAE59_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_313846DD_3A60_5369_41A7_DDA3DD5AAE59_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_313846DD_3A60_5369_41A7_DDA3DD5AAE59_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_313846DD_3A60_5369_41A7_DDA3DD5AAE59_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_313846DD_3A60_5369_41A7_DDA3DD5AAE59_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_313846DD_3A60_5369_41A7_DDA3DD5AAE59_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_313846DD_3A60_5369_41A7_DDA3DD5AAE59_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_313846DD_3A60_5369_41A7_DDA3DD5AAE59_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_313846DD_3A60_5369_41A7_DDA3DD5AAE59_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_313846DD_3A60_5369_41A7_DDA3DD5AAE59_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_313846DD_3A60_5369_41A7_DDA3DD5AAE59_t.jpg"
  }
 ],
 "label": "fakultas-teknik",
 "hfov": 360,
 "overlays": [
  "this.overlay_2F2F29F6_3D79_1A18_41A0_3C7736B1C0BF",
  "this.overlay_2F13F47D_3D7B_0A0B_41C0_DFF31FFADA3D",
  "this.overlay_2E548BF4_3D79_1E18_41B0_9AD39DF7EDE7",
  "this.overlay_2E68319E_3D7F_0A08_4151_FCBEFD9D288D",
  "this.overlay_2EDAC036_3D6B_0A19_41CE_01C225C1512E",
  "this.overlay_7914A3A7_3D5B_0E07_41CC_5B4D2E2D07CA",
  "this.popup_78CC59EA_3D5B_1A08_419D_9B1926282CF0",
  "this.popup_314B3CA5_3EDA_AA7F_41B7_EE03DF934DBA",
  "this.popup_2F77940A_3ED9_BA34_41CC_8F19F2BDA7A3"
 ],
 "id": "panorama_313846DD_3A60_5369_41A7_DDA3DD5AAE59",
 "pitch": 0,
 "adjacentPanoramas": [
  {
   "backwardYaw": -107.42,
   "yaw": 141.53,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_30155A2A_3A60_D32B_41C7_36DFBC36FE35"
  },
  {
   "backwardYaw": -88.95,
   "yaw": -53.47,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_3004D1FB_3A60_5129_419B_DFA67A89D712"
  },
  {
   "backwardYaw": 85.8,
   "yaw": -20.42,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_30140BB7_3A60_5139_41C7_5FC9526895C3"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "partial": false,
 "class": "Panorama",
 "thumbnailUrl": "media/panorama_313846DD_3A60_5369_41A7_DDA3DD5AAE59_t.jpg"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": -60.37,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_55769CA8_4377_8283_41B1_C41683CA73AF",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B60AE61B_9491_3BF4_41DF_19C7BF97DFF0",
 "class": "SlideInEffect"
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B48232C7_9491_185B_41DA_589BEAD8EFE7",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 106.32,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_5A5FAB7E_4377_867E_41CB_726BF8FB465F",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 0.55,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_554C8CB1_4377_8282_41A3_30F688B009D5",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 0,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "panorama_30140BB7_3A60_5139_41C7_5FC9526895C3_camera",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B0F48524_9493_19DC_41CD_D6D8B0EC3851",
 "class": "SlideInEffect"
},
{
 "audio": {
  "mp3Url": "media/audio_2F41B1EC_3F20_11D6_41CB_1C8DAABF7666.mp3",
  "oggUrl": "media/audio_2F41B1EC_3F20_11D6_41CB_1C8DAABF7666.ogg",
  "class": "AudioResource"
 },
 "data": {
  "label": "Bauhinia.m4a"
 },
 "id": "audio_2F41B1EC_3F20_11D6_41CB_1C8DAABF7666",
 "class": "MediaAudio",
 "autoplay": true
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 100.28,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_5AF63BC2_4377_8686_41C6_2B2DDDB0421F",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 116.55,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_59519C12_4377_8187_4184_F0DBE23456DC",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_301A8930_3A60_3137_41CA_2A8C0FAC632E_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_301A8930_3A60_3137_41CA_2A8C0FAC632E_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_301A8930_3A60_3137_41CA_2A8C0FAC632E_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_301A8930_3A60_3137_41CA_2A8C0FAC632E_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_301A8930_3A60_3137_41CA_2A8C0FAC632E_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_301A8930_3A60_3137_41CA_2A8C0FAC632E_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_301A8930_3A60_3137_41CA_2A8C0FAC632E_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_301A8930_3A60_3137_41CA_2A8C0FAC632E_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_301A8930_3A60_3137_41CA_2A8C0FAC632E_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_301A8930_3A60_3137_41CA_2A8C0FAC632E_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_301A8930_3A60_3137_41CA_2A8C0FAC632E_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_301A8930_3A60_3137_41CA_2A8C0FAC632E_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_301A8930_3A60_3137_41CA_2A8C0FAC632E_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_301A8930_3A60_3137_41CA_2A8C0FAC632E_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_301A8930_3A60_3137_41CA_2A8C0FAC632E_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_301A8930_3A60_3137_41CA_2A8C0FAC632E_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_301A8930_3A60_3137_41CA_2A8C0FAC632E_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_301A8930_3A60_3137_41CA_2A8C0FAC632E_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_301A8930_3A60_3137_41CA_2A8C0FAC632E_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_301A8930_3A60_3137_41CA_2A8C0FAC632E_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_301A8930_3A60_3137_41CA_2A8C0FAC632E_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_301A8930_3A60_3137_41CA_2A8C0FAC632E_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_301A8930_3A60_3137_41CA_2A8C0FAC632E_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_301A8930_3A60_3137_41CA_2A8C0FAC632E_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_301A8930_3A60_3137_41CA_2A8C0FAC632E_t.jpg"
  }
 ],
 "label": "IMG_20260512_173145_265",
 "hfov": 360,
 "overlays": [
  "this.overlay_0E51B723_3DF8_F63F_41A1_5D106EF68631",
  "this.overlay_09BDDA15_3DFB_3E1B_41CA_01840242B056",
  "this.overlay_09BA589B_3DF9_1A08_41BA_64D6396FB42C",
  "this.popup_51941F5D_435F_9FBD_41C7_5787A786222E"
 ],
 "id": "panorama_301A8930_3A60_3137_41CA_2A8C0FAC632E",
 "pitch": 0,
 "adjacentPanoramas": [
  {
   "backwardYaw": -101.96,
   "yaw": -79.72,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_303941AF_3A60_5129_41CA_81B38E2078FF"
  },
  {
   "backwardYaw": -86.89,
   "yaw": 83.94,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_30101FD7_3A60_3179_41C3_113097DF0D20"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "partial": false,
 "class": "Panorama",
 "thumbnailUrl": "media/panorama_301A8930_3A60_3137_41CA_2A8C0FAC632E_t.jpg"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": -45.61,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_5536DCF9_4377_8282_41C6_A761DD77555F",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303B1AF5_3A63_D339_41C2_0BC19F4940EE_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_303B1AF5_3A63_D339_41C2_0BC19F4940EE_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_303B1AF5_3A63_D339_41C2_0BC19F4940EE_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_303B1AF5_3A63_D339_41C2_0BC19F4940EE_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303B1AF5_3A63_D339_41C2_0BC19F4940EE_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_303B1AF5_3A63_D339_41C2_0BC19F4940EE_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_303B1AF5_3A63_D339_41C2_0BC19F4940EE_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_303B1AF5_3A63_D339_41C2_0BC19F4940EE_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303B1AF5_3A63_D339_41C2_0BC19F4940EE_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_303B1AF5_3A63_D339_41C2_0BC19F4940EE_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_303B1AF5_3A63_D339_41C2_0BC19F4940EE_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_303B1AF5_3A63_D339_41C2_0BC19F4940EE_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303B1AF5_3A63_D339_41C2_0BC19F4940EE_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_303B1AF5_3A63_D339_41C2_0BC19F4940EE_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_303B1AF5_3A63_D339_41C2_0BC19F4940EE_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_303B1AF5_3A63_D339_41C2_0BC19F4940EE_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303B1AF5_3A63_D339_41C2_0BC19F4940EE_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_303B1AF5_3A63_D339_41C2_0BC19F4940EE_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_303B1AF5_3A63_D339_41C2_0BC19F4940EE_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_303B1AF5_3A63_D339_41C2_0BC19F4940EE_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303B1AF5_3A63_D339_41C2_0BC19F4940EE_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_303B1AF5_3A63_D339_41C2_0BC19F4940EE_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_303B1AF5_3A63_D339_41C2_0BC19F4940EE_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_303B1AF5_3A63_D339_41C2_0BC19F4940EE_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_303B1AF5_3A63_D339_41C2_0BC19F4940EE_t.jpg"
  }
 ],
 "label": "IMG_20260512_173204_905",
 "hfov": 360,
 "overlays": [
  "this.overlay_11E799AE_3DD9_1A09_41C4_C823555C6AE1",
  "this.overlay_174F4770_3DDF_3619_4196_18D3D5F4DC12",
  "this.popup_51FED507_435D_838E_41B1_028010961E88"
 ],
 "id": "panorama_303B1AF5_3A63_D339_41C2_0BC19F4940EE",
 "pitch": 0,
 "adjacentPanoramas": [
  {
   "backwardYaw": 98.63,
   "yaw": -73.68,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_301AE895_3A61_DFF9_41AB_6A71B83D509D"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "partial": false,
 "class": "Panorama",
 "thumbnailUrl": "media/panorama_303B1AF5_3A63_D339_41C2_0BC19F4940EE_t.jpg"
},
{
 "audio": {
  "mp3Url": "media/audio_2EEA4566_3F1E_7F49_4191_95FA96A0A3ED.mp3",
  "oggUrl": "media/audio_2EEA4566_3F1E_7F49_4191_95FA96A0A3ED.ogg",
  "class": "AudioResource"
 },
 "data": {
  "label": "Kamboja kuning.m4a"
 },
 "id": "audio_2EEA4566_3F1E_7F49_4191_95FA96A0A3ED",
 "class": "MediaAudio",
 "autoplay": true
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_8961C26A_9497_F854_4178_2793F4F53035",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": -89.54,
  "hfov": 129,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_54C95A29_4377_8185_41C6_56941381A64C",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 83.02,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_59ED8C38_4377_8183_41A8_B06A4DAF27FE",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_268FAF4D_310E_0075_4179_B2B3CFC7C47E",
 "class": "SlideInEffect"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": -122.69,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_5552DCCE_4377_829F_41CE_FFE747AD636A",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": -96.81,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_5AB4DBE1_4377_8685_41D0_71C18502324D",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_6EB05887_7EFC_44EC_41DF_6F5D9CDE67B6",
 "class": "SlideInEffect"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": -81.78,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_5BE82AB9_4377_86F9_41CD_AF1D40D50F64",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 157.35,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_5AF81BB9_4377_8685_41A8_7597C63A44C3",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": -122.31,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_59606BF8_4377_8683_41BE_FB4F9EFE511F",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B7830787_9493_38DB_41DB_A8E9E94D0517",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_8A1C3F2A_949F_09D5_41E0_2D8A6911EDE7",
 "class": "SlideInEffect"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 99.49,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_55727CA0_4377_8283_41B4_F0AF0C13FBD6",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "audio": {
  "mp3Url": "media/audio_511D163E_435C_81FE_41B3_E8445AF95A2C.mp3",
  "oggUrl": "media/audio_511D163E_435C_81FE_41B3_E8445AF95A2C.ogg",
  "class": "AudioResource"
 },
 "data": {
  "label": "Pohon jati.m4a"
 },
 "id": "audio_511D163E_435C_81FE_41B3_E8445AF95A2C",
 "class": "MediaAudio",
 "autoplay": true
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": -67.02,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_59CBBC4A_4377_8187_41C9_29F208BAE96C",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_88C6C95F_9491_086C_4199_A68102469DE1",
 "class": "SlideInEffect"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 102.58,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_593FBC1F_4377_81BD_4191_214D23C608EA",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "rotationY": 0,
 "rotationX": 0,
 "hfov": 10.27,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "popupMaxWidth": "95%",
 "yaw": -2.16,
 "popupDistance": 100,
 "hideEasing": "cubic_out",
 "id": "popup_2E5035D0_3F06_7F4A_41BA_0F17EF580F40",
 "class": "PopupPanoramaOverlay",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/popup_2E5035D0_3F06_7F4A_41BA_0F17EF580F40_0_0.png",
    "width": 1024,
    "class": "ImageResourceLevel",
    "height": 768
   },
   {
    "url": "media/popup_2E5035D0_3F06_7F4A_41BA_0F17EF580F40_0_1.png",
    "width": 512,
    "class": "ImageResourceLevel",
    "height": 384
   }
  ]
 },
 "pitch": 3.86,
 "hideDuration": 500,
 "showDuration": 500,
 "popupMaxHeight": "95%"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": -6.83,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_5B639A61_4377_8185_41B1_95C51066313E",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 144.86,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_5BA4CB0D_4377_8782_41CD_9337CDFB4C30",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "audio": {
  "mp3Url": "media/audio_2ED23488_3F1A_FDDA_41C6_81F904FD8043.mp3",
  "oggUrl": "media/audio_2ED23488_3F1A_FDDA_41C6_81F904FD8043.ogg",
  "class": "AudioResource"
 },
 "data": {
  "label": "Jarak pagar.m4a"
 },
 "id": "audio_2ED23488_3F1A_FDDA_41C6_81F904FD8043",
 "class": "MediaAudio",
 "autoplay": true
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B265A3B0_94B3_3834_41D1_12F31D8BFE52",
 "class": "SlideInEffect"
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B24695C0_94B1_F855_41D9_964355EF2B59",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 84.94,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_5A920BF1_4377_8685_41B2_886699647326",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "audio": {
  "mp3Url": "media/audio_31944733_3EF2_947F_41C8_A44EF4EBBF06.mp3",
  "oggUrl": "media/audio_31944733_3EF2_947F_41C8_A44EF4EBBF06.ogg",
  "class": "AudioResource"
 },
 "data": {
  "label": "Kamboja bali.m4a"
 },
 "id": "audio_31944733_3EF2_947F_41C8_A44EF4EBBF06",
 "class": "MediaAudio",
 "autoplay": true
},
{
 "rotationY": 0,
 "rotationX": 0,
 "hfov": 10.24,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "popupMaxWidth": "95%",
 "yaw": 10.19,
 "popupDistance": 100,
 "hideEasing": "cubic_out",
 "id": "popup_2D4D0A7A_3F05_9539_41CF_1B894BD23C18",
 "class": "PopupPanoramaOverlay",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/popup_2D4D0A7A_3F05_9539_41CF_1B894BD23C18_0_0.png",
    "width": 1024,
    "class": "ImageResourceLevel",
    "height": 768
   },
   {
    "url": "media/popup_2D4D0A7A_3F05_9539_41CF_1B894BD23C18_0_1.png",
    "width": 512,
    "class": "ImageResourceLevel",
    "height": 384
   }
  ]
 },
 "pitch": -6.09,
 "hideDuration": 500,
 "showDuration": 500,
 "popupMaxHeight": "95%"
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_49353574_570C_A542_41D0_43B05AC58F9B",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": -25.09,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_5AD44BCE_4377_869F_41C6_9B2681141FE9",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "rotationY": 0,
 "rotationX": 0,
 "hfov": 10.12,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "popupMaxWidth": "95%",
 "yaw": 27.49,
 "popupDistance": 100,
 "hideEasing": "cubic_out",
 "id": "popup_2EDB4B19_3F1F_94FB_41C7_5FAB25B209D0",
 "class": "PopupPanoramaOverlay",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/popup_2EDB4B19_3F1F_94FB_41C7_5FAB25B209D0_0_0.png",
    "width": 1024,
    "class": "ImageResourceLevel",
    "height": 768
   },
   {
    "url": "media/popup_2EDB4B19_3F1F_94FB_41C7_5FAB25B209D0_0_1.png",
    "width": 512,
    "class": "ImageResourceLevel",
    "height": 384
   }
  ]
 },
 "pitch": 10.45,
 "hideDuration": 500,
 "showDuration": 500,
 "popupMaxHeight": "95%"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 93.11,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_55599CBE_4377_82FE_41C1_9CB30078D138",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_6F643CB8_7EFC_DC24_41D9_938D437BF2FE",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "audio": {
  "mp3Url": "media/audio_315FC31E_3EF2_8C26_41CD_0D00FDE4A3A9.mp3",
  "oggUrl": "media/audio_315FC31E_3EF2_8C26_41CD_0D00FDE4A3A9.ogg",
  "class": "AudioResource"
 },
 "data": {
  "label": "Mengkudu.m4a"
 },
 "id": "audio_315FC31E_3EF2_8C26_41CD_0D00FDE4A3A9",
 "class": "MediaAudio",
 "autoplay": true
},
{
 "audio": {
  "mp3Url": "media/audio_2E88DC30_3F1B_8CCA_41CC_D0ABECE92227.mp3",
  "oggUrl": "media/audio_2E88DC30_3F1B_8CCA_41CC_D0ABECE92227.ogg",
  "class": "AudioResource"
 },
 "data": {
  "label": "Kelor.m4a"
 },
 "id": "audio_2E88DC30_3F1B_8CCA_41CC_D0ABECE92227",
 "class": "MediaAudio",
 "autoplay": true
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_6C591FB1_7EF4_5C24_41DE_1D62A40BF396",
 "class": "SlideInEffect"
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B3C94E6D_94B1_082F_41D1_5D861E9658E5",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 85.56,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_5A1B0BA4_4377_8683_41C7_2914CE47B278",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "audio": {
  "mp3Url": "media/audio_31674C12_3ED9_AA55_4197_B53A2CA9CBD2.mp3",
  "oggUrl": "media/audio_31674C12_3ED9_AA55_4197_B53A2CA9CBD2.ogg",
  "class": "AudioResource"
 },
 "data": {
  "label": "Kamboja jepang.m4a"
 },
 "id": "audio_31674C12_3ED9_AA55_4197_B53A2CA9CBD2",
 "class": "MediaAudio",
 "autoplay": true
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_6C4FA978_7EFC_C424_41DA_519605965466",
 "class": "SlideInEffect"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": -148.15,
  "hfov": 129,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_591D0C34_4377_8183_41D0_50C892CDCC5A",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_89C6CE9B_9493_08F4_41D0_6FC7289F89C4",
 "class": "SlideInEffect"
},
{
 "rotationY": 0,
 "rotationX": 0,
 "hfov": 10.3,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "popupMaxWidth": "95%",
 "yaw": 5.8,
 "popupDistance": 100,
 "hideEasing": "cubic_out",
 "id": "popup_2E4B9DCE_3F1A_8F59_41B0_7BF47B9955F8",
 "class": "PopupPanoramaOverlay",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/popup_2E4B9DCE_3F1A_8F59_41B0_7BF47B9955F8_0_0.png",
    "width": 1024,
    "class": "ImageResourceLevel",
    "height": 768
   },
   {
    "url": "media/popup_2E4B9DCE_3F1A_8F59_41B0_7BF47B9955F8_0_1.png",
    "width": 512,
    "class": "ImageResourceLevel",
    "height": 384
   }
  ]
 },
 "pitch": -0.53,
 "hideDuration": 500,
 "showDuration": 500,
 "popupMaxHeight": "95%"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 0,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "panorama_301E4961_3A60_3159_41BF_5D418350142A_camera",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 131.85,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_553D6CEF_4377_829D_4197_A1CC9A6AF345",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": -66.85,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_5B5F9A79_4377_8185_41BD_D2458A3DF128",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_8AB97F8A_9493_08D5_41E0_203E1AE10860",
 "class": "SlideInEffect"
},
{
 "rotationY": 0,
 "rotationX": 0,
 "hfov": 10.26,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "popupMaxWidth": "95%",
 "yaw": -4.43,
 "popupDistance": 100,
 "hideEasing": "cubic_out",
 "id": "popup_506AA714_434C_8F83_41C7_DFFCE44E562D",
 "class": "PopupPanoramaOverlay",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/popup_506AA714_434C_8F83_41C7_DFFCE44E562D_0_0.png",
    "width": 1024,
    "class": "ImageResourceLevel",
    "height": 768
   },
   {
    "url": "media/popup_506AA714_434C_8F83_41C7_DFFCE44E562D_0_1.png",
    "width": 512,
    "class": "ImageResourceLevel",
    "height": 384
   }
  ]
 },
 "pitch": -4.44,
 "hideDuration": 500,
 "showDuration": 500,
 "popupMaxHeight": "95%"
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_6F934347_7EFD_C46C_41CD_98E4D1803E93",
 "class": "SlideInEffect"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 0,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "panorama_30132375_3A61_F139_419A_F9097618189F_camera",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 137.69,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_552F5CE1_4377_8285_41BA_C02779D2E91D",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30141129_3A60_5129_41A5_AA0A00CC4580_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30141129_3A60_5129_41A5_AA0A00CC4580_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30141129_3A60_5129_41A5_AA0A00CC4580_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30141129_3A60_5129_41A5_AA0A00CC4580_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30141129_3A60_5129_41A5_AA0A00CC4580_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30141129_3A60_5129_41A5_AA0A00CC4580_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30141129_3A60_5129_41A5_AA0A00CC4580_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30141129_3A60_5129_41A5_AA0A00CC4580_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30141129_3A60_5129_41A5_AA0A00CC4580_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30141129_3A60_5129_41A5_AA0A00CC4580_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30141129_3A60_5129_41A5_AA0A00CC4580_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30141129_3A60_5129_41A5_AA0A00CC4580_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30141129_3A60_5129_41A5_AA0A00CC4580_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30141129_3A60_5129_41A5_AA0A00CC4580_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30141129_3A60_5129_41A5_AA0A00CC4580_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30141129_3A60_5129_41A5_AA0A00CC4580_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30141129_3A60_5129_41A5_AA0A00CC4580_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30141129_3A60_5129_41A5_AA0A00CC4580_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30141129_3A60_5129_41A5_AA0A00CC4580_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30141129_3A60_5129_41A5_AA0A00CC4580_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30141129_3A60_5129_41A5_AA0A00CC4580_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30141129_3A60_5129_41A5_AA0A00CC4580_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30141129_3A60_5129_41A5_AA0A00CC4580_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30141129_3A60_5129_41A5_AA0A00CC4580_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_30141129_3A60_5129_41A5_AA0A00CC4580_t.jpg"
  }
 ],
 "label": "IMG_20260512_173354_464",
 "hfov": 360,
 "overlays": [
  "this.overlay_094F96F1_3DFB_361B_41BB_0D1A098F45CB",
  "this.overlay_0890D932_3DF9_3A18_41CA_CF32786A9ADE",
  "this.overlay_2EF527DB_3F20_31F3_41B0_6265BAA5BB3D",
  "this.popup_2C1A560E_3F67_CF9F_41C1_494AF35074B6"
 ],
 "id": "panorama_30141129_3A60_5129_41A5_AA0A00CC4580",
 "pitch": 0,
 "adjacentPanoramas": [
  {
   "backwardYaw": -76.74,
   "yaw": -94.72,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_30369998_3A61_D1F7_41C4_CF8E47ED4B09"
  },
  {
   "backwardYaw": 113.15,
   "yaw": 77.83,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_30136B27_3A60_32D9_41C4_E3B499C62CEF"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "partial": false,
 "class": "Panorama",
 "thumbnailUrl": "media/panorama_30141129_3A60_5129_41A5_AA0A00CC4580_t.jpg"
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B09A4863_9491_0854_41D5_538F6C41E041",
 "class": "SlideInEffect"
},
{
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3036D19A_3A60_31EB_41C7_382462CAA6D0_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_3036D19A_3A60_31EB_41C7_382462CAA6D0_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_3036D19A_3A60_31EB_41C7_382462CAA6D0_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_3036D19A_3A60_31EB_41C7_382462CAA6D0_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3036D19A_3A60_31EB_41C7_382462CAA6D0_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_3036D19A_3A60_31EB_41C7_382462CAA6D0_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_3036D19A_3A60_31EB_41C7_382462CAA6D0_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_3036D19A_3A60_31EB_41C7_382462CAA6D0_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3036D19A_3A60_31EB_41C7_382462CAA6D0_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_3036D19A_3A60_31EB_41C7_382462CAA6D0_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_3036D19A_3A60_31EB_41C7_382462CAA6D0_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_3036D19A_3A60_31EB_41C7_382462CAA6D0_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3036D19A_3A60_31EB_41C7_382462CAA6D0_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_3036D19A_3A60_31EB_41C7_382462CAA6D0_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_3036D19A_3A60_31EB_41C7_382462CAA6D0_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_3036D19A_3A60_31EB_41C7_382462CAA6D0_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3036D19A_3A60_31EB_41C7_382462CAA6D0_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_3036D19A_3A60_31EB_41C7_382462CAA6D0_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_3036D19A_3A60_31EB_41C7_382462CAA6D0_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_3036D19A_3A60_31EB_41C7_382462CAA6D0_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3036D19A_3A60_31EB_41C7_382462CAA6D0_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_3036D19A_3A60_31EB_41C7_382462CAA6D0_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_3036D19A_3A60_31EB_41C7_382462CAA6D0_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_3036D19A_3A60_31EB_41C7_382462CAA6D0_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_3036D19A_3A60_31EB_41C7_382462CAA6D0_t.jpg"
  }
 ],
 "label": "pertigaan-smartclass-2",
 "hfov": 360,
 "overlays": [
  "this.overlay_23FDBD4C_3DAB_1A08_41CD_383AB7660B2D",
  "this.overlay_23B47091_3DA9_0A1B_4177_9E4A0BE1E9B5",
  "this.overlay_1D1EF280_3DB9_0EF8_41C7_1EB20AB30B7C",
  "this.popup_30069EB0_3F07_8DCA_41C5_E0DBB1852040"
 ],
 "id": "panorama_3036D19A_3A60_31EB_41C7_382462CAA6D0",
 "pitch": 0,
 "adjacentPanoramas": [
  {
   "backwardYaw": -48.15,
   "yaw": 98.22,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_30156DC3_3A60_7159_41B2_BF1DCD2620F3"
  },
  {
   "backwardYaw": 134.39,
   "yaw": -90.6,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_30369998_3A61_D1F7_41C4_CF8E47ED4B09"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "partial": false,
 "class": "Panorama",
 "thumbnailUrl": "media/panorama_3036D19A_3A60_31EB_41C7_382462CAA6D0_t.jpg"
},
{
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3018EDA0_3A60_51D8_41C5_079B6892BF39_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_3018EDA0_3A60_51D8_41C5_079B6892BF39_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_3018EDA0_3A60_51D8_41C5_079B6892BF39_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_3018EDA0_3A60_51D8_41C5_079B6892BF39_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3018EDA0_3A60_51D8_41C5_079B6892BF39_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_3018EDA0_3A60_51D8_41C5_079B6892BF39_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_3018EDA0_3A60_51D8_41C5_079B6892BF39_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_3018EDA0_3A60_51D8_41C5_079B6892BF39_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3018EDA0_3A60_51D8_41C5_079B6892BF39_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_3018EDA0_3A60_51D8_41C5_079B6892BF39_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_3018EDA0_3A60_51D8_41C5_079B6892BF39_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_3018EDA0_3A60_51D8_41C5_079B6892BF39_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3018EDA0_3A60_51D8_41C5_079B6892BF39_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_3018EDA0_3A60_51D8_41C5_079B6892BF39_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_3018EDA0_3A60_51D8_41C5_079B6892BF39_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_3018EDA0_3A60_51D8_41C5_079B6892BF39_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3018EDA0_3A60_51D8_41C5_079B6892BF39_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_3018EDA0_3A60_51D8_41C5_079B6892BF39_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_3018EDA0_3A60_51D8_41C5_079B6892BF39_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_3018EDA0_3A60_51D8_41C5_079B6892BF39_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3018EDA0_3A60_51D8_41C5_079B6892BF39_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_3018EDA0_3A60_51D8_41C5_079B6892BF39_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_3018EDA0_3A60_51D8_41C5_079B6892BF39_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_3018EDA0_3A60_51D8_41C5_079B6892BF39_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_3018EDA0_3A60_51D8_41C5_079B6892BF39_t.jpg"
  }
 ],
 "label": "pertigaan-tk",
 "hfov": 360,
 "overlays": [
  "this.overlay_29072840_3D69_1A79_41B9_5849E5BC3A88",
  "this.overlay_2B42B6E6_3D67_7638_41CD_D4FCA181A1F4",
  "this.overlay_31E9208B_3EDF_BA34_419D_AAF3D9D5E342",
  "this.popup_31CF85B0_3EF2_9479_41C9_B2D1A357E64C"
 ],
 "id": "panorama_3018EDA0_3A60_51D8_41C5_079B6892BF39",
 "pitch": 0,
 "adjacentPanoramas": [
  {
   "backwardYaw": 79.82,
   "yaw": -83.94,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_30133E48_3A60_3357_41CC_0EF7B37DF252"
  },
  {
   "backwardYaw": -79.34,
   "yaw": 31.85,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_301A1AE5_3A60_3359_419A_2BB1EA00ADA6"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "partial": false,
 "class": "Panorama",
 "thumbnailUrl": "media/panorama_3018EDA0_3A60_51D8_41C5_079B6892BF39_t.jpg"
},
{
 "audio": {
  "mp3Url": "media/audio_52F3CB26_435D_878F_41B1_401A1B8D6FB1.mp3",
  "oggUrl": "media/audio_52F3CB26_435D_878F_41B1_401A1B8D6FB1.ogg",
  "class": "AudioResource"
 },
 "data": {
  "label": "Pohon kayu manis.m4a"
 },
 "id": "audio_52F3CB26_435D_878F_41B1_401A1B8D6FB1",
 "class": "MediaAudio",
 "autoplay": true
},
{
 "audio": {
  "mp3Url": "media/audio_01516C96_3D59_3A19_41B1_C8568AF31169.mp3",
  "oggUrl": "media/audio_01516C96_3D59_3A19_41B1_C8568AF31169.ogg",
  "class": "AudioResource"
 },
 "data": {
  "label": "Palem putri.m4a"
 },
 "id": "audio_01516C96_3D59_3A19_41B1_C8568AF31169",
 "class": "MediaAudio",
 "autoplay": true
},
{
 "duration": 5000,
 "label": "Pohon Jarak",
 "id": "album_26FBF66D_3C75_FEB3_41B8_C667F4A79E89_0",
 "class": "Photo",
 "width": 1024,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "class": "ImageResourceLevel",
    "url": "media/album_26FBF66D_3C75_FEB3_41B8_C667F4A79E89_0.png"
   }
  ]
 },
 "thumbnailUrl": "media/album_26FBF66D_3C75_FEB3_41B8_C667F4A79E89_0_t.png",
 "height": 768
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_8B815542_9491_1855_41DA_0BE52A4755F9",
 "class": "SlideInEffect"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 66.99,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_59702BFD_4377_8682_41BB_747C5D1BB558",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_6F36D593_7EFC_4CE4_41C0_C765037E8ABF",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_6F7BA33C_7EFC_441C_41DB_B2AD5132287F",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B1E90B83_9491_08D4_41D3_68B861E7D819",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 66.68,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_55271CE7_4377_828D_41BC_F6CECA486C7C",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B449F77A_9493_1835_41D1_60C897D410BD",
 "class": "SlideInEffect"
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B1803CFF_9497_082C_41D4_CAC52C83643D",
 "class": "SlideInEffect"
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_6FFF10DC_7EFC_4463_41C6_AB36683E158C",
 "class": "SlideInEffect"
},
{
 "audio": {
  "mp3Url": "media/audio_2B775096_3F1B_95C9_41C7_612FBE1D8924.mp3",
  "oggUrl": "media/audio_2B775096_3F1B_95C9_41C7_612FBE1D8924.ogg",
  "class": "AudioResource"
 },
 "data": {
  "label": "Kembang sepatu.m4a"
 },
 "id": "audio_2B775096_3F1B_95C9_41C7_612FBE1D8924",
 "class": "MediaAudio",
 "autoplay": true
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B5506FF6_9493_083D_4175_2565FEC00830",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B481A4D6_9491_387D_41CF_8034E66B72D2",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303941AF_3A60_5129_41CA_81B38E2078FF_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_303941AF_3A60_5129_41CA_81B38E2078FF_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_303941AF_3A60_5129_41CA_81B38E2078FF_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_303941AF_3A60_5129_41CA_81B38E2078FF_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303941AF_3A60_5129_41CA_81B38E2078FF_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_303941AF_3A60_5129_41CA_81B38E2078FF_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_303941AF_3A60_5129_41CA_81B38E2078FF_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_303941AF_3A60_5129_41CA_81B38E2078FF_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303941AF_3A60_5129_41CA_81B38E2078FF_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_303941AF_3A60_5129_41CA_81B38E2078FF_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_303941AF_3A60_5129_41CA_81B38E2078FF_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_303941AF_3A60_5129_41CA_81B38E2078FF_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303941AF_3A60_5129_41CA_81B38E2078FF_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_303941AF_3A60_5129_41CA_81B38E2078FF_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_303941AF_3A60_5129_41CA_81B38E2078FF_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_303941AF_3A60_5129_41CA_81B38E2078FF_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303941AF_3A60_5129_41CA_81B38E2078FF_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_303941AF_3A60_5129_41CA_81B38E2078FF_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_303941AF_3A60_5129_41CA_81B38E2078FF_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_303941AF_3A60_5129_41CA_81B38E2078FF_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303941AF_3A60_5129_41CA_81B38E2078FF_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_303941AF_3A60_5129_41CA_81B38E2078FF_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_303941AF_3A60_5129_41CA_81B38E2078FF_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_303941AF_3A60_5129_41CA_81B38E2078FF_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_303941AF_3A60_5129_41CA_81B38E2078FF_t.jpg"
  }
 ],
 "label": "hukum",
 "hfov": 360,
 "overlays": [
  "this.overlay_1E3EC84B_3DB9_1A0F_41C4_DBDB8620EBAA",
  "this.overlay_1EFD1457_3DB9_0A07_41BC_7B94560CACEE",
  "this.overlay_1E8C8C4D_3DA7_3A0B_41C9_4D21D3C27827",
  "this.popup_523E1283_434B_8685_41C0_3D3A5CC56FAC"
 ],
 "id": "panorama_303941AF_3A60_5129_41CA_81B38E2078FF",
 "pitch": 0,
 "adjacentPanoramas": [
  {
   "backwardYaw": -22.65,
   "yaw": 89.98,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_30132375_3A61_F139_419A_F9097618189F"
  },
  {
   "backwardYaw": -79.72,
   "yaw": -101.96,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_301A8930_3A60_3137_41CA_2A8C0FAC632E"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "partial": false,
 "class": "Panorama",
 "thumbnailUrl": "media/panorama_303941AF_3A60_5129_41CA_81B38E2078FF_t.jpg"
},
{
 "audio": {
  "mp3Url": "media/audio_2E88B4CD_3EF1_942B_41CD_1093C4BA0CEB.mp3",
  "oggUrl": "media/audio_2E88B4CD_3EF1_942B_41CD_1093C4BA0CEB.ogg",
  "class": "AudioResource"
 },
 "data": {
  "label": "Lengkuas Merah.m4a"
 },
 "id": "audio_2E88B4CD_3EF1_942B_41CD_1093C4BA0CEB",
 "class": "MediaAudio",
 "autoplay": true
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B798BAF7_9491_083B_41E0_72A7199D0D31",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B5BD2D9B_9493_08F4_41C4_412B2FF594B4",
 "class": "SlideInEffect"
},
{
 "rotationY": 0,
 "rotationX": 0,
 "hfov": 11.65,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "popupMaxWidth": "95%",
 "yaw": 25.7,
 "popupDistance": 100,
 "hideEasing": "cubic_out",
 "id": "popup_2EAAE37E_3F20_32B5_41CC_C62A1D25CF9F",
 "class": "PopupPanoramaOverlay",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/popup_2EAAE37E_3F20_32B5_41CC_C62A1D25CF9F_0_0.png",
    "width": 1024,
    "class": "ImageResourceLevel",
    "height": 768
   },
   {
    "url": "media/popup_2EAAE37E_3F20_32B5_41CC_C62A1D25CF9F_0_1.png",
    "width": 512,
    "class": "ImageResourceLevel",
    "height": 384
   }
  ]
 },
 "pitch": 3.45,
 "hideDuration": 500,
 "showDuration": 500,
 "popupMaxHeight": "95%"
},
{
 "audio": {
  "mp3Url": "media/audio_2E68B6C7_3EF2_9427_41C9_259A958AD70A.mp3",
  "oggUrl": "media/audio_2E68B6C7_3EF2_9427_41C9_259A958AD70A.ogg",
  "class": "AudioResource"
 },
 "data": {
  "label": "Pohon bodhi.m4a"
 },
 "id": "audio_2E68B6C7_3EF2_9427_41C9_259A958AD70A",
 "class": "MediaAudio",
 "autoplay": true
},
{
 "rotationY": 0,
 "rotationX": 0,
 "hfov": 9.89,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "popupMaxWidth": "95%",
 "yaw": 3.47,
 "popupDistance": 100,
 "hideEasing": "cubic_out",
 "id": "popup_2ECE8B8F_3F0D_8BD7_41BB_9190DD2CB07A",
 "class": "PopupPanoramaOverlay",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/popup_2ECE8B8F_3F0D_8BD7_41BB_9190DD2CB07A_0_0.png",
    "width": 1024,
    "class": "ImageResourceLevel",
    "height": 768
   },
   {
    "url": "media/popup_2ECE8B8F_3F0D_8BD7_41BB_9190DD2CB07A_0_1.png",
    "width": 512,
    "class": "ImageResourceLevel",
    "height": 384
   }
  ]
 },
 "pitch": -16.18,
 "hideDuration": 500,
 "showDuration": 500,
 "popupMaxHeight": "95%"
},
{
 "items": [
  {
   "begin": "this.MainViewerMapPlayer.set('movementMode', 'free_drag_and_rotation')",
   "media": "this.map_209A5CC3_3C6B_F3F7_4195_F39E49FA562F",
   "player": "this.MainViewerMapPlayer",
   "class": "MapPlayListItem"
  }
 ],
 "id": "playList_55AC79BF_4377_82FE_41CB_2156D909339A",
 "class": "PlayList"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 0,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "panorama_30369998_3A61_D1F7_41C4_CF8E47ED4B09_camera",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 45.75,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_5B719A69_4377_8185_41CF_88159106D757",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B0BB10AF_9491_182C_41B8_D3118E6F2E91",
 "class": "SlideInEffect"
},
{
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_301AE895_3A61_DFF9_41AB_6A71B83D509D_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_301AE895_3A61_DFF9_41AB_6A71B83D509D_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_301AE895_3A61_DFF9_41AB_6A71B83D509D_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_301AE895_3A61_DFF9_41AB_6A71B83D509D_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_301AE895_3A61_DFF9_41AB_6A71B83D509D_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_301AE895_3A61_DFF9_41AB_6A71B83D509D_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_301AE895_3A61_DFF9_41AB_6A71B83D509D_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_301AE895_3A61_DFF9_41AB_6A71B83D509D_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_301AE895_3A61_DFF9_41AB_6A71B83D509D_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_301AE895_3A61_DFF9_41AB_6A71B83D509D_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_301AE895_3A61_DFF9_41AB_6A71B83D509D_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_301AE895_3A61_DFF9_41AB_6A71B83D509D_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_301AE895_3A61_DFF9_41AB_6A71B83D509D_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_301AE895_3A61_DFF9_41AB_6A71B83D509D_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_301AE895_3A61_DFF9_41AB_6A71B83D509D_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_301AE895_3A61_DFF9_41AB_6A71B83D509D_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_301AE895_3A61_DFF9_41AB_6A71B83D509D_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_301AE895_3A61_DFF9_41AB_6A71B83D509D_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_301AE895_3A61_DFF9_41AB_6A71B83D509D_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_301AE895_3A61_DFF9_41AB_6A71B83D509D_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_301AE895_3A61_DFF9_41AB_6A71B83D509D_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_301AE895_3A61_DFF9_41AB_6A71B83D509D_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_301AE895_3A61_DFF9_41AB_6A71B83D509D_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_301AE895_3A61_DFF9_41AB_6A71B83D509D_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_301AE895_3A61_DFF9_41AB_6A71B83D509D_t.jpg"
  }
 ],
 "label": "IMG_20260512_173221_691",
 "hfov": 360,
 "overlays": [
  "this.overlay_0E60A443_3DF9_0A7F_41C9_2CE78B44ABA4",
  "this.overlay_098512C2_3DFF_0E79_41C9_7AA4A5CF13CD",
  "this.overlay_09ECEFE3_3DF9_F63F_41B4_0B35F4700288",
  "this.popup_52333124_435C_8382_41B5_7F4D7489CFA9"
 ],
 "id": "panorama_301AE895_3A61_DFF9_41AB_6A71B83D509D",
 "pitch": 0,
 "adjacentPanoramas": [
  {
   "backwardYaw": 33.87,
   "yaw": -81.4,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_30132375_3A61_F139_419A_F9097618189F"
  },
  {
   "backwardYaw": -73.68,
   "yaw": 98.63,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_303B1AF5_3A63_D339_41C2_0BC19F4940EE"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "partial": false,
 "class": "Panorama",
 "thumbnailUrl": "media/panorama_301AE895_3A61_DFF9_41AB_6A71B83D509D_t.jpg"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 126.53,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_5AC66BC6_4377_868E_41AA_C121440D1E06",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "rotationY": 0,
 "rotationX": 0,
 "hfov": 10.17,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "popupMaxWidth": "95%",
 "yaw": -4.91,
 "popupDistance": 100,
 "hideEasing": "cubic_out",
 "id": "popup_2F475104_3F20_0E56_41B4_B636E4F602EE",
 "class": "PopupPanoramaOverlay",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/popup_2F475104_3F20_0E56_41B4_B636E4F602EE_0_0.png",
    "width": 1024,
    "class": "ImageResourceLevel",
    "height": 768
   },
   {
    "url": "media/popup_2F475104_3F20_0E56_41B4_B636E4F602EE_0_1.png",
    "width": 512,
    "class": "ImageResourceLevel",
    "height": 384
   }
  ]
 },
 "pitch": 8.87,
 "hideDuration": 500,
 "showDuration": 500,
 "popupMaxHeight": "95%"
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B4FDAC36_9491_083D_41E1_7356505AC888",
 "class": "SlideInEffect"
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_88058052_9491_F874_41C8_DB3349E1BEE1",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": -90.02,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_54F8BA21_4377_8185_41BD_C84F04B0BEC3",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": -87.58,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_5B829B29_4377_8785_41C1_EA5E0354E605",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "scaleMode": "fit_inside",
 "class": "Video",
 "width": 1920,
 "label": "Pohon Beringin",
 "loop": false,
 "id": "video_20D6E6F6_3C5A_BF91_419E_532CF53B2224",
 "thumbnailUrl": "media/video_20D6E6F6_3C5A_BF91_419E_532CF53B2224_t.jpg",
 "height": 1440,
 "video": {
  "width": 1920,
  "class": "VideoResource",
  "height": 1440,
  "mp4Url": "media/video_20D6E6F6_3C5A_BF91_419E_532CF53B2224.mp4"
 }
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 78.04,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_55404CB5_4377_828D_41CE_509ECCF039AF",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "rotationY": 0,
 "rotationX": 0,
 "hfov": 9.42,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "popupMaxWidth": "95%",
 "yaw": 5.94,
 "popupDistance": 100,
 "hideEasing": "cubic_out",
 "id": "popup_30069EB0_3F07_8DCA_41C5_E0DBB1852040",
 "class": "PopupPanoramaOverlay",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/popup_30069EB0_3F07_8DCA_41C5_E0DBB1852040_0_0.png",
    "width": 1024,
    "class": "ImageResourceLevel",
    "height": 768
   },
   {
    "url": "media/popup_30069EB0_3F07_8DCA_41C5_E0DBB1852040_0_1.png",
    "width": 512,
    "class": "ImageResourceLevel",
    "height": 384
   }
  ]
 },
 "pitch": -23.8,
 "hideDuration": 500,
 "showDuration": 500,
 "popupMaxHeight": "95%"
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_8B839F4E_9491_086D_41C7_7BE21F22B2B4",
 "class": "SlideInEffect"
},
{
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303B0C8C_3A60_57EF_41C6_2BE1FA3875D0_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_303B0C8C_3A60_57EF_41C6_2BE1FA3875D0_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_303B0C8C_3A60_57EF_41C6_2BE1FA3875D0_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_303B0C8C_3A60_57EF_41C6_2BE1FA3875D0_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303B0C8C_3A60_57EF_41C6_2BE1FA3875D0_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_303B0C8C_3A60_57EF_41C6_2BE1FA3875D0_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_303B0C8C_3A60_57EF_41C6_2BE1FA3875D0_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_303B0C8C_3A60_57EF_41C6_2BE1FA3875D0_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303B0C8C_3A60_57EF_41C6_2BE1FA3875D0_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_303B0C8C_3A60_57EF_41C6_2BE1FA3875D0_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_303B0C8C_3A60_57EF_41C6_2BE1FA3875D0_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_303B0C8C_3A60_57EF_41C6_2BE1FA3875D0_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303B0C8C_3A60_57EF_41C6_2BE1FA3875D0_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_303B0C8C_3A60_57EF_41C6_2BE1FA3875D0_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_303B0C8C_3A60_57EF_41C6_2BE1FA3875D0_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_303B0C8C_3A60_57EF_41C6_2BE1FA3875D0_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303B0C8C_3A60_57EF_41C6_2BE1FA3875D0_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_303B0C8C_3A60_57EF_41C6_2BE1FA3875D0_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_303B0C8C_3A60_57EF_41C6_2BE1FA3875D0_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_303B0C8C_3A60_57EF_41C6_2BE1FA3875D0_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303B0C8C_3A60_57EF_41C6_2BE1FA3875D0_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_303B0C8C_3A60_57EF_41C6_2BE1FA3875D0_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_303B0C8C_3A60_57EF_41C6_2BE1FA3875D0_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_303B0C8C_3A60_57EF_41C6_2BE1FA3875D0_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_303B0C8C_3A60_57EF_41C6_2BE1FA3875D0_t.jpg"
  }
 ],
 "label": "IMG_20260512_173425_183",
 "hfov": 360,
 "overlays": [
  "this.overlay_12692028_3DE9_0A08_41B6_FD699A18FDEB",
  "this.overlay_0E78DDEF_3DE9_1A08_41C5_C2553522DED3",
  "this.overlay_0CD58D34_3DE8_FA19_41A9_91E104568028",
  "this.popup_2F475104_3F20_0E56_41B4_B636E4F602EE"
 ],
 "id": "panorama_303B0C8C_3A60_57EF_41C6_2BE1FA3875D0",
 "pitch": 0,
 "adjacentPanoramas": [
  {
   "backwardYaw": 32.67,
   "yaw": 57.31,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_3019B165_3A60_5159_41CB_87912C61EBBF"
  },
  {
   "backwardYaw": 32.05,
   "yaw": -134.73,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_30369998_3A61_D1F7_41C4_CF8E47ED4B09"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "partial": false,
 "class": "Panorama",
 "thumbnailUrl": "media/panorama_303B0C8C_3A60_57EF_41C6_2BE1FA3875D0_t.jpg"
},
{
 "audio": {
  "mp3Url": "media/audio_2CB82287_3D79_0E07_41BD_E153EEB2ED34.mp3",
  "oggUrl": "media/audio_2CB82287_3D79_0E07_41BD_E153EEB2ED34.ogg",
  "class": "AudioResource"
 },
 "data": {
  "label": "Kenanga.m4a"
 },
 "id": "audio_2CB82287_3D79_0E07_41BD_E153EEB2ED34",
 "class": "MediaAudio",
 "autoplay": true
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": -76.15,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_59419C0A_4377_8186_41CA_DA0F070BA2CF",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_6F775B48_7EFC_4464_41D0_5F685A6DF4DF",
 "class": "SlideInEffect"
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B1670F28_94B1_09D5_41A1_2C5A4ED7D4DC",
 "class": "SlideInEffect"
},
{
 "audio": {
  "mp3Url": "media/audio_2F5A7DDC_3F27_F1F5_41CC_E41D794705F5.mp3",
  "oggUrl": "media/audio_2F5A7DDC_3F27_F1F5_41CC_E41D794705F5.ogg",
  "class": "AudioResource"
 },
 "data": {
  "label": "Jambu air.m4a"
 },
 "id": "audio_2F5A7DDC_3F27_F1F5_41CC_E41D794705F5",
 "class": "MediaAudio",
 "autoplay": true
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B27E5D6D_94B3_082C_41E1_33D169919C25",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": -94.2,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_5B0A2A90_4377_8683_41B5_CC858B8BB0B9",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30133E48_3A60_3357_41CC_0EF7B37DF252_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30133E48_3A60_3357_41CC_0EF7B37DF252_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30133E48_3A60_3357_41CC_0EF7B37DF252_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30133E48_3A60_3357_41CC_0EF7B37DF252_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30133E48_3A60_3357_41CC_0EF7B37DF252_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30133E48_3A60_3357_41CC_0EF7B37DF252_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30133E48_3A60_3357_41CC_0EF7B37DF252_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30133E48_3A60_3357_41CC_0EF7B37DF252_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30133E48_3A60_3357_41CC_0EF7B37DF252_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30133E48_3A60_3357_41CC_0EF7B37DF252_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30133E48_3A60_3357_41CC_0EF7B37DF252_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30133E48_3A60_3357_41CC_0EF7B37DF252_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30133E48_3A60_3357_41CC_0EF7B37DF252_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30133E48_3A60_3357_41CC_0EF7B37DF252_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30133E48_3A60_3357_41CC_0EF7B37DF252_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30133E48_3A60_3357_41CC_0EF7B37DF252_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30133E48_3A60_3357_41CC_0EF7B37DF252_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30133E48_3A60_3357_41CC_0EF7B37DF252_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30133E48_3A60_3357_41CC_0EF7B37DF252_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30133E48_3A60_3357_41CC_0EF7B37DF252_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30133E48_3A60_3357_41CC_0EF7B37DF252_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30133E48_3A60_3357_41CC_0EF7B37DF252_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30133E48_3A60_3357_41CC_0EF7B37DF252_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30133E48_3A60_3357_41CC_0EF7B37DF252_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_30133E48_3A60_3357_41CC_0EF7B37DF252_t.jpg"
  }
 ],
 "label": "gedung-pendaftaran",
 "hfov": 360,
 "overlays": [
  "this.overlay_2DD78502_3D6B_0BF9_41B0_7B30D1386F6E",
  "this.overlay_2C0AE4C5_3D6B_0A7B_41AB_EDF93273AD39",
  "this.overlay_2CAC4B96_3D69_1E19_4142_CDF3930F1D96",
  "this.popup_29D2331B_3D6B_0E0F_41CD_70A13E3ABC8C",
  "this.overlay_30DDFF38_3EEE_9469_4178_CA8A6D072148",
  "this.popup_30B01372_3EEE_8CF9_419B_CD6DBD14BEC2"
 ],
 "id": "panorama_30133E48_3A60_3357_41CC_0EF7B37DF252",
 "pitch": 0,
 "adjacentPanoramas": [
  {
   "backwardYaw": -112.15,
   "yaw": -94.44,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_30193569_3A60_D129_41B1_6F9F5878D1DE"
  },
  {
   "backwardYaw": -83.94,
   "yaw": 79.82,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_3018EDA0_3A60_51D8_41C5_079B6892BF39"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "partial": false,
 "class": "Panorama",
 "thumbnailUrl": "media/panorama_30133E48_3A60_3357_41CC_0EF7B37DF252_t.jpg"
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B21F8580_94B3_18D5_41C5_19BFB320DA74",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "rotationY": 0,
 "rotationX": 0,
 "hfov": 10.25,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "popupMaxWidth": "95%",
 "yaw": 138.13,
 "popupDistance": 100,
 "hideEasing": "cubic_out",
 "id": "popup_1C95EE49_3CAA_AEF3_41CA_105979E2BD23",
 "class": "PopupPanoramaOverlay",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/popup_1C95EE49_3CAA_AEF3_41CA_105979E2BD23_0_0.png",
    "width": 1024,
    "class": "ImageResourceLevel",
    "height": 768
   },
   {
    "url": "media/popup_1C95EE49_3CAA_AEF3_41CA_105979E2BD23_0_1.png",
    "width": 512,
    "class": "ImageResourceLevel",
    "height": 384
   }
  ]
 },
 "pitch": 5.51,
 "hideDuration": 500,
 "showDuration": 500,
 "popupMaxHeight": "95%"
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B6DC70EB_9493_3854_41DE_A2CA859C752F",
 "class": "SlideInEffect"
},
{
 "rotationY": 0,
 "rotationX": 0,
 "hfov": 10.2,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "popupMaxWidth": "95%",
 "yaw": 45.61,
 "popupDistance": 100,
 "hideEasing": "cubic_out",
 "id": "popup_2D0E0FF7_3F05_8B36_41C0_62E27ED7DE46",
 "class": "PopupPanoramaOverlay",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/popup_2D0E0FF7_3F05_8B36_41C0_62E27ED7DE46_0_0.png",
    "width": 1024,
    "class": "ImageResourceLevel",
    "height": 768
   },
   {
    "url": "media/popup_2D0E0FF7_3F05_8B36_41C0_62E27ED7DE46_0_1.png",
    "width": 512,
    "class": "ImageResourceLevel",
    "height": 384
   }
  ]
 },
 "pitch": -7.67,
 "hideDuration": 500,
 "showDuration": 500,
 "popupMaxHeight": "95%"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 0,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "panorama_303B0C8C_3A60_57EF_41C6_2BE1FA3875D0_camera",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B6899F1B_9497_09EB_41D0_1592754F094F",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "audio": {
  "mp3Url": "media/audio_3398E077_3FCF_AA78_41C9_BFCCFC3466AC.mp3",
  "oggUrl": "media/audio_3398E077_3FCF_AA78_41C9_BFCCFC3466AC.ogg",
  "class": "AudioResource"
 },
 "data": {
  "label": "GUS TEJA-MELODY OF PEACE (1)"
 },
 "id": "audio_3398E077_3FCF_AA78_41C9_BFCCFC3466AC",
 "class": "MediaAudio",
 "autoplay": true
},
{
 "rotationY": 0,
 "rotationX": 0,
 "hfov": 10.27,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "popupMaxWidth": "95%",
 "yaw": -6.62,
 "popupDistance": 100,
 "hideEasing": "cubic_out",
 "id": "popup_29D2331B_3D6B_0E0F_41CD_70A13E3ABC8C",
 "class": "PopupPanoramaOverlay",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/popup_29D2331B_3D6B_0E0F_41CD_70A13E3ABC8C_0_0.png",
    "width": 1024,
    "class": "ImageResourceLevel",
    "height": 768
   },
   {
    "url": "media/popup_29D2331B_3D6B_0E0F_41CD_70A13E3ABC8C_0_1.png",
    "width": 512,
    "class": "ImageResourceLevel",
    "height": 384
   }
  ]
 },
 "pitch": -4.03,
 "hideDuration": 500,
 "showDuration": 500,
 "popupMaxHeight": "95%"
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B34A3F38_94B1_0834_41DF_0359CC70247E",
 "class": "SlideInEffect"
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B6F65D40_9493_0854_41D3_91100B2C991E",
 "class": "SlideInEffect"
},
{
 "audio": {
  "mp3Url": "media/audio_522888FD_435F_827D_41BC_DB695BF96D37.mp3",
  "oggUrl": "media/audio_522888FD_435F_827D_41BC_DB695BF96D37.ogg",
  "class": "AudioResource"
 },
 "data": {
  "label": "Pohon kelapa.m4a"
 },
 "id": "audio_522888FD_435F_827D_41BC_DB695BF96D37",
 "class": "MediaAudio",
 "autoplay": true
},
{
 "audio": {
  "mp3Url": "media/audio_31771C79_3EDE_EAD4_41B9_426C83D37781.mp3",
  "oggUrl": "media/audio_31771C79_3EDE_EAD4_41B9_426C83D37781.ogg",
  "class": "AudioResource"
 },
 "data": {
  "label": "Palem kuning.m4a"
 },
 "id": "audio_31771C79_3EDE_EAD4_41B9_426C83D37781",
 "class": "MediaAudio",
 "autoplay": true
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 91.05,
  "hfov": 129,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_5B3C3A8A_4377_8686_41CA_4A01E40C8CA8",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_8A954146_9497_385C_41BA_68B31A1C0575",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "buttonPause": "this.IconButton_2CBA5E3B_3F7D_3F86_41C2_946F174C64DA",
 "viewerArea": "this.MainViewer",
 "class": "PhotoAlbumPlayer",
 "id": "MainViewerPhotoAlbumPlayer",
 "buttonRestart": "this.IconButton_2CBABE3B_3F7D_3F86_41C9_05E326586E36"
},
{
 "rotationY": 0,
 "rotationX": 0,
 "hfov": 10.19,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "popupMaxWidth": "95%",
 "yaw": -1.34,
 "popupDistance": 100,
 "hideEasing": "cubic_out",
 "id": "popup_2EEF298C_3F1E_B7D9_41C5_A645809DD699",
 "class": "PopupPanoramaOverlay",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/popup_2EEF298C_3F1E_B7D9_41C5_A645809DD699_0_0.png",
    "width": 1024,
    "class": "ImageResourceLevel",
    "height": 768
   },
   {
    "url": "media/popup_2EEF298C_3F1E_B7D9_41C5_A645809DD699_0_1.png",
    "width": 512,
    "class": "ImageResourceLevel",
    "height": 384
   }
  ]
 },
 "pitch": -8.08,
 "hideDuration": 500,
 "showDuration": 500,
 "popupMaxHeight": "95%"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 0,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "panorama_3011E7B9_3A61_D129_41C9_32DDEDC460E4_camera",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": -91.66,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_54831A51_4377_8182_41AC_AF793CC19C5F",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B65E46AF_9493_182B_41DF_8471ED8FC98E",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3036FDB9_3A61_F129_41BE_AA107B11A049_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_3036FDB9_3A61_F129_41BE_AA107B11A049_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_3036FDB9_3A61_F129_41BE_AA107B11A049_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_3036FDB9_3A61_F129_41BE_AA107B11A049_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3036FDB9_3A61_F129_41BE_AA107B11A049_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_3036FDB9_3A61_F129_41BE_AA107B11A049_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_3036FDB9_3A61_F129_41BE_AA107B11A049_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_3036FDB9_3A61_F129_41BE_AA107B11A049_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3036FDB9_3A61_F129_41BE_AA107B11A049_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_3036FDB9_3A61_F129_41BE_AA107B11A049_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_3036FDB9_3A61_F129_41BE_AA107B11A049_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_3036FDB9_3A61_F129_41BE_AA107B11A049_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3036FDB9_3A61_F129_41BE_AA107B11A049_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_3036FDB9_3A61_F129_41BE_AA107B11A049_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_3036FDB9_3A61_F129_41BE_AA107B11A049_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_3036FDB9_3A61_F129_41BE_AA107B11A049_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3036FDB9_3A61_F129_41BE_AA107B11A049_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_3036FDB9_3A61_F129_41BE_AA107B11A049_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_3036FDB9_3A61_F129_41BE_AA107B11A049_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_3036FDB9_3A61_F129_41BE_AA107B11A049_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3036FDB9_3A61_F129_41BE_AA107B11A049_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_3036FDB9_3A61_F129_41BE_AA107B11A049_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_3036FDB9_3A61_F129_41BE_AA107B11A049_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_3036FDB9_3A61_F129_41BE_AA107B11A049_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_3036FDB9_3A61_F129_41BE_AA107B11A049_t.jpg"
  }
 ],
 "label": "depan-fkes",
 "hfov": 360,
 "overlays": [
  "this.overlay_26B9BC9A_3DAB_1A08_41B1_A9950B99450F",
  "this.overlay_210C3F1C_3DA9_1609_41C0_3EE32291D34E",
  "this.overlay_107B22A8_3DDB_0E09_41C3_0B74E4404A84",
  "this.overlay_11C72072_3DDB_0A19_41CC_C362CEE3E99A"
 ],
 "id": "panorama_3036FDB9_3A61_F129_41BE_AA107B11A049",
 "pitch": 0,
 "adjacentPanoramas": [
  {
   "backwardYaw": 85.86,
   "yaw": -113.01,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_30E67D7E_3A60_312B_41C8_4684C9090882"
  },
  {
   "backwardYaw": 92.42,
   "yaw": -42.31,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_303924C2_3A60_375B_41C2_466A9C01AFEB"
  },
  {
   "backwardYaw": -176.71,
   "yaw": 27.28,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_3011E7B9_3A61_D129_41C9_32DDEDC460E4"
  },
  {
   "backwardYaw": 40.5,
   "yaw": -173.89,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_30136B27_3A60_32D9_41C4_E3B499C62CEF"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "partial": false,
 "class": "Panorama",
 "thumbnailUrl": "media/panorama_3036FDB9_3A61_F129_41BE_AA107B11A049_t.jpg"
},
{
 "audio": {
  "mp3Url": "media/audio_4CBB5F2C_4354_9F83_41B2_BB68233BEE61.mp3",
  "oggUrl": "media/audio_4CBB5F2C_4354_9F83_41B2_BB68233BEE61.ogg",
  "class": "AudioResource"
 },
 "data": {
  "label": "Terompet kuning.m4a (1)"
 },
 "id": "audio_4CBB5F2C_4354_9F83_41B2_BB68233BEE61",
 "class": "MediaAudio",
 "autoplay": true
},
{
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30132375_3A61_F139_419A_F9097618189F_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30132375_3A61_F139_419A_F9097618189F_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30132375_3A61_F139_419A_F9097618189F_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30132375_3A61_F139_419A_F9097618189F_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30132375_3A61_F139_419A_F9097618189F_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30132375_3A61_F139_419A_F9097618189F_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30132375_3A61_F139_419A_F9097618189F_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30132375_3A61_F139_419A_F9097618189F_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30132375_3A61_F139_419A_F9097618189F_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30132375_3A61_F139_419A_F9097618189F_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30132375_3A61_F139_419A_F9097618189F_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30132375_3A61_F139_419A_F9097618189F_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30132375_3A61_F139_419A_F9097618189F_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30132375_3A61_F139_419A_F9097618189F_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30132375_3A61_F139_419A_F9097618189F_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30132375_3A61_F139_419A_F9097618189F_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30132375_3A61_F139_419A_F9097618189F_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30132375_3A61_F139_419A_F9097618189F_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30132375_3A61_F139_419A_F9097618189F_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30132375_3A61_F139_419A_F9097618189F_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30132375_3A61_F139_419A_F9097618189F_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30132375_3A61_F139_419A_F9097618189F_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30132375_3A61_F139_419A_F9097618189F_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30132375_3A61_F139_419A_F9097618189F_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_30132375_3A61_F139_419A_F9097618189F_t.jpg"
  }
 ],
 "label": "pertigaan-teknik",
 "hfov": 360,
 "overlays": [
  "this.overlay_247F1D04_3DA7_3BF9_41A0_5BF90E11C3CB",
  "this.overlay_24681C3C_3DA9_1A08_419C_AD952344294F",
  "this.overlay_26983157_3DA9_0A07_41C6_E767B9302936"
 ],
 "id": "panorama_30132375_3A61_F139_419A_F9097618189F",
 "pitch": 0,
 "adjacentPanoramas": [
  {
   "backwardYaw": 89.98,
   "yaw": -22.65,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_303941AF_3A60_5129_41CA_81B38E2078FF"
  },
  {
   "backwardYaw": 90.46,
   "yaw": 154.91,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_3004D1FB_3A60_5129_419B_DFA67A89D712"
  },
  {
   "backwardYaw": -81.4,
   "yaw": 33.87,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_301AE895_3A61_DFF9_41AB_6A71B83D509D"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "partial": false,
 "class": "Panorama",
 "thumbnailUrl": "media/panorama_30132375_3A61_F139_419A_F9097618189F_t.jpg"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 100.66,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_54B5BA4A_4377_8187_4180_F7EAB83DB5B3",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_6E1D1A84_7EFC_44EC_41D2_A7D7A6578CE1",
 "class": "SlideInEffect"
},
{
 "rotationY": 0,
 "rotationX": 0,
 "hfov": 10.3,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "popupMaxWidth": "95%",
 "yaw": -0.24,
 "popupDistance": 100,
 "hideEasing": "cubic_out",
 "id": "popup_2C1A560E_3F67_CF9F_41C1_494AF35074B6",
 "class": "PopupPanoramaOverlay",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/popup_2C1A560E_3F67_CF9F_41C1_494AF35074B6_0_0.png",
    "width": 1024,
    "class": "ImageResourceLevel",
    "height": 768
   },
   {
    "url": "media/popup_2C1A560E_3F67_CF9F_41C1_494AF35074B6_0_1.png",
    "width": 512,
    "class": "ImageResourceLevel",
    "height": 384
   }
  ]
 },
 "pitch": 0.36,
 "hideDuration": 500,
 "showDuration": 500,
 "popupMaxHeight": "95%"
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_6E417DE0_7EFD_DC24_41C1_9DAD95E670ED",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 0,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "panorama_30101FD7_3A60_3179_41C3_113097DF0D20_camera",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "audio": {
  "mp3Url": "media/audio_31D8C2CA_3F06_955F_41C2_D6375FAD934A.mp3",
  "oggUrl": "media/audio_31D8C2CA_3F06_955F_41C2_D6375FAD934A.ogg",
  "class": "AudioResource"
 },
 "data": {
  "label": "Sirih Hijau.m4a"
 },
 "id": "audio_31D8C2CA_3F06_955F_41C2_D6375FAD934A",
 "class": "MediaAudio",
 "autoplay": true
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": -81.37,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_55282CD7_4377_828D_41C9_BEDF0964CD51",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B568C9B2_9491_0835_41E0_7C027FD6DCB1",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 179.38,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_5A711B5F_4377_87BD_41BD_F124D1654912",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_8BAF5302_9493_39D5_41C8_B519ABDBC4E9",
 "class": "SlideInEffect"
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_8B6C9DB3_949F_083B_41CD_C9D467FE2549",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B681F4A4_9491_78DD_41E2_5B76E3856C13",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "audio": {
  "mp3Url": "media/audio_2FE8ED82_3D69_3AF9_41B9_F40514110021.mp3",
  "oggUrl": "media/audio_2FE8ED82_3D69_3AF9_41B9_F40514110021.ogg",
  "class": "AudioResource"
 },
 "data": {
  "label": "Kelor.m4a"
 },
 "id": "audio_2FE8ED82_3D69_3AF9_41B9_F40514110021",
 "class": "MediaAudio",
 "autoplay": true
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B77CFA6F_9491_082B_41E0_D85FC35AABCA",
 "class": "SlideInEffect"
},
{
 "audio": {
  "mp3Url": "media/audio_2DD2358A_3F06_9FD9_41C6_E41DE0A5B12F.mp3",
  "oggUrl": "media/audio_2DD2358A_3F06_9FD9_41C6_E41DE0A5B12F.ogg",
  "class": "AudioResource"
 },
 "data": {
  "label": "Heliconia.m4a"
 },
 "id": "audio_2DD2358A_3F06_9FD9_41C6_E41DE0A5B12F",
 "class": "MediaAudio",
 "autoplay": true
},
{
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3019B165_3A60_5159_41CB_87912C61EBBF_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_3019B165_3A60_5159_41CB_87912C61EBBF_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_3019B165_3A60_5159_41CB_87912C61EBBF_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_3019B165_3A60_5159_41CB_87912C61EBBF_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3019B165_3A60_5159_41CB_87912C61EBBF_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_3019B165_3A60_5159_41CB_87912C61EBBF_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_3019B165_3A60_5159_41CB_87912C61EBBF_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_3019B165_3A60_5159_41CB_87912C61EBBF_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3019B165_3A60_5159_41CB_87912C61EBBF_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_3019B165_3A60_5159_41CB_87912C61EBBF_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_3019B165_3A60_5159_41CB_87912C61EBBF_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_3019B165_3A60_5159_41CB_87912C61EBBF_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3019B165_3A60_5159_41CB_87912C61EBBF_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_3019B165_3A60_5159_41CB_87912C61EBBF_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_3019B165_3A60_5159_41CB_87912C61EBBF_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_3019B165_3A60_5159_41CB_87912C61EBBF_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3019B165_3A60_5159_41CB_87912C61EBBF_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_3019B165_3A60_5159_41CB_87912C61EBBF_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_3019B165_3A60_5159_41CB_87912C61EBBF_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_3019B165_3A60_5159_41CB_87912C61EBBF_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3019B165_3A60_5159_41CB_87912C61EBBF_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_3019B165_3A60_5159_41CB_87912C61EBBF_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_3019B165_3A60_5159_41CB_87912C61EBBF_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_3019B165_3A60_5159_41CB_87912C61EBBF_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_3019B165_3A60_5159_41CB_87912C61EBBF_t.jpg"
  }
 ],
 "label": "pengkolan-lppm",
 "hfov": 360,
 "overlays": [
  "this.overlay_1A031D51_3DAB_FA1B_41C4_01BC52252BD5",
  "this.overlay_1A4CF6EA_3DA9_1609_4131_525EDB3F32E4",
  "this.overlay_141BECD3_3DA8_FA1F_41C5_1EB6C3F3449D",
  "this.popup_2EEF298C_3F1E_B7D9_41C5_A645809DD699"
 ],
 "id": "panorama_3019B165_3A60_5159_41CB_87912C61EBBF",
 "pitch": 0,
 "adjacentPanoramas": [
  {
   "backwardYaw": -119.02,
   "yaw": -96.57,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_303B367B_3A60_5329_41CB_C786100FBECB"
  },
  {
   "backwardYaw": 57.31,
   "yaw": 32.67,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_303B0C8C_3A60_57EF_41C6_2BE1FA3875D0"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "partial": false,
 "class": "Panorama",
 "thumbnailUrl": "media/panorama_3019B165_3A60_5159_41CB_87912C61EBBF_t.jpg"
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B79FD722_9493_39D4_41D5_0A9CE563DBEC",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "rotationY": 0,
 "rotationX": 0,
 "hfov": 10.15,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "popupMaxWidth": "95%",
 "yaw": -41.97,
 "popupDistance": 100,
 "hideEasing": "cubic_out",
 "id": "popup_2E3ECE42_3EF3_B419_41B4_001908711480",
 "class": "PopupPanoramaOverlay",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/popup_2E3ECE42_3EF3_B419_41B4_001908711480_0_0.png",
    "width": 1024,
    "class": "ImageResourceLevel",
    "height": 768
   },
   {
    "url": "media/popup_2E3ECE42_3EF3_B419_41B4_001908711480_0_1.png",
    "width": 512,
    "class": "ImageResourceLevel",
    "height": 384
   }
  ]
 },
 "pitch": 9.63,
 "hideDuration": 500,
 "showDuration": 500,
 "popupMaxHeight": "95%"
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_6DC2F695_7F0D_CCEC_41DE_1717A5BCC13E",
 "class": "SlideInEffect"
},
{
 "audio": {
  "mp3Url": "media/audio_57D76362_434C_8786_41BD_B6A578E73576.mp3",
  "oggUrl": "media/audio_57D76362_434C_8786_41BD_B6A578E73576.ogg",
  "class": "AudioResource"
 },
 "data": {
  "label": "belimbing-wuluh"
 },
 "id": "audio_57D76362_434C_8786_41BD_B6A578E73576",
 "class": "MediaAudio",
 "autoplay": true
},
{
 "rotationY": 0,
 "rotationX": 0,
 "hfov": 10.11,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "popupMaxWidth": "95%",
 "yaw": 48.9,
 "popupDistance": 100,
 "hideEasing": "cubic_out",
 "id": "popup_78CC59EA_3D5B_1A08_419D_9B1926282CF0",
 "class": "PopupPanoramaOverlay",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/popup_78CC59EA_3D5B_1A08_419D_9B1926282CF0_0_0.png",
    "width": 1024,
    "class": "ImageResourceLevel",
    "height": 768
   },
   {
    "url": "media/popup_78CC59EA_3D5B_1A08_419D_9B1926282CF0_0_1.png",
    "width": 512,
    "class": "ImageResourceLevel",
    "height": 384
   }
  ]
 },
 "pitch": 10.79,
 "hideDuration": 500,
 "showDuration": 500,
 "popupMaxHeight": "95%"
},
{
 "rotationY": 0,
 "rotationX": 0,
 "hfov": 10.25,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "popupMaxWidth": "95%",
 "yaw": 26.12,
 "popupDistance": 100,
 "hideEasing": "cubic_out",
 "id": "popup_2F53EA26_3EF1_9C19_41C5_AF12676D4657",
 "class": "PopupPanoramaOverlay",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/popup_2F53EA26_3EF1_9C19_41C5_AF12676D4657_0_0.png",
    "width": 1024,
    "class": "ImageResourceLevel",
    "height": 768
   },
   {
    "url": "media/popup_2F53EA26_3EF1_9C19_41C5_AF12676D4657_0_1.png",
    "width": 512,
    "class": "ImageResourceLevel",
    "height": 384
   }
  ]
 },
 "pitch": 5.37,
 "hideDuration": 500,
 "showDuration": 500,
 "popupMaxHeight": "95%"
},
{
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303924C2_3A60_375B_41C2_466A9C01AFEB_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_303924C2_3A60_375B_41C2_466A9C01AFEB_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_303924C2_3A60_375B_41C2_466A9C01AFEB_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_303924C2_3A60_375B_41C2_466A9C01AFEB_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303924C2_3A60_375B_41C2_466A9C01AFEB_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_303924C2_3A60_375B_41C2_466A9C01AFEB_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_303924C2_3A60_375B_41C2_466A9C01AFEB_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_303924C2_3A60_375B_41C2_466A9C01AFEB_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303924C2_3A60_375B_41C2_466A9C01AFEB_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_303924C2_3A60_375B_41C2_466A9C01AFEB_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_303924C2_3A60_375B_41C2_466A9C01AFEB_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_303924C2_3A60_375B_41C2_466A9C01AFEB_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303924C2_3A60_375B_41C2_466A9C01AFEB_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_303924C2_3A60_375B_41C2_466A9C01AFEB_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_303924C2_3A60_375B_41C2_466A9C01AFEB_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_303924C2_3A60_375B_41C2_466A9C01AFEB_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303924C2_3A60_375B_41C2_466A9C01AFEB_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_303924C2_3A60_375B_41C2_466A9C01AFEB_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_303924C2_3A60_375B_41C2_466A9C01AFEB_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_303924C2_3A60_375B_41C2_466A9C01AFEB_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303924C2_3A60_375B_41C2_466A9C01AFEB_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_303924C2_3A60_375B_41C2_466A9C01AFEB_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_303924C2_3A60_375B_41C2_466A9C01AFEB_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_303924C2_3A60_375B_41C2_466A9C01AFEB_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_303924C2_3A60_375B_41C2_466A9C01AFEB_t.jpg"
  }
 ],
 "label": "kiri-fkes",
 "hfov": 360,
 "overlays": [
  "this.overlay_1A29C97D_3DA8_FA08_41C4_80849940803A",
  "this.overlay_1B04D53F_3DA9_0A08_419B_1570EDD4DAAE",
  "this.overlay_1958F2DE_3DAB_0E09_41BC_7C92E476BA8E",
  "this.popup_2ECE8B8F_3F0D_8BD7_41BB_9190DD2CB07A",
  "this.overlay_2F81D992_3F06_97C9_41CE_F804DE0C22E3",
  "this.popup_2EA78204_3F07_94CA_41CC_89AE1B29CDEF"
 ],
 "id": "panorama_303924C2_3A60_375B_41C2_466A9C01AFEB",
 "pitch": 0,
 "adjacentPanoramas": [
  {
   "backwardYaw": -42.31,
   "yaw": 92.42,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_3036FDB9_3A61_F129_41BE_AA107B11A049"
  },
  {
   "backwardYaw": -113.32,
   "yaw": -63.45,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_301E4961_3A60_3159_41BF_5D418350142A"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "partial": false,
 "class": "Panorama",
 "thumbnailUrl": "media/panorama_303924C2_3A60_375B_41C2_466A9C01AFEB_t.jpg"
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B59EA966_9497_085D_41D4_CC23D3789789",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 0,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "panorama_301A1AE5_3A60_3359_419A_2BB1EA00ADA6_camera",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 0,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "panorama_30156DC3_3A60_7159_41B2_BF1DCD2620F3_camera",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 75.16,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_5BC68AEC_4377_8682_41AA_1B4200E4AB66",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 67.85,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_543F89FF_4377_827D_41A9_C88E374B11FB",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30136B27_3A60_32D9_41C4_E3B499C62CEF_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30136B27_3A60_32D9_41C4_E3B499C62CEF_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30136B27_3A60_32D9_41C4_E3B499C62CEF_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30136B27_3A60_32D9_41C4_E3B499C62CEF_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30136B27_3A60_32D9_41C4_E3B499C62CEF_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30136B27_3A60_32D9_41C4_E3B499C62CEF_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30136B27_3A60_32D9_41C4_E3B499C62CEF_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30136B27_3A60_32D9_41C4_E3B499C62CEF_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30136B27_3A60_32D9_41C4_E3B499C62CEF_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30136B27_3A60_32D9_41C4_E3B499C62CEF_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30136B27_3A60_32D9_41C4_E3B499C62CEF_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30136B27_3A60_32D9_41C4_E3B499C62CEF_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30136B27_3A60_32D9_41C4_E3B499C62CEF_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30136B27_3A60_32D9_41C4_E3B499C62CEF_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30136B27_3A60_32D9_41C4_E3B499C62CEF_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30136B27_3A60_32D9_41C4_E3B499C62CEF_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30136B27_3A60_32D9_41C4_E3B499C62CEF_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30136B27_3A60_32D9_41C4_E3B499C62CEF_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30136B27_3A60_32D9_41C4_E3B499C62CEF_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30136B27_3A60_32D9_41C4_E3B499C62CEF_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30136B27_3A60_32D9_41C4_E3B499C62CEF_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30136B27_3A60_32D9_41C4_E3B499C62CEF_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30136B27_3A60_32D9_41C4_E3B499C62CEF_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30136B27_3A60_32D9_41C4_E3B499C62CEF_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_30136B27_3A60_32D9_41C4_E3B499C62CEF_t.jpg"
  }
 ],
 "label": "pertigaan-beringin",
 "hfov": 360,
 "overlays": [
  "this.overlay_1DAD9301_3DB9_0FFB_41C0_07456A835A7D",
  "this.overlay_1EEA16A9_3DB9_160B_41CA_50F180026D00",
  "this.overlay_1FEF0AC3_3DBB_1E7F_41C4_F687F060F1E0",
  "this.overlay_1CF482C2_3DBB_0E79_41CC_2CF9F400D230",
  "this.popup_2E5035D0_3F06_7F4A_41BA_0F17EF580F40"
 ],
 "id": "panorama_30136B27_3A60_32D9_41C4_E3B499C62CEF",
 "pitch": 0,
 "adjacentPanoramas": [
  {
   "backwardYaw": 77.83,
   "yaw": 113.15,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_30141129_3A60_5129_41A5_AA0A00CC4580"
  },
  {
   "backwardYaw": 83.19,
   "yaw": -134.25,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_301AA404_3A61_D6DB_41BC_16DC0EC08525"
  },
  {
   "backwardYaw": -173.89,
   "yaw": 40.5,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_3036FDB9_3A61_F129_41BE_AA107B11A049"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "partial": false,
 "class": "Panorama",
 "thumbnailUrl": "media/panorama_30136B27_3A60_32D9_41C4_E3B499C62CEF_t.jpg"
},
{
 "rotationY": 0,
 "rotationX": 0,
 "hfov": 10.19,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "popupMaxWidth": "95%",
 "yaw": 3.67,
 "popupDistance": 100,
 "hideEasing": "cubic_out",
 "id": "popup_51941F5D_435F_9FBD_41C7_5787A786222E",
 "class": "PopupPanoramaOverlay",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/popup_51941F5D_435F_9FBD_41C7_5787A786222E_0_0.png",
    "width": 1024,
    "class": "ImageResourceLevel",
    "height": 768
   },
   {
    "url": "media/popup_51941F5D_435F_9FBD_41C7_5787A786222E_0_1.png",
    "width": 512,
    "class": "ImageResourceLevel",
    "height": 384
   }
  ]
 },
 "pitch": -8.22,
 "hideDuration": 500,
 "showDuration": 500,
 "popupMaxHeight": "95%"
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B67B571B_9491_79F4_41E0_0469A8275BE5",
 "class": "SlideInEffect"
},
{
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303913B8_3A60_5137_41C5_E96D274A26E9_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_303913B8_3A60_5137_41C5_E96D274A26E9_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_303913B8_3A60_5137_41C5_E96D274A26E9_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_303913B8_3A60_5137_41C5_E96D274A26E9_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303913B8_3A60_5137_41C5_E96D274A26E9_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_303913B8_3A60_5137_41C5_E96D274A26E9_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_303913B8_3A60_5137_41C5_E96D274A26E9_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_303913B8_3A60_5137_41C5_E96D274A26E9_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303913B8_3A60_5137_41C5_E96D274A26E9_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_303913B8_3A60_5137_41C5_E96D274A26E9_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_303913B8_3A60_5137_41C5_E96D274A26E9_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_303913B8_3A60_5137_41C5_E96D274A26E9_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303913B8_3A60_5137_41C5_E96D274A26E9_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_303913B8_3A60_5137_41C5_E96D274A26E9_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_303913B8_3A60_5137_41C5_E96D274A26E9_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_303913B8_3A60_5137_41C5_E96D274A26E9_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303913B8_3A60_5137_41C5_E96D274A26E9_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_303913B8_3A60_5137_41C5_E96D274A26E9_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_303913B8_3A60_5137_41C5_E96D274A26E9_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_303913B8_3A60_5137_41C5_E96D274A26E9_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303913B8_3A60_5137_41C5_E96D274A26E9_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_303913B8_3A60_5137_41C5_E96D274A26E9_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_303913B8_3A60_5137_41C5_E96D274A26E9_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_303913B8_3A60_5137_41C5_E96D274A26E9_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_303913B8_3A60_5137_41C5_E96D274A26E9_t.jpg"
  }
 ],
 "label": "depan-perpus",
 "hfov": 360,
 "overlays": [
  "this.overlay_1BBD1697_3DA8_F618_41B4_50564AEE7E2A",
  "this.overlay_1BD1AA67_3DA9_1E07_41B4_B23C31D8F2C3",
  "this.overlay_1AB8AE67_3DA9_1638_41C0_CF886C8B8CF9",
  "this.popup_2EDB4B19_3F1F_94FB_41C7_5FAB25B209D0"
 ],
 "id": "panorama_303913B8_3A60_5137_41C5_E96D274A26E9",
 "pitch": 0,
 "adjacentPanoramas": [
  {
   "backwardYaw": 88.34,
   "yaw": -35.14,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_303B367B_3A60_5329_41CB_C786100FBECB"
  },
  {
   "backwardYaw": 67.88,
   "yaw": -144.69,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_30156DC3_3A60_7159_41B2_BF1DCD2620F3"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "partial": false,
 "class": "Panorama",
 "thumbnailUrl": "media/panorama_303913B8_3A60_5137_41C5_E96D274A26E9_t.jpg"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": -146.13,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_5A41AB6C_4377_8783_41AE_23C90E9CBA32",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_8AA69BBF_9491_082C_419F_18F08AED488F",
 "class": "SlideInEffect"
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_8BFC2468_9491_1854_41BF_A5CC5585CF55",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 159.58,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_5BF62ADB_4377_8685_4182_36E3809D8C18",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_898428F2_9493_0835_41DD_CCF2E926B3B1",
 "class": "SlideInEffect"
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B3F4D89D_94B1_08EC_41A7_AA127AB48C60",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "audio": {
  "mp3Url": "media/audio_2E2824DA_3F06_FD7E_41B0_8B258D2013BD.mp3",
  "oggUrl": "media/audio_2E2824DA_3F06_FD7E_41B0_8B258D2013BD.ogg",
  "class": "AudioResource"
 },
 "data": {
  "label": "Kunyit.m4a"
 },
 "id": "audio_2E2824DA_3F06_FD7E_41B0_8B258D2013BD",
 "class": "MediaAudio",
 "autoplay": true
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B1D80C9F_9491_08EB_41DD_FC28B6347ECB",
 "class": "SlideInEffect"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 98.6,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_54C75A2F_4377_819D_41C1_173C6D1DBE64",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_6F3D598C_7EFC_44FC_41C4_DE9C841D39F3",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": -139.5,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_5A609B4B_4377_8786_41B3_AC51C50D8999",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "buttonPause": "this.IconButton_2CBA5E3B_3F7D_3F86_41C2_946F174C64DA",
 "viewerArea": "this.MainViewer",
 "buttonZoomOut": "this.IconButton_2CBACE3B_3F7D_3F86_418B_9E396388AB00",
 "buttonPlayRight": "this.IconButton_2CBA2E3B_3F7D_3F86_41C7_B9FB9A61E632",
 "buttonMoveDown": "this.IconButton_2CBA4E3B_3F7D_3F86_41B4_A1CD9200C228",
 "id": "MainViewerPanoramaPlayer",
 "class": "PanoramaPlayer",
 "buttonPlayLeft": "this.IconButton_2CBAAE3B_3F7D_3F86_41C6_D2AF99FEB7B2",
 "mouseControlMode": "drag_acceleration",
 "buttonMoveRight": "this.IconButton_2CBA3E3B_3F7D_3F86_4180_412DAA5CAE6D",
 "touchControlMode": "drag_rotation",
 "buttonMoveUp": "this.IconButton_2CBA6E3B_3F7D_3F86_41B3_1FDB6B1AA9C9",
 "buttonMoveLeft": "this.IconButton_2CBA8E3B_3F7D_3F86_41AE_7E0001CACA5C",
 "displayPlaybackBar": true,
 "buttonZoomIn": "this.IconButton_2CBA0E3B_3F7D_3F86_41C1_F095E6015E30",
 "buttonRestart": "this.IconButton_2CBABE3B_3F7D_3F86_41C9_05E326586E36",
 "gyroscopeVerticalDraggingEnabled": true
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 0,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "panorama_30136B27_3A60_32D9_41C4_E3B499C62CEF_camera",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B176C187_94B3_18DC_41DD_86A1B3A6D16A",
 "class": "SlideInEffect"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 60.98,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_555D4CC6_4377_828E_41C1_B319480F5D6D",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_4983BDE0_570B_E541_41B3_32D6394D0ACC",
 "class": "SlideInEffect"
},
{
 "items": [
  {
   "camera": "this.panorama_30125814_3A60_7EFF_41C1_BA78175DFD9A_camera",
   "media": "this.panorama_30125814_3A60_7EFF_41C1_BA78175DFD9A",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 0, 1)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "camera": "this.panorama_3039FB63_3A60_F159_41A8_861FD51B8B07_camera",
   "media": "this.panorama_3039FB63_3A60_F159_41A8_861FD51B8B07",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 1, 2)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "camera": "this.panorama_30393EFE_3A60_D32B_41C8_007DD2068B4E_camera",
   "media": "this.panorama_30393EFE_3A60_D32B_41C8_007DD2068B4E",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 2, 3)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "camera": "this.panorama_30193569_3A60_D129_41B1_6F9F5878D1DE_camera",
   "media": "this.panorama_30193569_3A60_D129_41B1_6F9F5878D1DE",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 3, 4)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "camera": "this.panorama_30133E48_3A60_3357_41CC_0EF7B37DF252_camera",
   "media": "this.panorama_30133E48_3A60_3357_41CC_0EF7B37DF252",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 4, 5)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "camera": "this.panorama_313846DD_3A60_5369_41A7_DDA3DD5AAE59_camera",
   "media": "this.panorama_313846DD_3A60_5369_41A7_DDA3DD5AAE59",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 5, 6)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "camera": "this.panorama_3018EDA0_3A60_51D8_41C5_079B6892BF39_camera",
   "media": "this.panorama_3018EDA0_3A60_51D8_41C5_079B6892BF39",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 6, 7)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "camera": "this.panorama_3004D1FB_3A60_5129_419B_DFA67A89D712_camera",
   "media": "this.panorama_3004D1FB_3A60_5129_419B_DFA67A89D712",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 7, 8)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "camera": "this.panorama_30140BB7_3A60_5139_41C7_5FC9526895C3_camera",
   "media": "this.panorama_30140BB7_3A60_5139_41C7_5FC9526895C3",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 8, 9)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "camera": "this.panorama_303725B1_3A60_3139_4194_6F26F51AB054_camera",
   "media": "this.panorama_303725B1_3A60_3139_4194_6F26F51AB054",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 9, 10)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "camera": "this.panorama_30369998_3A61_D1F7_41C4_CF8E47ED4B09_camera",
   "media": "this.panorama_30369998_3A61_D1F7_41C4_CF8E47ED4B09",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 10, 11)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "camera": "this.panorama_30132375_3A61_F139_419A_F9097618189F_camera",
   "media": "this.panorama_30132375_3A61_F139_419A_F9097618189F",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 11, 12)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "camera": "this.panorama_30101FD7_3A60_3179_41C3_113097DF0D20_camera",
   "media": "this.panorama_30101FD7_3A60_3179_41C3_113097DF0D20",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 12, 13)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "camera": "this.panorama_3036FDB9_3A61_F129_41BE_AA107B11A049_camera",
   "media": "this.panorama_3036FDB9_3A61_F129_41BE_AA107B11A049",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 13, 14)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "camera": "this.panorama_3011E7B9_3A61_D129_41C9_32DDEDC460E4_camera",
   "media": "this.panorama_3011E7B9_3A61_D129_41C9_32DDEDC460E4",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 14, 15)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "camera": "this.panorama_3036D19A_3A60_31EB_41C7_382462CAA6D0_camera",
   "media": "this.panorama_3036D19A_3A60_31EB_41C7_382462CAA6D0",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 15, 16)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "camera": "this.panorama_30136B27_3A60_32D9_41C4_E3B499C62CEF_camera",
   "media": "this.panorama_30136B27_3A60_32D9_41C4_E3B499C62CEF",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 16, 17)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "camera": "this.panorama_303941AF_3A60_5129_41CA_81B38E2078FF_camera",
   "media": "this.panorama_303941AF_3A60_5129_41CA_81B38E2078FF",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 17, 18)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "camera": "this.panorama_303924C2_3A60_375B_41C2_466A9C01AFEB_camera",
   "media": "this.panorama_303924C2_3A60_375B_41C2_466A9C01AFEB",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 18, 19)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "camera": "this.panorama_301E4961_3A60_3159_41BF_5D418350142A_camera",
   "media": "this.panorama_301E4961_3A60_3159_41BF_5D418350142A",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 19, 20)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "camera": "this.panorama_303913B8_3A60_5137_41C5_E96D274A26E9_camera",
   "media": "this.panorama_303913B8_3A60_5137_41C5_E96D274A26E9",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 20, 21)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "camera": "this.panorama_3019B165_3A60_5159_41CB_87912C61EBBF_camera",
   "media": "this.panorama_3019B165_3A60_5159_41CB_87912C61EBBF",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 21, 22)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "camera": "this.panorama_303AE719_3A63_D2E9_41CD_1427C7646CF9_camera",
   "media": "this.panorama_303AE719_3A63_D2E9_41CD_1427C7646CF9",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 22, 23)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "camera": "this.panorama_301AA404_3A61_D6DB_41BC_16DC0EC08525_camera",
   "media": "this.panorama_301AA404_3A61_D6DB_41BC_16DC0EC08525",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 23, 24)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "camera": "this.panorama_303B1AF5_3A63_D339_41C2_0BC19F4940EE_camera",
   "media": "this.panorama_303B1AF5_3A63_D339_41C2_0BC19F4940EE",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 24, 25)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "camera": "this.panorama_30E67D7E_3A60_312B_41C8_4684C9090882_camera",
   "media": "this.panorama_30E67D7E_3A60_312B_41C8_4684C9090882",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 25, 26)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "camera": "this.panorama_30156DC3_3A60_7159_41B2_BF1DCD2620F3_camera",
   "media": "this.panorama_30156DC3_3A60_7159_41B2_BF1DCD2620F3",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 26, 27)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "camera": "this.panorama_303B0C8C_3A60_57EF_41C6_2BE1FA3875D0_camera",
   "media": "this.panorama_303B0C8C_3A60_57EF_41C6_2BE1FA3875D0",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 27, 28)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "camera": "this.panorama_301A1AE5_3A60_3359_419A_2BB1EA00ADA6_camera",
   "media": "this.panorama_301A1AE5_3A60_3359_419A_2BB1EA00ADA6",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 28, 29)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "camera": "this.panorama_30155A2A_3A60_D32B_41C7_36DFBC36FE35_camera",
   "media": "this.panorama_30155A2A_3A60_D32B_41C7_36DFBC36FE35",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 29, 30)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "camera": "this.panorama_303B367B_3A60_5329_41CB_C786100FBECB_camera",
   "media": "this.panorama_303B367B_3A60_5329_41CB_C786100FBECB",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 30, 31)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "camera": "this.panorama_301A8930_3A60_3137_41CA_2A8C0FAC632E_camera",
   "media": "this.panorama_301A8930_3A60_3137_41CA_2A8C0FAC632E",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 31, 32)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "camera": "this.panorama_301AE895_3A61_DFF9_41AB_6A71B83D509D_camera",
   "media": "this.panorama_301AE895_3A61_DFF9_41AB_6A71B83D509D",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 32, 33)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "camera": "this.panorama_30141129_3A60_5129_41A5_AA0A00CC4580_camera",
   "media": "this.panorama_30141129_3A60_5129_41A5_AA0A00CC4580",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 33, 34)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "begin": "this.setEndToItemIndex(this.mainPlayList, 34, 35)",
   "media": "this.album_26FBF66D_3C75_FEB3_41B8_C667F4A79E89",
   "player": "this.MainViewerPhotoAlbumPlayer",
   "class": "PhotoAlbumPlayListItem"
  },
  {
   "media": "this.video_20D6E6F6_3C5A_BF91_419E_532CF53B2224",
   "end": "this.trigger('tourEnded')",
   "start": "this.MainViewerVideoPlayer.set('displayPlaybackBar', true); this.changeBackgroundWhilePlay(this.mainPlayList, 35, '#000000'); this.pauseGlobalAudiosWhilePlayItem(this.mainPlayList, 35)",
   "begin": "this.fixTogglePlayPauseButton(this.MainViewerVideoPlayer); this.setEndToItemIndex(this.mainPlayList, 35, 0)",
   "player": "this.MainViewerVideoPlayer",
   "class": "VideoPlayListItem"
  }
 ],
 "id": "mainPlayList",
 "class": "PlayList"
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_6F0C2178_7EF3_C424_41DB_BFCD7CE82F8B",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_713EE907_7EF5_C5EC_41D2_0A93448DEC18",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 103.26,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_5B4E6A71_4377_8185_41B7_99BFE0D2721B",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": -99.56,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_542F79F7_4377_828E_41C5_DF7598201082",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 0,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "panorama_30141129_3A60_5129_41A5_AA0A00CC4580_camera",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_8A231913_9493_09FB_41D0_61CBD047CA49",
 "class": "SlideInEffect"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": -94.14,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_5BB56B1F_4377_87BD_41BA_261023DCEA38",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3004D1FB_3A60_5129_419B_DFA67A89D712_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_3004D1FB_3A60_5129_419B_DFA67A89D712_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_3004D1FB_3A60_5129_419B_DFA67A89D712_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_3004D1FB_3A60_5129_419B_DFA67A89D712_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3004D1FB_3A60_5129_419B_DFA67A89D712_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_3004D1FB_3A60_5129_419B_DFA67A89D712_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_3004D1FB_3A60_5129_419B_DFA67A89D712_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_3004D1FB_3A60_5129_419B_DFA67A89D712_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3004D1FB_3A60_5129_419B_DFA67A89D712_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_3004D1FB_3A60_5129_419B_DFA67A89D712_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_3004D1FB_3A60_5129_419B_DFA67A89D712_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_3004D1FB_3A60_5129_419B_DFA67A89D712_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3004D1FB_3A60_5129_419B_DFA67A89D712_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_3004D1FB_3A60_5129_419B_DFA67A89D712_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_3004D1FB_3A60_5129_419B_DFA67A89D712_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_3004D1FB_3A60_5129_419B_DFA67A89D712_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3004D1FB_3A60_5129_419B_DFA67A89D712_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_3004D1FB_3A60_5129_419B_DFA67A89D712_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_3004D1FB_3A60_5129_419B_DFA67A89D712_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_3004D1FB_3A60_5129_419B_DFA67A89D712_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3004D1FB_3A60_5129_419B_DFA67A89D712_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_3004D1FB_3A60_5129_419B_DFA67A89D712_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_3004D1FB_3A60_5129_419B_DFA67A89D712_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_3004D1FB_3A60_5129_419B_DFA67A89D712_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_3004D1FB_3A60_5129_419B_DFA67A89D712_t.jpg"
  }
 ],
 "label": "gedung-asoka",
 "hfov": 360,
 "overlays": [
  "this.overlay_2B7FD646_3D67_7679_41AF_396D5CD8ADF3",
  "this.overlay_2B2A8225_3D59_0E3B_41C6_2D4D471E59D8",
  "this.overlay_2B99A447_3D59_0A07_41A6_06095A7B9E00",
  "this.popup_2EDB9EE4_3EF6_7419_41C4_6D6253026BCB"
 ],
 "id": "panorama_3004D1FB_3A60_5129_419B_DFA67A89D712",
 "pitch": 0,
 "adjacentPanoramas": [
  {
   "backwardYaw": -53.47,
   "yaw": -88.95,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_313846DD_3A60_5369_41A7_DDA3DD5AAE59"
  },
  {
   "backwardYaw": 154.91,
   "yaw": 90.46,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_30132375_3A61_F139_419A_F9097618189F"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "partial": false,
 "class": "Panorama",
 "thumbnailUrl": "media/panorama_3004D1FB_3A60_5129_419B_DFA67A89D712_t.jpg"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 85.28,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_5A2C7B8F_4377_869E_41AC_96352F9B27DA",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 35.31,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_5B1ADAA8_4377_8683_41BF_65D21F200E91",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 0,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "panorama_301AE895_3A61_DFF9_41AB_6A71B83D509D_camera",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B539B4C7_9491_185C_419E_962527A957FB",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_8AEC3735_9491_383F_41E0_CF7CBACF3F83",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30369998_3A61_D1F7_41C4_CF8E47ED4B09_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30369998_3A61_D1F7_41C4_CF8E47ED4B09_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30369998_3A61_D1F7_41C4_CF8E47ED4B09_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30369998_3A61_D1F7_41C4_CF8E47ED4B09_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30369998_3A61_D1F7_41C4_CF8E47ED4B09_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30369998_3A61_D1F7_41C4_CF8E47ED4B09_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30369998_3A61_D1F7_41C4_CF8E47ED4B09_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30369998_3A61_D1F7_41C4_CF8E47ED4B09_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30369998_3A61_D1F7_41C4_CF8E47ED4B09_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30369998_3A61_D1F7_41C4_CF8E47ED4B09_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30369998_3A61_D1F7_41C4_CF8E47ED4B09_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30369998_3A61_D1F7_41C4_CF8E47ED4B09_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30369998_3A61_D1F7_41C4_CF8E47ED4B09_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30369998_3A61_D1F7_41C4_CF8E47ED4B09_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30369998_3A61_D1F7_41C4_CF8E47ED4B09_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30369998_3A61_D1F7_41C4_CF8E47ED4B09_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30369998_3A61_D1F7_41C4_CF8E47ED4B09_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30369998_3A61_D1F7_41C4_CF8E47ED4B09_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30369998_3A61_D1F7_41C4_CF8E47ED4B09_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30369998_3A61_D1F7_41C4_CF8E47ED4B09_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30369998_3A61_D1F7_41C4_CF8E47ED4B09_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30369998_3A61_D1F7_41C4_CF8E47ED4B09_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30369998_3A61_D1F7_41C4_CF8E47ED4B09_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30369998_3A61_D1F7_41C4_CF8E47ED4B09_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_30369998_3A61_D1F7_41C4_CF8E47ED4B09_t.jpg"
  }
 ],
 "label": "pertigaan-smartclass",
 "hfov": 360,
 "overlays": [
  "this.overlay_25AC5030_3D5B_0A19_41C8_F262BEAA762E",
  "this.overlay_24B146F0_3D58_F619_41CB_D72DF1353EBC",
  "this.overlay_27574F97_3D59_1607_41B2_DD75CEE755EE",
  "this.overlay_0A2F8221_3DD9_0E3B_41BC_211D21D46964",
  "this.popup_2CEF6686_3EF7_9419_41A4_5E2131EF926D"
 ],
 "id": "panorama_30369998_3A61_D1F7_41C4_CF8E47ED4B09",
 "pitch": 0,
 "adjacentPanoramas": [
  {
   "backwardYaw": -94.72,
   "yaw": -76.74,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_30141129_3A60_5129_41A5_AA0A00CC4580"
  },
  {
   "backwardYaw": -134.73,
   "yaw": 32.05,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_303B0C8C_3A60_57EF_41C6_2BE1FA3875D0"
  },
  {
   "backwardYaw": -90.6,
   "yaw": 134.39,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_3036D19A_3A60_31EB_41C7_382462CAA6D0"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "partial": false,
 "class": "Panorama",
 "thumbnailUrl": "media/panorama_30369998_3A61_D1F7_41C4_CF8E47ED4B09_t.jpg"
},
{
 "audio": {
  "mp3Url": "media/audio_2DA25EEC_3F1E_8D59_41A0_7E7B7570DEA1.mp3",
  "oggUrl": "media/audio_2DA25EEC_3F1E_8D59_41A0_7E7B7570DEA1.ogg",
  "class": "AudioResource"
 },
 "data": {
  "label": "Alpukat.m4a (1)"
 },
 "id": "audio_2DA25EEC_3F1E_8D59_41A0_7E7B7570DEA1",
 "class": "MediaAudio",
 "autoplay": true
},
{
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30140BB7_3A60_5139_41C7_5FC9526895C3_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30140BB7_3A60_5139_41C7_5FC9526895C3_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30140BB7_3A60_5139_41C7_5FC9526895C3_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30140BB7_3A60_5139_41C7_5FC9526895C3_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30140BB7_3A60_5139_41C7_5FC9526895C3_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30140BB7_3A60_5139_41C7_5FC9526895C3_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30140BB7_3A60_5139_41C7_5FC9526895C3_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30140BB7_3A60_5139_41C7_5FC9526895C3_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30140BB7_3A60_5139_41C7_5FC9526895C3_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30140BB7_3A60_5139_41C7_5FC9526895C3_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30140BB7_3A60_5139_41C7_5FC9526895C3_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30140BB7_3A60_5139_41C7_5FC9526895C3_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30140BB7_3A60_5139_41C7_5FC9526895C3_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30140BB7_3A60_5139_41C7_5FC9526895C3_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30140BB7_3A60_5139_41C7_5FC9526895C3_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30140BB7_3A60_5139_41C7_5FC9526895C3_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30140BB7_3A60_5139_41C7_5FC9526895C3_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30140BB7_3A60_5139_41C7_5FC9526895C3_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30140BB7_3A60_5139_41C7_5FC9526895C3_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30140BB7_3A60_5139_41C7_5FC9526895C3_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30140BB7_3A60_5139_41C7_5FC9526895C3_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30140BB7_3A60_5139_41C7_5FC9526895C3_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30140BB7_3A60_5139_41C7_5FC9526895C3_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30140BB7_3A60_5139_41C7_5FC9526895C3_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_30140BB7_3A60_5139_41C7_5FC9526895C3_t.jpg"
  }
 ],
 "label": "pertigaan-ekonomi",
 "hfov": 360,
 "overlays": [
  "this.overlay_2B040DB7_3D59_1A07_419D_A7D48FEC6CDA",
  "this.overlay_2A032F17_3D5B_1607_419F_DA777FD726A2",
  "this.overlay_2A788F10_3D59_1619_41A0_438854EDFEBC",
  "this.popup_2CA9E9BF_3EF6_BC67_41C6_882619698F66"
 ],
 "id": "panorama_30140BB7_3A60_5139_41C7_5FC9526895C3",
 "pitch": 0,
 "adjacentPanoramas": [
  {
   "backwardYaw": -20.42,
   "yaw": 85.8,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_313846DD_3A60_5369_41A7_DDA3DD5AAE59"
  },
  {
   "backwardYaw": -104.84,
   "yaw": -90.15,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_303725B1_3A60_3139_4194_6F26F51AB054"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "partial": false,
 "class": "Panorama",
 "thumbnailUrl": "media/panorama_30140BB7_3A60_5139_41C7_5FC9526895C3_t.jpg"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 0,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "panorama_301AA404_3A61_D6DB_41BC_16DC0EC08525_camera",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": -44.7,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": -3.42
 },
 "id": "panorama_30193569_3A60_D129_41B1_6F9F5878D1DE_camera",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_6F6D4344_7EFD_C463_41DC_2E289C95FE19",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303AE719_3A63_D2E9_41CD_1427C7646CF9_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_303AE719_3A63_D2E9_41CD_1427C7646CF9_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_303AE719_3A63_D2E9_41CD_1427C7646CF9_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_303AE719_3A63_D2E9_41CD_1427C7646CF9_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303AE719_3A63_D2E9_41CD_1427C7646CF9_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_303AE719_3A63_D2E9_41CD_1427C7646CF9_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_303AE719_3A63_D2E9_41CD_1427C7646CF9_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_303AE719_3A63_D2E9_41CD_1427C7646CF9_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303AE719_3A63_D2E9_41CD_1427C7646CF9_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_303AE719_3A63_D2E9_41CD_1427C7646CF9_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_303AE719_3A63_D2E9_41CD_1427C7646CF9_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_303AE719_3A63_D2E9_41CD_1427C7646CF9_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303AE719_3A63_D2E9_41CD_1427C7646CF9_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_303AE719_3A63_D2E9_41CD_1427C7646CF9_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_303AE719_3A63_D2E9_41CD_1427C7646CF9_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_303AE719_3A63_D2E9_41CD_1427C7646CF9_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303AE719_3A63_D2E9_41CD_1427C7646CF9_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_303AE719_3A63_D2E9_41CD_1427C7646CF9_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_303AE719_3A63_D2E9_41CD_1427C7646CF9_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_303AE719_3A63_D2E9_41CD_1427C7646CF9_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303AE719_3A63_D2E9_41CD_1427C7646CF9_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_303AE719_3A63_D2E9_41CD_1427C7646CF9_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_303AE719_3A63_D2E9_41CD_1427C7646CF9_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_303AE719_3A63_D2E9_41CD_1427C7646CF9_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_303AE719_3A63_D2E9_41CD_1427C7646CF9_t.jpg"
  }
 ],
 "label": "tenis",
 "hfov": 360,
 "overlays": [
  "this.overlay_150263B4_3DA7_0E19_41C4_E84234CCA465",
  "this.overlay_1435B368_3DA7_0E09_41B3_8E651924CEC2",
  "this.overlay_14F8347B_3DD9_0A08_41BB_C712F6ADE1A9",
  "this.popup_2D4D0A7A_3F05_9539_41CF_1B894BD23C18"
 ],
 "id": "panorama_303AE719_3A63_D2E9_41CD_1427C7646CF9",
 "pitch": 0,
 "adjacentPanoramas": [
  {
   "backwardYaw": -95.06,
   "yaw": 103.85,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_30E67D7E_3A60_312B_41C8_4684C9090882"
  },
  {
   "backwardYaw": 57.69,
   "yaw": -77.42,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_30155A2A_3A60_D32B_41C7_36DFBC36FE35"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "partial": false,
 "class": "Panorama",
 "thumbnailUrl": "media/panorama_303AE719_3A63_D2E9_41CD_1427C7646CF9_t.jpg"
},
{
 "audio": {
  "mp3Url": "media/audio_52623F64_435C_BF83_41A7_1F212586D625.mp3",
  "oggUrl": "media/audio_52623F64_435C_BF83_41A7_1F212586D625.ogg",
  "class": "AudioResource"
 },
 "data": {
  "label": "Pohon cemara.m4a"
 },
 "id": "audio_52623F64_435C_BF83_41A7_1F212586D625",
 "class": "MediaAudio",
 "autoplay": true
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B5F6E88B_9493_08D4_4198_D7D5C1DEAE32",
 "class": "SlideInEffect"
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_6FE9B3C0_7EFF_C464_41AD_0C85819CAC1D",
 "class": "SlideInEffect"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 0,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "panorama_303B367B_3A60_5329_41CB_C786100FBECB_camera",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_6C9A8F04_7EFC_7DEC_4197_07A12DF6DE72",
 "class": "SlideInEffect"
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_8A78E7D3_9491_187B_41CE_68D80759D3B4",
 "class": "SlideInEffect"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 177.94,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 6.73
 },
 "id": "panorama_30125814_3A60_7EFF_41C1_BA78175DFD9A_camera",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_8AE5EAF6_9491_083D_41DB_CA2F71BBCDC1",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 22.52,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": -7.15
 },
 "id": "panorama_30133E48_3A60_3357_41CC_0EF7B37DF252_camera",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 0,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "panorama_303725B1_3A60_3139_4194_6F26F51AB054_camera",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B59FFEE6_9491_085D_41D5_8F74C477CA80",
 "class": "SlideInEffect"
},
{
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30193569_3A60_D129_41B1_6F9F5878D1DE_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30193569_3A60_D129_41B1_6F9F5878D1DE_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30193569_3A60_D129_41B1_6F9F5878D1DE_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30193569_3A60_D129_41B1_6F9F5878D1DE_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30193569_3A60_D129_41B1_6F9F5878D1DE_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30193569_3A60_D129_41B1_6F9F5878D1DE_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30193569_3A60_D129_41B1_6F9F5878D1DE_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30193569_3A60_D129_41B1_6F9F5878D1DE_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30193569_3A60_D129_41B1_6F9F5878D1DE_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30193569_3A60_D129_41B1_6F9F5878D1DE_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30193569_3A60_D129_41B1_6F9F5878D1DE_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30193569_3A60_D129_41B1_6F9F5878D1DE_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30193569_3A60_D129_41B1_6F9F5878D1DE_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30193569_3A60_D129_41B1_6F9F5878D1DE_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30193569_3A60_D129_41B1_6F9F5878D1DE_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30193569_3A60_D129_41B1_6F9F5878D1DE_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30193569_3A60_D129_41B1_6F9F5878D1DE_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30193569_3A60_D129_41B1_6F9F5878D1DE_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30193569_3A60_D129_41B1_6F9F5878D1DE_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30193569_3A60_D129_41B1_6F9F5878D1DE_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30193569_3A60_D129_41B1_6F9F5878D1DE_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30193569_3A60_D129_41B1_6F9F5878D1DE_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30193569_3A60_D129_41B1_6F9F5878D1DE_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30193569_3A60_D129_41B1_6F9F5878D1DE_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_30193569_3A60_D129_41B1_6F9F5878D1DE_t.jpg"
  }
 ],
 "label": "gedung-pendaftaran-kiri",
 "hfov": 360,
 "overlays": [
  "this.overlay_32CF9740_3D59_1679_41C0_9B4E9E1AEEF4",
  "this.overlay_2D7187D4_3D5F_1618_41C8_C3FFE70CC299",
  "this.overlay_2D35FCDA_3D5F_3A08_41C6_E07B767F1A24",
  "this.popup_04A8CAA3_3D59_3E38_41AB_AD3D47645E97"
 ],
 "id": "panorama_30193569_3A60_D129_41B1_6F9F5878D1DE",
 "pitch": 0,
 "adjacentPanoramas": [
  {
   "backwardYaw": -94.44,
   "yaw": -112.15,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_30133E48_3A60_3357_41CC_0EF7B37DF252"
  },
  {
   "backwardYaw": -82.23,
   "yaw": 119.63,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_3039FB63_3A60_F159_41A8_861FD51B8B07"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "partial": false,
 "class": "Panorama",
 "thumbnailUrl": "media/panorama_30193569_3A60_D129_41B1_6F9F5878D1DE_t.jpg"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 0,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "panorama_303AE719_3A63_D2E9_41CD_1427C7646CF9_camera",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "rotationY": 0,
 "rotationX": 0,
 "hfov": 10.19,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "popupMaxWidth": "95%",
 "yaw": -23.03,
 "popupDistance": 100,
 "hideEasing": "cubic_out",
 "id": "popup_2EA78204_3F07_94CA_41CC_89AE1B29CDEF",
 "class": "PopupPanoramaOverlay",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/popup_2EA78204_3F07_94CA_41CC_89AE1B29CDEF_0_0.png",
    "width": 1024,
    "class": "ImageResourceLevel",
    "height": 768
   },
   {
    "url": "media/popup_2EA78204_3F07_94CA_41CC_89AE1B29CDEF_0_1.png",
    "width": 512,
    "class": "ImageResourceLevel",
    "height": 384
   }
  ]
 },
 "pitch": -8.22,
 "hideDuration": 500,
 "showDuration": 500,
 "popupMaxHeight": "95%"
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B625A32F_9491_382B_41B3_2E55B1C3018E",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_49B5BB1B_570B_6EC6_41BA_9E76A2F95A16",
 "class": "SlideInEffect"
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B482C092_9491_18F5_41DA_C54078523BC0",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303B367B_3A60_5329_41CB_C786100FBECB_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_303B367B_3A60_5329_41CB_C786100FBECB_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_303B367B_3A60_5329_41CB_C786100FBECB_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_303B367B_3A60_5329_41CB_C786100FBECB_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303B367B_3A60_5329_41CB_C786100FBECB_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_303B367B_3A60_5329_41CB_C786100FBECB_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_303B367B_3A60_5329_41CB_C786100FBECB_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_303B367B_3A60_5329_41CB_C786100FBECB_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303B367B_3A60_5329_41CB_C786100FBECB_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_303B367B_3A60_5329_41CB_C786100FBECB_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_303B367B_3A60_5329_41CB_C786100FBECB_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_303B367B_3A60_5329_41CB_C786100FBECB_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303B367B_3A60_5329_41CB_C786100FBECB_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_303B367B_3A60_5329_41CB_C786100FBECB_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_303B367B_3A60_5329_41CB_C786100FBECB_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_303B367B_3A60_5329_41CB_C786100FBECB_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303B367B_3A60_5329_41CB_C786100FBECB_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_303B367B_3A60_5329_41CB_C786100FBECB_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_303B367B_3A60_5329_41CB_C786100FBECB_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_303B367B_3A60_5329_41CB_C786100FBECB_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303B367B_3A60_5329_41CB_C786100FBECB_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_303B367B_3A60_5329_41CB_C786100FBECB_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_303B367B_3A60_5329_41CB_C786100FBECB_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_303B367B_3A60_5329_41CB_C786100FBECB_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_303B367B_3A60_5329_41CB_C786100FBECB_t.jpg"
  }
 ],
 "label": "IMG_20260512_173436_168",
 "hfov": 360,
 "overlays": [
  "this.overlay_0AE1A78B_3DE9_160F_41C9_76DDC8DA4F89",
  "this.overlay_095471E9_3DE7_0A0B_41C4_335864DA578E",
  "this.overlay_0EA2213B_3DE7_0A0F_41C6_4EFE02B3D128",
  "this.popup_2E41265F_3F20_32F2_41C1_9B7736D1F688"
 ],
 "id": "panorama_303B367B_3A60_5329_41CB_C786100FBECB",
 "pitch": 0,
 "adjacentPanoramas": [
  {
   "backwardYaw": -96.57,
   "yaw": -119.02,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_3019B165_3A60_5159_41CB_87912C61EBBF"
  },
  {
   "backwardYaw": -35.14,
   "yaw": 88.34,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_303913B8_3A60_5137_41C5_E96D274A26E9"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "partial": false,
 "class": "Panorama",
 "thumbnailUrl": "media/panorama_303B367B_3A60_5329_41CB_C786100FBECB_t.jpg"
},
{
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30125814_3A60_7EFF_41C1_BA78175DFD9A_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30125814_3A60_7EFF_41C1_BA78175DFD9A_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30125814_3A60_7EFF_41C1_BA78175DFD9A_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30125814_3A60_7EFF_41C1_BA78175DFD9A_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30125814_3A60_7EFF_41C1_BA78175DFD9A_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30125814_3A60_7EFF_41C1_BA78175DFD9A_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30125814_3A60_7EFF_41C1_BA78175DFD9A_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30125814_3A60_7EFF_41C1_BA78175DFD9A_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30125814_3A60_7EFF_41C1_BA78175DFD9A_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30125814_3A60_7EFF_41C1_BA78175DFD9A_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30125814_3A60_7EFF_41C1_BA78175DFD9A_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30125814_3A60_7EFF_41C1_BA78175DFD9A_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30125814_3A60_7EFF_41C1_BA78175DFD9A_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30125814_3A60_7EFF_41C1_BA78175DFD9A_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30125814_3A60_7EFF_41C1_BA78175DFD9A_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30125814_3A60_7EFF_41C1_BA78175DFD9A_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30125814_3A60_7EFF_41C1_BA78175DFD9A_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30125814_3A60_7EFF_41C1_BA78175DFD9A_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30125814_3A60_7EFF_41C1_BA78175DFD9A_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30125814_3A60_7EFF_41C1_BA78175DFD9A_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30125814_3A60_7EFF_41C1_BA78175DFD9A_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30125814_3A60_7EFF_41C1_BA78175DFD9A_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30125814_3A60_7EFF_41C1_BA78175DFD9A_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30125814_3A60_7EFF_41C1_BA78175DFD9A_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_30125814_3A60_7EFF_41C1_BA78175DFD9A_t.jpg"
  }
 ],
 "label": "depan-kampus",
 "hfov": 360,
 "overlays": [
  "this.overlay_3500D622_3A60_52DB_41A1_79D246469F07"
 ],
 "id": "panorama_30125814_3A60_7EFF_41C1_BA78175DFD9A",
 "pitch": 0,
 "adjacentPanoramas": [
  {
   "backwardYaw": -0.62,
   "yaw": -179.45,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_3039FB63_3A60_F159_41A8_861FD51B8B07"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "partial": false,
 "class": "Panorama",
 "thumbnailUrl": "media/panorama_30125814_3A60_7EFF_41C1_BA78175DFD9A_t.jpg"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 62.7,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_590FCC2C_4377_8182_41C5_0E3666DECBCD",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B64D30CB_9491_386B_41DA_342B819E43AC",
 "class": "SlideInEffect"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 0,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "panorama_303941AF_3A60_5129_41CA_81B38E2078FF_camera",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B3CF3F9D_94B1_08EC_41D9_E24CD7733252",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B70347B8_9491_1834_41C3_6D356CC569AB",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 0,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "panorama_3019B165_3A60_5159_41CB_87912C61EBBF_camera",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_8B4DCEF3_9493_083B_4189_D2BBEAABCE39",
 "class": "SlideInEffect"
},
{
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30156DC3_3A60_7159_41B2_BF1DCD2620F3_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30156DC3_3A60_7159_41B2_BF1DCD2620F3_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30156DC3_3A60_7159_41B2_BF1DCD2620F3_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30156DC3_3A60_7159_41B2_BF1DCD2620F3_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30156DC3_3A60_7159_41B2_BF1DCD2620F3_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30156DC3_3A60_7159_41B2_BF1DCD2620F3_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30156DC3_3A60_7159_41B2_BF1DCD2620F3_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30156DC3_3A60_7159_41B2_BF1DCD2620F3_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30156DC3_3A60_7159_41B2_BF1DCD2620F3_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30156DC3_3A60_7159_41B2_BF1DCD2620F3_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30156DC3_3A60_7159_41B2_BF1DCD2620F3_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30156DC3_3A60_7159_41B2_BF1DCD2620F3_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30156DC3_3A60_7159_41B2_BF1DCD2620F3_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30156DC3_3A60_7159_41B2_BF1DCD2620F3_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30156DC3_3A60_7159_41B2_BF1DCD2620F3_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30156DC3_3A60_7159_41B2_BF1DCD2620F3_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30156DC3_3A60_7159_41B2_BF1DCD2620F3_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30156DC3_3A60_7159_41B2_BF1DCD2620F3_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30156DC3_3A60_7159_41B2_BF1DCD2620F3_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30156DC3_3A60_7159_41B2_BF1DCD2620F3_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30156DC3_3A60_7159_41B2_BF1DCD2620F3_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30156DC3_3A60_7159_41B2_BF1DCD2620F3_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30156DC3_3A60_7159_41B2_BF1DCD2620F3_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30156DC3_3A60_7159_41B2_BF1DCD2620F3_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_30156DC3_3A60_7159_41B2_BF1DCD2620F3_t.jpg"
  }
 ],
 "label": "IMG_20260512_173402_902",
 "hfov": 360,
 "overlays": [
  "this.overlay_13B47A08_3DE9_1E08_41B9_854194DA251F",
  "this.overlay_0CE4DE7D_3DE9_160B_41C4_519DD9CF3766",
  "this.overlay_0C4FF45C_3DEB_0A09_41C5_E3100D14429A",
  "this.overlay_12FD496D_3DEB_3A0B_41B2_721FEF8DEFC5",
  "this.popup_2EAAE37E_3F20_32B5_41CC_C62A1D25CF9F"
 ],
 "id": "panorama_30156DC3_3A60_7159_41B2_BF1DCD2620F3",
 "pitch": 0,
 "adjacentPanoramas": [
  {
   "backwardYaw": -144.69,
   "yaw": 67.88,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_303913B8_3A60_5137_41C5_E96D274A26E9"
  },
  {
   "backwardYaw": 98.22,
   "yaw": -48.15,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_3036D19A_3A60_31EB_41C7_382462CAA6D0"
  },
  {
   "backwardYaw": 97.26,
   "yaw": -117.3,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_301A1AE5_3A60_3359_419A_2BB1EA00ADA6"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "partial": false,
 "class": "Panorama",
 "thumbnailUrl": "media/panorama_30156DC3_3A60_7159_41B2_BF1DCD2620F3_t.jpg"
},
{
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3011E7B9_3A61_D129_41C9_32DDEDC460E4_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_3011E7B9_3A61_D129_41C9_32DDEDC460E4_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_3011E7B9_3A61_D129_41C9_32DDEDC460E4_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_3011E7B9_3A61_D129_41C9_32DDEDC460E4_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3011E7B9_3A61_D129_41C9_32DDEDC460E4_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_3011E7B9_3A61_D129_41C9_32DDEDC460E4_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_3011E7B9_3A61_D129_41C9_32DDEDC460E4_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_3011E7B9_3A61_D129_41C9_32DDEDC460E4_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3011E7B9_3A61_D129_41C9_32DDEDC460E4_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_3011E7B9_3A61_D129_41C9_32DDEDC460E4_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_3011E7B9_3A61_D129_41C9_32DDEDC460E4_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_3011E7B9_3A61_D129_41C9_32DDEDC460E4_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3011E7B9_3A61_D129_41C9_32DDEDC460E4_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_3011E7B9_3A61_D129_41C9_32DDEDC460E4_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_3011E7B9_3A61_D129_41C9_32DDEDC460E4_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_3011E7B9_3A61_D129_41C9_32DDEDC460E4_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3011E7B9_3A61_D129_41C9_32DDEDC460E4_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_3011E7B9_3A61_D129_41C9_32DDEDC460E4_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_3011E7B9_3A61_D129_41C9_32DDEDC460E4_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_3011E7B9_3A61_D129_41C9_32DDEDC460E4_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3011E7B9_3A61_D129_41C9_32DDEDC460E4_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_3011E7B9_3A61_D129_41C9_32DDEDC460E4_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_3011E7B9_3A61_D129_41C9_32DDEDC460E4_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_3011E7B9_3A61_D129_41C9_32DDEDC460E4_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_3011E7B9_3A61_D129_41C9_32DDEDC460E4_t.jpg"
  }
 ],
 "label": "kanan-fkes",
 "hfov": 360,
 "overlays": [
  "this.overlay_260F70DC_3DAF_0A09_41C3_0A970EE69407",
  "this.overlay_207938B7_3DA9_1A07_41B9_B204E3C904D1",
  "this.popup_506AA714_434C_8F83_41C7_DFFCE44E562D"
 ],
 "id": "panorama_3011E7B9_3A61_D129_41C9_32DDEDC460E4",
 "pitch": 0,
 "adjacentPanoramas": [
  {
   "backwardYaw": 27.28,
   "yaw": -176.71,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_3036FDB9_3A61_F129_41BE_AA107B11A049"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "partial": false,
 "class": "Panorama",
 "thumbnailUrl": "media/panorama_3011E7B9_3A61_D129_41C9_32DDEDC460E4_t.jpg"
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B22B4AA8_94B3_08D5_41E0_E23ACF2CDC21",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B66FC25B_9491_186B_41DD_042FBA348796",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 137.57,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": -14
 },
 "id": "panorama_30393EFE_3A60_D32B_41C8_007DD2068B4E_camera",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B58F2C4F_9491_086B_41C6_A8369D9E7FB0",
 "class": "SlideInEffect"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 0,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "panorama_303924C2_3A60_375B_41C2_466A9C01AFEB_camera",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B0859FF2_9493_0835_41DA_F4FB89B321BF",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "rotationY": 0,
 "rotationX": 0,
 "hfov": 10.18,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "popupMaxWidth": "95%",
 "yaw": -8,
 "popupDistance": 100,
 "hideEasing": "cubic_out",
 "id": "popup_04A8CAA3_3D59_3E38_41AB_AD3D47645E97",
 "class": "PopupPanoramaOverlay",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/popup_04A8CAA3_3D59_3E38_41AB_AD3D47645E97_0_0.png",
    "width": 1024,
    "class": "ImageResourceLevel",
    "height": 768
   },
   {
    "url": "media/popup_04A8CAA3_3D59_3E38_41AB_AD3D47645E97_0_1.png",
    "width": 512,
    "class": "ImageResourceLevel",
    "height": 384
   }
  ]
 },
 "pitch": 8.73,
 "hideDuration": 500,
 "showDuration": 500,
 "popupMaxHeight": "95%"
},
{
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_301E4961_3A60_3159_41BF_5D418350142A_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_301E4961_3A60_3159_41BF_5D418350142A_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_301E4961_3A60_3159_41BF_5D418350142A_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_301E4961_3A60_3159_41BF_5D418350142A_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_301E4961_3A60_3159_41BF_5D418350142A_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_301E4961_3A60_3159_41BF_5D418350142A_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_301E4961_3A60_3159_41BF_5D418350142A_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_301E4961_3A60_3159_41BF_5D418350142A_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_301E4961_3A60_3159_41BF_5D418350142A_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_301E4961_3A60_3159_41BF_5D418350142A_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_301E4961_3A60_3159_41BF_5D418350142A_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_301E4961_3A60_3159_41BF_5D418350142A_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_301E4961_3A60_3159_41BF_5D418350142A_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_301E4961_3A60_3159_41BF_5D418350142A_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_301E4961_3A60_3159_41BF_5D418350142A_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_301E4961_3A60_3159_41BF_5D418350142A_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_301E4961_3A60_3159_41BF_5D418350142A_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_301E4961_3A60_3159_41BF_5D418350142A_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_301E4961_3A60_3159_41BF_5D418350142A_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_301E4961_3A60_3159_41BF_5D418350142A_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_301E4961_3A60_3159_41BF_5D418350142A_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_301E4961_3A60_3159_41BF_5D418350142A_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_301E4961_3A60_3159_41BF_5D418350142A_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_301E4961_3A60_3159_41BF_5D418350142A_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_301E4961_3A60_3159_41BF_5D418350142A_t.jpg"
  }
 ],
 "label": "belakang-fkes",
 "hfov": 360,
 "overlays": [
  "this.overlay_1AF17358_3DA9_0E08_41A5_4A706A4AAD26",
  "this.overlay_18023BC9_3DA9_1E0B_419B_CD44D8F94F86",
  "this.overlay_18A989A2_3DA9_7A39_41B7_0136BD62705F",
  "this.overlay_1B0EF5DE_3DAF_0A08_41C8_89179E993E6C",
  "this.popup_2D0E0FF7_3F05_8B36_41C0_62E27ED7DE46",
  "this.popup_2E93229A_3F1A_95F9_4150_9740BF3881BD",
  "this.popup_2E4B9DCE_3F1A_8F59_41B0_7BF47B9955F8"
 ],
 "id": "panorama_301E4961_3A60_3159_41BF_5D418350142A",
 "pitch": 0,
 "adjacentPanoramas": [
  {
   "backwardYaw": -63.45,
   "yaw": -113.32,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_303924C2_3A60_375B_41C2_466A9C01AFEB"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "partial": false,
 "class": "Panorama",
 "thumbnailUrl": "media/panorama_301E4961_3A60_3159_41BF_5D418350142A_t.jpg"
},
{
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30155A2A_3A60_D32B_41C7_36DFBC36FE35_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30155A2A_3A60_D32B_41C7_36DFBC36FE35_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30155A2A_3A60_D32B_41C7_36DFBC36FE35_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30155A2A_3A60_D32B_41C7_36DFBC36FE35_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30155A2A_3A60_D32B_41C7_36DFBC36FE35_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30155A2A_3A60_D32B_41C7_36DFBC36FE35_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30155A2A_3A60_D32B_41C7_36DFBC36FE35_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30155A2A_3A60_D32B_41C7_36DFBC36FE35_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30155A2A_3A60_D32B_41C7_36DFBC36FE35_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30155A2A_3A60_D32B_41C7_36DFBC36FE35_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30155A2A_3A60_D32B_41C7_36DFBC36FE35_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30155A2A_3A60_D32B_41C7_36DFBC36FE35_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30155A2A_3A60_D32B_41C7_36DFBC36FE35_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30155A2A_3A60_D32B_41C7_36DFBC36FE35_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30155A2A_3A60_D32B_41C7_36DFBC36FE35_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30155A2A_3A60_D32B_41C7_36DFBC36FE35_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30155A2A_3A60_D32B_41C7_36DFBC36FE35_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30155A2A_3A60_D32B_41C7_36DFBC36FE35_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30155A2A_3A60_D32B_41C7_36DFBC36FE35_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30155A2A_3A60_D32B_41C7_36DFBC36FE35_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30155A2A_3A60_D32B_41C7_36DFBC36FE35_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30155A2A_3A60_D32B_41C7_36DFBC36FE35_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30155A2A_3A60_D32B_41C7_36DFBC36FE35_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30155A2A_3A60_D32B_41C7_36DFBC36FE35_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_30155A2A_3A60_D32B_41C7_36DFBC36FE35_t.jpg"
  }
 ],
 "label": "IMG_20260512_173302_586",
 "hfov": 360,
 "overlays": [
  "this.overlay_0E81345A_3DEB_0A09_41CA_B44E5CC814A0",
  "this.overlay_0F8A6271_3DEB_0E1B_41C6_4FCFCF226A4B",
  "this.overlay_0F55A2A0_3DEB_0E38_41CE_08F8B07210AA",
  "this.popup_2CE4D0A1_3F20_0E4E_41CA_0207E4139365"
 ],
 "id": "panorama_30155A2A_3A60_D32B_41C7_36DFBC36FE35",
 "pitch": 0,
 "adjacentPanoramas": [
  {
   "backwardYaw": 141.53,
   "yaw": -107.42,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_313846DD_3A60_5369_41A7_DDA3DD5AAE59"
  },
  {
   "backwardYaw": -77.42,
   "yaw": 57.69,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_303AE719_3A63_D2E9_41CD_1427C7646CF9"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "partial": false,
 "class": "Panorama",
 "thumbnailUrl": "media/panorama_30155A2A_3A60_D32B_41C7_36DFBC36FE35_t.jpg"
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B02F7E6B_9491_082B_41CC_A3B8AE1814DE",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B626EB76_9493_083A_41E0_3863BFDE65E0",
 "class": "SlideInEffect"
},
{
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_301AA404_3A61_D6DB_41BC_16DC0EC08525_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_301AA404_3A61_D6DB_41BC_16DC0EC08525_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_301AA404_3A61_D6DB_41BC_16DC0EC08525_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_301AA404_3A61_D6DB_41BC_16DC0EC08525_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_301AA404_3A61_D6DB_41BC_16DC0EC08525_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_301AA404_3A61_D6DB_41BC_16DC0EC08525_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_301AA404_3A61_D6DB_41BC_16DC0EC08525_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_301AA404_3A61_D6DB_41BC_16DC0EC08525_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_301AA404_3A61_D6DB_41BC_16DC0EC08525_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_301AA404_3A61_D6DB_41BC_16DC0EC08525_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_301AA404_3A61_D6DB_41BC_16DC0EC08525_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_301AA404_3A61_D6DB_41BC_16DC0EC08525_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_301AA404_3A61_D6DB_41BC_16DC0EC08525_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_301AA404_3A61_D6DB_41BC_16DC0EC08525_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_301AA404_3A61_D6DB_41BC_16DC0EC08525_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_301AA404_3A61_D6DB_41BC_16DC0EC08525_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_301AA404_3A61_D6DB_41BC_16DC0EC08525_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_301AA404_3A61_D6DB_41BC_16DC0EC08525_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_301AA404_3A61_D6DB_41BC_16DC0EC08525_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_301AA404_3A61_D6DB_41BC_16DC0EC08525_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_301AA404_3A61_D6DB_41BC_16DC0EC08525_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_301AA404_3A61_D6DB_41BC_16DC0EC08525_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_301AA404_3A61_D6DB_41BC_16DC0EC08525_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_301AA404_3A61_D6DB_41BC_16DC0EC08525_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_301AA404_3A61_D6DB_41BC_16DC0EC08525_t.jpg"
  }
 ],
 "label": "IMG_20260512_173112_230",
 "hfov": 360,
 "overlays": [
  "this.overlay_14019A70_3DD8_FE19_41C1_B4912FCF3A49",
  "this.overlay_16E65F98_3DDB_3608_41C7_F27C0FD25699",
  "this.overlay_170BD903_3DD9_7BFF_41BA_C7DB8F97C85D",
  "this.popup_53DC6B6B_435B_8785_418B_CBD302568169"
 ],
 "id": "panorama_301AA404_3A61_D6DB_41BC_16DC0EC08525",
 "pitch": 0,
 "adjacentPanoramas": [
  {
   "backwardYaw": 173.17,
   "yaw": -96.98,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_30393EFE_3A60_D32B_41C8_007DD2068B4E"
  },
  {
   "backwardYaw": -134.25,
   "yaw": 83.19,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_30136B27_3A60_32D9_41C4_E3B499C62CEF"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "partial": false,
 "class": "Panorama",
 "thumbnailUrl": "media/panorama_301AA404_3A61_D6DB_41BC_16DC0EC08525_t.jpg"
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_8B6A412F_949F_382C_41D0_B8EAABFD42EC",
 "class": "SlideInEffect"
},
{
 "buttonPause": "this.IconButton_2CBA5E3B_3F7D_3F86_41C2_946F174C64DA",
 "viewerArea": "this.MainViewer",
 "displayPlaybackBar": true,
 "id": "MainViewerVideoPlayer",
 "class": "VideoPlayer",
 "buttonRestart": "this.IconButton_2CBABE3B_3F7D_3F86_41C9_05E326586E36"
},
{
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30393EFE_3A60_D32B_41C8_007DD2068B4E_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30393EFE_3A60_D32B_41C8_007DD2068B4E_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30393EFE_3A60_D32B_41C8_007DD2068B4E_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30393EFE_3A60_D32B_41C8_007DD2068B4E_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30393EFE_3A60_D32B_41C8_007DD2068B4E_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30393EFE_3A60_D32B_41C8_007DD2068B4E_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30393EFE_3A60_D32B_41C8_007DD2068B4E_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30393EFE_3A60_D32B_41C8_007DD2068B4E_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30393EFE_3A60_D32B_41C8_007DD2068B4E_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30393EFE_3A60_D32B_41C8_007DD2068B4E_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30393EFE_3A60_D32B_41C8_007DD2068B4E_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30393EFE_3A60_D32B_41C8_007DD2068B4E_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30393EFE_3A60_D32B_41C8_007DD2068B4E_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30393EFE_3A60_D32B_41C8_007DD2068B4E_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30393EFE_3A60_D32B_41C8_007DD2068B4E_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30393EFE_3A60_D32B_41C8_007DD2068B4E_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30393EFE_3A60_D32B_41C8_007DD2068B4E_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30393EFE_3A60_D32B_41C8_007DD2068B4E_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30393EFE_3A60_D32B_41C8_007DD2068B4E_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30393EFE_3A60_D32B_41C8_007DD2068B4E_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30393EFE_3A60_D32B_41C8_007DD2068B4E_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30393EFE_3A60_D32B_41C8_007DD2068B4E_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30393EFE_3A60_D32B_41C8_007DD2068B4E_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30393EFE_3A60_D32B_41C8_007DD2068B4E_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_30393EFE_3A60_D32B_41C8_007DD2068B4E_t.jpg"
  }
 ],
 "label": "pertigaan-kanan-kampus",
 "hfov": 360,
 "overlays": [
  "this.overlay_24B8E312_3C76_5691_41C2_A66CD33C71DA",
  "this.overlay_253ABE08_3C76_6E71_41B3_57370E0A8C32",
  "this.overlay_2666E709_3C75_BE73_41A5_0779CECDD0CB",
  "this.overlay_2670CF31_3C7A_EE93_41B0_7415BF19EAE8",
  "this.popup_1C95EE49_3CAA_AEF3_41CA_105979E2BD23"
 ],
 "id": "panorama_30393EFE_3A60_D32B_41C8_007DD2068B4E",
 "pitch": 0,
 "adjacentPanoramas": [
  {
   "backwardYaw": -96.98,
   "yaw": 173.17,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_301AA404_3A61_D6DB_41BC_16DC0EC08525"
  },
  {
   "backwardYaw": 90.67,
   "yaw": 80.44,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_30101FD7_3A60_3179_41C3_113097DF0D20"
  },
  {
   "backwardYaw": 112.98,
   "yaw": -80.51,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_3039FB63_3A60_F159_41A8_861FD51B8B07"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "partial": false,
 "class": "Panorama",
 "thumbnailUrl": "media/panorama_30393EFE_3A60_D32B_41C8_007DD2068B4E_t.jpg"
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B04E5807_9491_17DB_41DC_E77570FB08FA",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 0,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "panorama_301A8930_3A60_3137_41CA_2A8C0FAC632E_camera",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": -166.32,
  "class": "PanoramaCameraPosition",
  "pitch": 0.25
 },
 "id": "panorama_3039FB63_3A60_F159_41A8_861FD51B8B07_camera",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B0DCD7C6_9497_185A_41D8_A531C3BCF55A",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "fieldOfViewOverlayInsideColor": "#FFFFFF",
 "height": 768,
 "fieldOfViewOverlayOutsideColor": "#000000",
 "label": "Pohon Jarak",
 "id": "map_209A5CC3_3C6B_F3F7_4195_F39E49FA562F",
 "class": "Map",
 "fieldOfViewOverlayInsideOpacity": 0.4,
 "scaleMode": "fit_inside",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/map_209A5CC3_3C6B_F3F7_4195_F39E49FA562F.png",
    "width": 1024,
    "class": "ImageResourceLevel",
    "height": 768
   },
   {
    "url": "media/map_209A5CC3_3C6B_F3F7_4195_F39E49FA562F_lq.png",
    "width": 295,
    "tags": "preload",
    "class": "ImageResourceLevel",
    "height": 222
   }
  ]
 },
 "maximumZoomFactor": 1.2,
 "minimumZoomFactor": 0.5,
 "width": 1024,
 "fieldOfViewOverlayRadiusScale": 0.3,
 "fieldOfViewOverlayOutsideOpacity": 0,
 "thumbnailUrl": "media/map_209A5CC3_3C6B_F3F7_4195_F39E49FA562F_t.png",
 "initialZoomFactor": 1
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 0,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "panorama_313846DD_3A60_5369_41A7_DDA3DD5AAE59_camera",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B1CE741F_9493_3FEB_41CC_345874C16FAD",
 "class": "SlideInEffect"
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_6E72F95C_7EFC_C41C_41D6_75F45577796D",
 "class": "SlideInEffect"
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_6FBA5300_7EFD_C5E4_41CF_75BE5933BA16",
 "class": "SlideInEffect"
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B408C7EA_9491_7855_41DD_127E3B34D959",
 "class": "SlideInEffect"
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_8963A4FE_9497_382C_41C3_E57563184DB9",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_301A1AE5_3A60_3359_419A_2BB1EA00ADA6_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_301A1AE5_3A60_3359_419A_2BB1EA00ADA6_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_301A1AE5_3A60_3359_419A_2BB1EA00ADA6_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_301A1AE5_3A60_3359_419A_2BB1EA00ADA6_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_301A1AE5_3A60_3359_419A_2BB1EA00ADA6_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_301A1AE5_3A60_3359_419A_2BB1EA00ADA6_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_301A1AE5_3A60_3359_419A_2BB1EA00ADA6_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_301A1AE5_3A60_3359_419A_2BB1EA00ADA6_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_301A1AE5_3A60_3359_419A_2BB1EA00ADA6_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_301A1AE5_3A60_3359_419A_2BB1EA00ADA6_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_301A1AE5_3A60_3359_419A_2BB1EA00ADA6_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_301A1AE5_3A60_3359_419A_2BB1EA00ADA6_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_301A1AE5_3A60_3359_419A_2BB1EA00ADA6_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_301A1AE5_3A60_3359_419A_2BB1EA00ADA6_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_301A1AE5_3A60_3359_419A_2BB1EA00ADA6_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_301A1AE5_3A60_3359_419A_2BB1EA00ADA6_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_301A1AE5_3A60_3359_419A_2BB1EA00ADA6_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_301A1AE5_3A60_3359_419A_2BB1EA00ADA6_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_301A1AE5_3A60_3359_419A_2BB1EA00ADA6_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_301A1AE5_3A60_3359_419A_2BB1EA00ADA6_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_301A1AE5_3A60_3359_419A_2BB1EA00ADA6_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_301A1AE5_3A60_3359_419A_2BB1EA00ADA6_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_301A1AE5_3A60_3359_419A_2BB1EA00ADA6_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_301A1AE5_3A60_3359_419A_2BB1EA00ADA6_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_301A1AE5_3A60_3359_419A_2BB1EA00ADA6_t.jpg"
  }
 ],
 "label": "tk-jepun",
 "hfov": 360,
 "overlays": [
  "this.overlay_0E7F652B_3DEF_0A0F_41C5_37E44D4D723C",
  "this.overlay_0A7A1E6C_3DEF_1608_41C3_71CAABA2510D",
  "this.overlay_0C7FED98_3DE9_1A08_41C9_8AB7C7ABDA5C",
  "this.popup_2D7CCF94_3F20_1276_41A8_4E34FA105A23"
 ],
 "id": "panorama_301A1AE5_3A60_3359_419A_2BB1EA00ADA6",
 "pitch": 0,
 "adjacentPanoramas": [
  {
   "backwardYaw": -117.3,
   "yaw": 97.26,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_30156DC3_3A60_7159_41B2_BF1DCD2620F3"
  },
  {
   "backwardYaw": 31.85,
   "yaw": -79.34,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_3018EDA0_3A60_51D8_41C5_079B6892BF39"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "partial": false,
 "class": "Panorama",
 "thumbnailUrl": "media/panorama_301A1AE5_3A60_3359_419A_2BB1EA00ADA6_t.jpg"
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_897E419E_9497_78EC_41C6_F0A57FA56749",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_8822E8AA_9497_08D5_4174_26CC5E1E4686",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3039FB63_3A60_F159_41A8_861FD51B8B07_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_3039FB63_3A60_F159_41A8_861FD51B8B07_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_3039FB63_3A60_F159_41A8_861FD51B8B07_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_3039FB63_3A60_F159_41A8_861FD51B8B07_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3039FB63_3A60_F159_41A8_861FD51B8B07_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_3039FB63_3A60_F159_41A8_861FD51B8B07_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_3039FB63_3A60_F159_41A8_861FD51B8B07_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_3039FB63_3A60_F159_41A8_861FD51B8B07_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3039FB63_3A60_F159_41A8_861FD51B8B07_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_3039FB63_3A60_F159_41A8_861FD51B8B07_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_3039FB63_3A60_F159_41A8_861FD51B8B07_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_3039FB63_3A60_F159_41A8_861FD51B8B07_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3039FB63_3A60_F159_41A8_861FD51B8B07_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_3039FB63_3A60_F159_41A8_861FD51B8B07_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_3039FB63_3A60_F159_41A8_861FD51B8B07_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_3039FB63_3A60_F159_41A8_861FD51B8B07_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3039FB63_3A60_F159_41A8_861FD51B8B07_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_3039FB63_3A60_F159_41A8_861FD51B8B07_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_3039FB63_3A60_F159_41A8_861FD51B8B07_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_3039FB63_3A60_F159_41A8_861FD51B8B07_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3039FB63_3A60_F159_41A8_861FD51B8B07_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_3039FB63_3A60_F159_41A8_861FD51B8B07_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_3039FB63_3A60_F159_41A8_861FD51B8B07_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_3039FB63_3A60_F159_41A8_861FD51B8B07_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_3039FB63_3A60_F159_41A8_861FD51B8B07_t.jpg"
  }
 ],
 "label": "depan-kampus (2)",
 "id": "panorama_3039FB63_3A60_F159_41A8_861FD51B8B07",
 "hfov": 360,
 "overlays": [
  "this.overlay_2A8F712A_3C6A_F2B1_41C7_5C1A962EBA35",
  "this.overlay_2B5B3EA5_3C6B_AFB2_419B_9180CAABFFEF",
  "this.overlay_2BEF22DC_3C6A_5791_41CB_457D1018E04C"
 ],
 "pitch": 0,
 "adjacentPanoramas": [
  {
   "backwardYaw": -80.51,
   "yaw": 112.98,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_30393EFE_3A60_D32B_41C8_007DD2068B4E"
  },
  {
   "backwardYaw": 119.63,
   "yaw": -82.23,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_30193569_3A60_D129_41B1_6F9F5878D1DE"
  },
  {
   "backwardYaw": -179.45,
   "yaw": -0.62,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_30125814_3A60_7EFF_41C1_BA78175DFD9A"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "partial": false,
 "class": "Panorama",
 "audios": [
  "this.audio_31925079_3C57_582D_41C6_698D23301E63"
 ],
 "thumbnailUrl": "media/panorama_3039FB63_3A60_F159_41A8_861FD51B8B07_t.jpg"
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B59045F2_9493_1835_41DE_3E60A7B32805",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "items": [
  {
   "begin": "this.MainViewerMapPlayer.set('movementMode', 'free_drag_and_rotation')",
   "media": "this.map_209A5CC3_3C6B_F3F7_4195_F39E49FA562F",
   "player": "this.MainViewerMapPlayer",
   "class": "MapPlayListItem"
  }
 ],
 "id": "playList_55AF99BF_4377_82FE_41C4_064D85462121",
 "class": "PlayList"
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_27C1F008_310D_FFFB_41A2_B5C1794EE5C9",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_899FD635_9491_183F_41D0_7002C81DFC77",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_6EE1DB6F_7EFC_443C_41B8_BACF19F5205B",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B328B944_94B1_085D_41D2_100952628A44",
 "class": "SlideInEffect"
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_8A79E75A_949F_1874_41DB_B8859D03684A",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_6CDF7CD1_7EF4_BC65_41BB_4C3B13DE93F2",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303725B1_3A60_3139_4194_6F26F51AB054_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_303725B1_3A60_3139_4194_6F26F51AB054_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_303725B1_3A60_3139_4194_6F26F51AB054_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_303725B1_3A60_3139_4194_6F26F51AB054_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303725B1_3A60_3139_4194_6F26F51AB054_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_303725B1_3A60_3139_4194_6F26F51AB054_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_303725B1_3A60_3139_4194_6F26F51AB054_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_303725B1_3A60_3139_4194_6F26F51AB054_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303725B1_3A60_3139_4194_6F26F51AB054_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_303725B1_3A60_3139_4194_6F26F51AB054_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_303725B1_3A60_3139_4194_6F26F51AB054_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_303725B1_3A60_3139_4194_6F26F51AB054_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303725B1_3A60_3139_4194_6F26F51AB054_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_303725B1_3A60_3139_4194_6F26F51AB054_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_303725B1_3A60_3139_4194_6F26F51AB054_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_303725B1_3A60_3139_4194_6F26F51AB054_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303725B1_3A60_3139_4194_6F26F51AB054_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_303725B1_3A60_3139_4194_6F26F51AB054_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_303725B1_3A60_3139_4194_6F26F51AB054_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_303725B1_3A60_3139_4194_6F26F51AB054_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303725B1_3A60_3139_4194_6F26F51AB054_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_303725B1_3A60_3139_4194_6F26F51AB054_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_303725B1_3A60_3139_4194_6F26F51AB054_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_303725B1_3A60_3139_4194_6F26F51AB054_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_303725B1_3A60_3139_4194_6F26F51AB054_t.jpg"
  }
 ],
 "label": "fakultas-ekonomi",
 "hfov": 360,
 "overlays": [
  "this.overlay_2A30EE08_3D59_7609_41C2_03445B3FB44F",
  "this.overlay_2A2C8904_3D58_FBF9_41B9_26AE709D686C",
  "this.overlay_25732832_3D5F_1A18_41A5_597AEF454BE0",
  "this.popup_2F53EA26_3EF1_9C19_41C5_AF12676D4657",
  "this.popup_2E3ECE42_3EF3_B419_41B4_001908711480"
 ],
 "id": "panorama_303725B1_3A60_3139_4194_6F26F51AB054",
 "pitch": 0,
 "adjacentPanoramas": [
  {
   "backwardYaw": -90.15,
   "yaw": -104.84,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_30140BB7_3A60_5139_41C7_5FC9526895C3"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "partial": false,
 "class": "Panorama",
 "thumbnailUrl": "media/panorama_303725B1_3A60_3139_4194_6F26F51AB054_t.jpg"
},
{
 "rotationY": 0,
 "rotationX": 0,
 "hfov": 3.46,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "popupMaxWidth": "95%",
 "yaw": -169.31,
 "popupDistance": 100,
 "hideEasing": "cubic_out",
 "id": "popup_2F77940A_3ED9_BA34_41CC_8F19F2BDA7A3",
 "class": "PopupPanoramaOverlay",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/popup_2F77940A_3ED9_BA34_41CC_8F19F2BDA7A3_0_0.png",
    "width": 1024,
    "class": "ImageResourceLevel",
    "height": 768
   },
   {
    "url": "media/popup_2F77940A_3ED9_BA34_41CC_8F19F2BDA7A3_0_1.png",
    "width": 512,
    "class": "ImageResourceLevel",
    "height": 384
   }
  ]
 },
 "pitch": -0.96,
 "hideDuration": 500,
 "showDuration": 500,
 "popupMaxHeight": "95%"
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B5454E96_9491_08FD_41E1_00E88377BCE3",
 "class": "SlideInEffect"
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_2C352674_3AA1_EE57_41A1_BD5B5FE304A0",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": -100.18,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_54A54A3F_4377_81FE_418E_036100150572",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 0,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "panorama_30E67D7E_3A60_312B_41C8_4684C9090882_camera",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 0,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "panorama_303913B8_3A60_5137_41C5_E96D274A26E9_camera",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 89.85,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_544699E7_4377_828E_41BF_40E2E68AC058",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "rotationY": 0,
 "rotationX": 0,
 "hfov": 10.25,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "popupMaxWidth": "95%",
 "yaw": 19.53,
 "popupDistance": 100,
 "hideEasing": "cubic_out",
 "id": "popup_2E93229A_3F1A_95F9_4150_9740BF3881BD",
 "class": "PopupPanoramaOverlay",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/popup_2E93229A_3F1A_95F9_4150_9740BF3881BD_0_0.png",
    "width": 1024,
    "class": "ImageResourceLevel",
    "height": 768
   },
   {
    "url": "media/popup_2E93229A_3F1A_95F9_4150_9740BF3881BD_0_1.png",
    "width": 512,
    "class": "ImageResourceLevel",
    "height": 384
   }
  ]
 },
 "pitch": -5.27,
 "hideDuration": 500,
 "showDuration": 500,
 "popupMaxHeight": "95%"
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_BCBF1381_94B1_18D4_41DA_F5BC32E00C21",
 "class": "SlideInEffect"
},
{
 "rotationY": 0,
 "rotationX": 0,
 "hfov": 10.26,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "popupMaxWidth": "95%",
 "yaw": 119.33,
 "popupDistance": 100,
 "hideEasing": "cubic_out",
 "id": "popup_30B01372_3EEE_8CF9_419B_CD6DBD14BEC2",
 "class": "PopupPanoramaOverlay",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/popup_30B01372_3EEE_8CF9_419B_CD6DBD14BEC2_0_0.png",
    "width": 1024,
    "class": "ImageResourceLevel",
    "height": 768
   },
   {
    "url": "media/popup_30B01372_3EEE_8CF9_419B_CD6DBD14BEC2_0_1.png",
    "width": 512,
    "class": "ImageResourceLevel",
    "height": 384
   }
  ]
 },
 "pitch": 4.82,
 "hideDuration": 500,
 "showDuration": 500,
 "popupMaxHeight": "95%"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 0,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "panorama_30155A2A_3A60_D32B_41C7_36DFBC36FE35_camera",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": 0,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "panorama_3036FDB9_3A61_F129_41BE_AA107B11A049_camera",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "rotationY": 0,
 "rotationX": 0,
 "hfov": 10.28,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "popupMaxWidth": "95%",
 "yaw": 0.31,
 "popupDistance": 100,
 "hideEasing": "cubic_out",
 "id": "popup_51FED507_435D_838E_41B1_028010961E88",
 "class": "PopupPanoramaOverlay",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/popup_51FED507_435D_838E_41B1_028010961E88_0_0.png",
    "width": 1024,
    "class": "ImageResourceLevel",
    "height": 768
   },
   {
    "url": "media/popup_51FED507_435D_838E_41B1_028010961E88_0_1.png",
    "width": 512,
    "class": "ImageResourceLevel",
    "height": 384
   }
  ]
 },
 "pitch": 2.76,
 "hideDuration": 500,
 "showDuration": 500,
 "popupMaxHeight": "95%"
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_8B8DA8FA_9497_0834_41D5_EEF8CA41DCE2",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B7CA2CC3_9491_085B_41C6_518E9C84FB66",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "rotationY": 0,
 "rotationX": 0,
 "hfov": 3.43,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "popupMaxWidth": "95%",
 "yaw": -50.84,
 "popupDistance": 100,
 "hideEasing": "cubic_out",
 "id": "popup_523E1283_434B_8685_41C0_3D3A5CC56FAC",
 "class": "PopupPanoramaOverlay",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/popup_523E1283_434B_8685_41C0_3D3A5CC56FAC_0_0.png",
    "width": 1024,
    "class": "ImageResourceLevel",
    "height": 768
   },
   {
    "url": "media/popup_523E1283_434B_8685_41C0_3D3A5CC56FAC_0_1.png",
    "width": 512,
    "class": "ImageResourceLevel",
    "height": 384
   }
  ]
 },
 "pitch": -7.11,
 "hideDuration": 500,
 "showDuration": 500,
 "popupMaxHeight": "95%"
},
{
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "yaw": -82.74,
  "hfov": 130,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_5BF8DAC6_4377_868F_41B7_EC9278A06EBE",
 "class": "PanoramaCamera",
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   },
   {
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 323
   },
   {
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "yawDelta": 18.5
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 }
},
{
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30101FD7_3A60_3179_41C3_113097DF0D20_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30101FD7_3A60_3179_41C3_113097DF0D20_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30101FD7_3A60_3179_41C3_113097DF0D20_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30101FD7_3A60_3179_41C3_113097DF0D20_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30101FD7_3A60_3179_41C3_113097DF0D20_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30101FD7_3A60_3179_41C3_113097DF0D20_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30101FD7_3A60_3179_41C3_113097DF0D20_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30101FD7_3A60_3179_41C3_113097DF0D20_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30101FD7_3A60_3179_41C3_113097DF0D20_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30101FD7_3A60_3179_41C3_113097DF0D20_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30101FD7_3A60_3179_41C3_113097DF0D20_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30101FD7_3A60_3179_41C3_113097DF0D20_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30101FD7_3A60_3179_41C3_113097DF0D20_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30101FD7_3A60_3179_41C3_113097DF0D20_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30101FD7_3A60_3179_41C3_113097DF0D20_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30101FD7_3A60_3179_41C3_113097DF0D20_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30101FD7_3A60_3179_41C3_113097DF0D20_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30101FD7_3A60_3179_41C3_113097DF0D20_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30101FD7_3A60_3179_41C3_113097DF0D20_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30101FD7_3A60_3179_41C3_113097DF0D20_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30101FD7_3A60_3179_41C3_113097DF0D20_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "colCount": 8,
      "width": 4096,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 4096
     },
     {
      "url": "media/panorama_30101FD7_3A60_3179_41C3_113097DF0D20_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "colCount": 4,
      "width": 2048,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 2048
     },
     {
      "url": "media/panorama_30101FD7_3A60_3179_41C3_113097DF0D20_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "colCount": 2,
      "width": 1024,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "height": 1024
     },
     {
      "url": "media/panorama_30101FD7_3A60_3179_41C3_113097DF0D20_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "colCount": 1,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_30101FD7_3A60_3179_41C3_113097DF0D20_t.jpg"
  }
 ],
 "label": "kappa",
 "hfov": 360,
 "overlays": [
  "this.overlay_2AB9C718_3D5F_1609_41BF_640207D24007",
  "this.overlay_252C2345_3D59_0E7B_41BA_CFD4DF091AED",
  "this.overlay_25CF2704_3D5B_17F9_41B3_07269883FE63"
 ],
 "id": "panorama_30101FD7_3A60_3179_41C3_113097DF0D20",
 "pitch": 0,
 "adjacentPanoramas": [
  {
   "backwardYaw": 83.94,
   "yaw": -86.89,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_301A8930_3A60_3137_41CA_2A8C0FAC632E"
  },
  {
   "backwardYaw": 80.44,
   "yaw": 90.67,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_30393EFE_3A60_D32B_41C8_007DD2068B4E"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "partial": false,
 "class": "Panorama",
 "thumbnailUrl": "media/panorama_30101FD7_3A60_3179_41C3_113097DF0D20_t.jpg"
},
{
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B6EA9E07_9491_0BDC_41D3_3F6AD3783ABE",
 "class": "SlideOutEffect",
 "to": "left"
},
{
 "from": "left",
 "duration": 400,
 "easing": "quad_in",
 "id": "effect_B44B5EBB_9497_082B_41D8_6A78A8A73A6D",
 "class": "SlideInEffect"
},
{
 "toolTipPaddingRight": 6,
 "data": {
  "name": "Main Viewer"
 },
 "toolTipBorderSize": 1,
 "id": "MainViewer",
 "left": 0,
 "toolTipPaddingTop": 4,
 "playbackBarProgressBackgroundColorRatios": [
  0
 ],
 "paddingBottom": 0,
 "progressBorderRadius": 0,
 "toolTipPaddingLeft": 6,
 "width": "100%",
 "borderRadius": 0,
 "toolTipDisplayTime": 600,
 "playbackBarHeadShadowBlurRadius": 3,
 "playbackBarLeft": 0,
 "progressBackgroundColorRatios": [
  0
 ],
 "paddingLeft": 0,
 "borderSize": 0,
 "minHeight": 50,
 "playbackBarHeadBackgroundColorRatios": [
  0,
  1
 ],
 "toolTipBorderRadius": 3,
 "playbackBarHeadShadowVerticalLength": 0,
 "progressBarBorderColor": "#000000",
 "progressBackgroundColorDirection": "vertical",
 "progressBorderColor": "#000000",
 "progressBarBackgroundColorRatios": [
  0
 ],
 "toolTipShadowSpread": 0,
 "playbackBarHeadOpacity": 1,
 "playbackBarHeadHeight": 15,
 "minWidth": 100,
 "playbackBarBottom": 5,
 "playbackBarProgressBackgroundColorDirection": "vertical",
 "progressBarBackgroundColor": [
  "#3399FF"
 ],
 "toolTipBorderColor": "#767676",
 "displayTooltipInTouchScreens": true,
 "progressBackgroundColor": [
  "#FFFFFF"
 ],
 "toolTipOpacity": 1,
 "toolTipFontSize": "1.11vmin",
 "playbackBarBackgroundColor": [
  "#FFFFFF"
 ],
 "playbackBarHeadWidth": 6,
 "toolTipShadowBlurRadius": 3,
 "playbackBarHeight": 10,
 "toolTipTextShadowColor": "#000000",
 "playbackBarRight": 0,
 "transitionDuration": 500,
 "playbackBarBackgroundColorDirection": "vertical",
 "toolTipTextShadowBlurRadius": 3,
 "toolTipPaddingBottom": 4,
 "progressBarBorderSize": 0,
 "playbackBarProgressBorderSize": 0,
 "paddingTop": 0,
 "playbackBarProgressBorderRadius": 0,
 "toolTipShadowColor": "#333333",
 "toolTipFontWeight": "normal",
 "progressBarBorderRadius": 0,
 "shadow": false,
 "playbackBarBorderRadius": 0,
 "playbackBarHeadBorderRadius": 0,
 "playbackBarProgressBorderColor": "#000000",
 "toolTipShadowOpacity": 1,
 "toolTipFontStyle": "normal",
 "paddingRight": 0,
 "playbackBarHeadBorderColor": "#000000",
 "playbackBarHeadBorderSize": 0,
 "playbackBarProgressOpacity": 1,
 "toolTipShadowHorizontalLength": 0,
 "progressLeft": 0,
 "playbackBarBorderSize": 0,
 "propagateClick": false,
 "toolTipTextShadowOpacity": 0,
 "toolTipShadowVerticalLength": 0,
 "toolTipFontFamily": "Arial",
 "vrPointerSelectionColor": "#FF6600",
 "playbackBarBackgroundOpacity": 1,
 "top": -0.98,
 "bottom": "-3.47%",
 "playbackBarHeadShadowColor": "#000000",
 "playbackBarHeadBackgroundColor": [
  "#111111",
  "#666666"
 ],
 "vrPointerSelectionTime": 2000,
 "progressRight": 0,
 "transitionMode": "blending",
 "progressOpacity": 1,
 "progressBarBackgroundColorDirection": "vertical",
 "firstTransitionDuration": 0,
 "playbackBarHeadShadowHorizontalLength": 0,
 "playbackBarHeadShadow": true,
 "progressBottom": 0,
 "toolTipBackgroundColor": "#F6F6F6",
 "toolTipFontColor": "#606060",
 "progressHeight": 10,
 "playbackBarHeadBackgroundColorDirection": "vertical",
 "progressBackgroundOpacity": 1,
 "playbackBarProgressBackgroundColor": [
  "#3399FF"
 ],
 "playbackBarOpacity": 1,
 "class": "ViewerArea",
 "vrPointerColor": "#FFFFFF",
 "progressBarOpacity": 1,
 "playbackBarBorderColor": "#FFFFFF",
 "progressBorderSize": 0,
 "playbackBarHeadShadowOpacity": 0.7
},
{
 "children": [
  "this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766",
  "this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06"
 ],
 "id": "Container_33639262_3C5A_56B1_41C4_E426F844BEA2",
 "left": "2.51%",
 "backgroundOpacity": 0,
 "width": 330,
 "paddingBottom": 0,
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "paddingRight": 0,
 "overflow": "scroll",
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "top",
 "minHeight": 1,
 "propagateClick": false,
 "top": "0%",
 "scrollBarColor": "#000000",
 "minWidth": 1,
 "scrollBarOpacity": 0.5,
 "scrollBarVisible": "rollOver",
 "gap": 10,
 "horizontalAlign": "left",
 "layout": "absolute",
 "scrollBarMargin": 2,
 "height": "100%",
 "contentOpaque": false,
 "paddingTop": 0,
 "class": "Container",
 "shadow": false,
 "data": {
  "name": "--- LEFT PANEL 4 (Community)"
 }
},
{
 "children": [
  "this.IconButton_2CBACE3B_3F7D_3F86_418B_9E396388AB00",
  "this.IconButton_2CBABE3B_3F7D_3F86_41C9_05E326586E36",
  "this.IconButton_2CBAAE3B_3F7D_3F86_41C6_D2AF99FEB7B2",
  "this.IconButton_2CBA8E3B_3F7D_3F86_41AE_7E0001CACA5C",
  "this.Container_2CBA7E3B_3F7D_3F86_41BA_350E311083EB",
  "this.IconButton_2CBA3E3B_3F7D_3F86_4180_412DAA5CAE6D",
  "this.IconButton_2CBA2E3B_3F7D_3F86_41C7_B9FB9A61E632",
  "this.IconButton_2CBA1E3B_3F7D_3F86_41C3_8BCB4E7B0110",
  "this.IconButton_2CBA0E3B_3F7D_3F86_41C1_F095E6015E30"
 ],
 "id": "Container_2CBBFE3B_3F7D_3F86_4192_4E9F672E212F",
 "left": 631,
 "backgroundOpacity": 0,
 "paddingBottom": 0,
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "paddingRight": 0,
 "right": "22.21%",
 "overflow": "hidden",
 "paddingLeft": 0,
 "borderSize": 0,
 "minHeight": 20,
 "propagateClick": false,
 "bottom": "3.18%",
 "verticalAlign": "middle",
 "scrollBarColor": "#000000",
 "minWidth": 20,
 "height": 139,
 "scrollBarVisible": "rollOver",
 "gap": 4,
 "horizontalAlign": "center",
 "layout": "horizontal",
 "scrollBarMargin": 2,
 "scrollBarOpacity": 0.5,
 "contentOpaque": false,
 "paddingTop": 0,
 "class": "Container",
 "shadow": false,
 "data": {
  "name": "Container46340"
 }
},
{
 "id": "veilPopupPanorama",
 "left": 0,
 "backgroundOpacity": 0.55,
 "paddingBottom": 0,
 "right": 0,
 "borderRadius": 0,
 "paddingRight": 0,
 "paddingLeft": 0,
 "borderSize": 0,
 "minHeight": 0,
 "propagateClick": false,
 "backgroundColorRatios": [
  0
 ],
 "top": 0,
 "bottom": 0,
 "minWidth": 0,
 "backgroundColor": [
  "#000000"
 ],
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "class": "UIComponent",
 "visible": false,
 "shadow": false,
 "showEffect": {
  "duration": 350,
  "easing": "cubic_in_out",
  "class": "FadeInEffect"
 },
 "data": {
  "name": "UIComponent16606"
 }
},
{
 "id": "zoomImagePopupPanorama",
 "left": 0,
 "backgroundOpacity": 1,
 "paddingBottom": 0,
 "right": 0,
 "borderRadius": 0,
 "paddingRight": 0,
 "paddingLeft": 0,
 "borderSize": 0,
 "minHeight": 0,
 "propagateClick": false,
 "backgroundColorRatios": [],
 "top": 0,
 "bottom": 0,
 "minWidth": 0,
 "backgroundColor": [],
 "backgroundColorDirection": "vertical",
 "paddingTop": 0,
 "class": "ZoomImage",
 "visible": false,
 "shadow": false,
 "scaleMode": "custom",
 "data": {
  "name": "ZoomImage16607"
 }
},
{
 "textDecoration": "none",
 "showEffect": {
  "duration": 350,
  "easing": "cubic_in_out",
  "class": "FadeInEffect"
 },
 "data": {
  "name": "CloseButton16608"
 },
 "id": "closeButtonPopupPanorama",
 "backgroundOpacity": 0.3,
 "iconHeight": 20,
 "paddingBottom": 5,
 "iconWidth": 20,
 "shadowColor": "#000000",
 "fontFamily": "Arial",
 "iconLineWidth": 5,
 "right": 10,
 "borderRadius": 0,
 "paddingRight": 5,
 "paddingLeft": 5,
 "borderSize": 0,
 "iconColor": "#000000",
 "minHeight": 0,
 "propagateClick": false,
 "borderColor": "#000000",
 "backgroundColorRatios": [
  0,
  0.1,
  1
 ],
 "top": 10,
 "rollOverIconColor": "#666666",
 "verticalAlign": "middle",
 "pressedIconColor": "#888888",
 "minWidth": 0,
 "mode": "push",
 "backgroundColor": [
  "#DDDDDD",
  "#EEEEEE",
  "#FFFFFF"
 ],
 "fontSize": "1.29vmin",
 "label": "",
 "gap": 5,
 "horizontalAlign": "center",
 "backgroundColorDirection": "vertical",
 "fontColor": "#FFFFFF",
 "iconBeforeLabel": true,
 "fontStyle": "normal",
 "layout": "horizontal",
 "paddingTop": 5,
 "visible": false,
 "class": "CloseButton",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "id": "IconButton_2CBA1E3B_3F7D_3F86_41C3_8BCB4E7B0110",
 "backgroundOpacity": 0,
 "width": 40,
 "paddingBottom": 0,
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverIconURL": "skin/IconButton_2CBA1E3B_3F7D_3F86_41C3_8BCB4E7B0110_rollover.png",
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 0,
 "propagateClick": false,
 "minWidth": 0,
 "mode": "toggle",
 "height": 40,
 "horizontalAlign": "center",
 "pressedIconURL": "skin/IconButton_2CBA1E3B_3F7D_3F86_41C3_8BCB4E7B0110_pressed.png",
 "transparencyActive": false,
 "paddingTop": 0,
 "class": "IconButton",
 "shadow": false,
 "iconURL": "skin/IconButton_2CBA1E3B_3F7D_3F86_41C3_8BCB4E7B0110.png",
 "cursor": "hand",
 "data": {
  "name": "Button46351"
 }
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_3036FDB9_3A61_F129_41BE_AA107B11A049, this.camera_59702BFD_4377_8682_41BB_747C5D1BB558); this.mainPlayList.set('selectedIndex', 13)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D59B896_3DE7_1A19_41B0_54B18FE21DD2",
   "yaw": 85.86,
   "pitch": -15.43,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 18.2
  }
 ],
 "data": {
  "label": "Arrow 01b"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 18.2,
   "yaw": 85.86,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30E67D7E_3A60_312B_41C8_4684C9090882_0_HS_0_0_0_map.gif",
      "width": 29,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -15.43
  }
 ],
 "id": "overlay_16D847F3_3DD9_1618_41A3_773373E32B47",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_303AE719_3A63_D2E9_41CD_1427C7646CF9, this.camera_59419C0A_4377_8186_41CA_DA0F070BA2CF); this.mainPlayList.set('selectedIndex', 22)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D58F896_3DE7_1A19_41A8_1405478AD801",
   "yaw": -95.06,
   "pitch": -10,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 18.59
  }
 ],
 "data": {
  "label": "Arrow 01b"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 18.59,
   "yaw": -95.06,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30E67D7E_3A60_312B_41C8_4684C9090882_0_HS_1_0_0_map.gif",
      "width": 29,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -10
  }
 ],
 "id": "overlay_1155DAE0_3DE7_1E39_41CC_0B3170517810",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.showPopupPanoramaOverlay(this.popup_3005527E_3F20_72B5_41B0_888AB65749AA, {'pressedIconColor':'#888888','paddingTop':5,'rollOverBackgroundOpacity':0.3,'pressedBorderSize':0,'rollOverIconHeight':20,'backgroundOpacity':0.3,'iconHeight':20,'paddingBottom':5,'rollOverBorderSize':0,'backgroundColorDirection':'vertical','pressedBackgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconLineWidth':5,'iconColor':'#000000','iconWidth':20,'rollOverBackgroundColorDirection':'vertical','pressedIconLineWidth':5,'pressedBackgroundColorDirection':'vertical','iconLineWidth':5,'paddingLeft':5,'borderSize':0,'rollOverIconColor':'#666666','pressedIconHeight':20,'rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'rollOverBorderColor':'#000000','rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBackgroundOpacity':0.3,'borderColor':'#000000','paddingRight':5,'rollOverIconWidth':20,'backgroundColorRatios':[0,0.09803921568627451,1],'pressedIconWidth':20,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBorderColor':'#000000'}, null, null, null, null, this.audio_2FE8ED82_3D69_3AF9_41B9_F40514110021, true)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D586896_3DE7_1A19_41C3_FC899E6E570D",
   "yaw": -7.31,
   "pitch": 7.09,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 10.22
  }
 ],
 "data": {
  "label": "Info 02"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 10.22,
   "yaw": -7.31,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30E67D7E_3A60_312B_41C8_4684C9090882_0_HS_2_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": 7.09
  }
 ],
 "id": "overlay_139BDFD9_3DE7_1608_41B7_4A3AA42A3BCA",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "id": "IconButton_2CBA0E3B_3F7D_3F86_41C1_F095E6015E30",
 "backgroundOpacity": 0,
 "width": 32,
 "paddingBottom": 0,
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverIconURL": "skin/IconButton_2CBA0E3B_3F7D_3F86_41C1_F095E6015E30_rollover.png",
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 0,
 "propagateClick": false,
 "minWidth": 0,
 "mode": "push",
 "height": 32,
 "horizontalAlign": "center",
 "pressedIconURL": "skin/IconButton_2CBA0E3B_3F7D_3F86_41C1_F095E6015E30_pressed.png",
 "transparencyActive": false,
 "paddingTop": 0,
 "class": "IconButton",
 "shadow": false,
 "iconURL": "skin/IconButton_2CBA0E3B_3F7D_3F86_41C1_F095E6015E30.png",
 "cursor": "hand",
 "data": {
  "name": "Button46352"
 }
},
{
 "id": "IconButton_2CBACE3B_3F7D_3F86_418B_9E396388AB00",
 "backgroundOpacity": 0,
 "width": 32,
 "paddingBottom": 0,
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverIconURL": "skin/IconButton_2CBACE3B_3F7D_3F86_418B_9E396388AB00_rollover.png",
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 0,
 "propagateClick": false,
 "minWidth": 0,
 "mode": "push",
 "height": 32,
 "horizontalAlign": "center",
 "pressedIconURL": "skin/IconButton_2CBACE3B_3F7D_3F86_418B_9E396388AB00_pressed.png",
 "transparencyActive": false,
 "paddingTop": 0,
 "class": "IconButton",
 "shadow": false,
 "iconURL": "skin/IconButton_2CBACE3B_3F7D_3F86_418B_9E396388AB00.png",
 "cursor": "hand",
 "data": {
  "name": "Button46341"
 }
},
{
 "items": [
  {
   "camera": {
    "duration": 5000,
    "easing": "linear",
    "targetPosition": {
     "x": "0.45",
     "zoomFactor": 1.1,
     "class": "PhotoCameraPosition",
     "y": "0.54"
    },
    "scaleMode": "fit_outside",
    "class": "MovementPhotoCamera",
    "initialPosition": {
     "x": "0.50",
     "zoomFactor": 1,
     "class": "PhotoCameraPosition",
     "y": "0.50"
    }
   },
   "media": "this.album_26FBF66D_3C75_FEB3_41B8_C667F4A79E89_0",
   "class": "PhotoPlayListItem"
  }
 ],
 "id": "album_26FBF66D_3C75_FEB3_41B8_C667F4A79E89_AlbumPlayList",
 "class": "PhotoPlayList"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_3004D1FB_3A60_5129_419B_DFA67A89D712, this.camera_5B3C3A8A_4377_8686_41CA_4A01E40C8CA8); this.mainPlayList.set('selectedIndex', 7)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D65B882_3DE7_1AF9_4199_4C44A504BF3C",
   "yaw": -53.47,
   "pitch": -6.3,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 18.76
  }
 ],
 "data": {
  "label": "Arrow 01b"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 18.76,
   "yaw": -53.47,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_313846DD_3A60_5369_41A7_DDA3DD5AAE59_0_HS_0_0_0_map.gif",
      "width": 29,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -6.3
  }
 ],
 "id": "overlay_2F2F29F6_3D79_1A18_41A0_3C7736B1C0BF",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_30140BB7_3A60_5139_41C7_5FC9526895C3, this.camera_5B0A2A90_4377_8683_41B5_CC858B8BB0B9); this.mainPlayList.set('selectedIndex', 8)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D657882_3DE7_1AF9_41CD_A324D48ADE5E",
   "yaw": -20.42,
   "pitch": -11.51,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "hfov": 16.81
  }
 ],
 "data": {
  "label": "Arrow 02b Right-Up"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 16.81,
   "yaw": -20.42,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_313846DD_3A60_5369_41A7_DDA3DD5AAE59_0_HS_1_0_0_map.gif",
      "width": 26,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -11.51
  }
 ],
 "id": "overlay_2F13F47D_3D7B_0A0B_41C0_DFF31FFADA3D",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_30155A2A_3A60_D32B_41C7_36DFBC36FE35, this.camera_5B2C5A7F_4377_867D_41C3_2285DEB82AA2); this.mainPlayList.set('selectedIndex', 29)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D66C882_3DE7_1AF9_41C2_7D77C69F94F9",
   "yaw": 141.53,
   "pitch": -15.15,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 18.22
  }
 ],
 "data": {
  "label": "Arrow 01b"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 18.22,
   "yaw": 141.53,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_313846DD_3A60_5369_41A7_DDA3DD5AAE59_0_HS_2_0_0_map.gif",
      "width": 29,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -15.15
  }
 ],
 "id": "overlay_2E548BF4_3D79_1E18_41B0_9AD39DF7EDE7",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.showPopupPanoramaOverlay(this.popup_314B3CA5_3EDA_AA7F_41B7_EE03DF934DBA, {'pressedIconColor':'#888888','paddingTop':5,'rollOverBackgroundOpacity':0.3,'pressedBorderSize':0,'rollOverIconHeight':20,'backgroundOpacity':0.3,'iconHeight':20,'paddingBottom':5,'rollOverBorderSize':0,'backgroundColorDirection':'vertical','pressedBackgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconLineWidth':5,'iconColor':'#000000','iconWidth':20,'rollOverBackgroundColorDirection':'vertical','pressedIconLineWidth':5,'pressedBackgroundColorDirection':'vertical','iconLineWidth':5,'paddingLeft':5,'borderSize':0,'rollOverIconColor':'#666666','pressedIconHeight':20,'rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'rollOverBorderColor':'#000000','rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBackgroundOpacity':0.3,'borderColor':'#000000','paddingRight':5,'rollOverIconWidth':20,'backgroundColorRatios':[0,0.09803921568627451,1],'pressedIconWidth':20,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBorderColor':'#000000'}, null, null, null, null, this.audio_31674C12_3ED9_AA55_4197_B53A2CA9CBD2, true)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D665882_3DE7_1AF9_41BC_B16CDB52FB50",
   "yaw": -123.25,
   "pitch": -5.73,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 3.44
  }
 ],
 "data": {
  "label": "Info 02"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 3.44,
   "yaw": -123.25,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_313846DD_3A60_5369_41A7_DDA3DD5AAE59_0_HS_3_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -5.73
  }
 ],
 "id": "overlay_2E68319E_3D7F_0A08_4151_FCBEFD9D288D",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.showPopupPanoramaOverlay(this.popup_2F77940A_3ED9_BA34_41CC_8F19F2BDA7A3, {'pressedIconColor':'#888888','paddingTop':5,'rollOverBackgroundOpacity':0.3,'pressedBorderSize':0,'rollOverIconHeight':20,'backgroundOpacity':0.3,'iconHeight':20,'paddingBottom':5,'rollOverBorderSize':0,'backgroundColorDirection':'vertical','pressedBackgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconLineWidth':5,'iconColor':'#000000','iconWidth':20,'rollOverBackgroundColorDirection':'vertical','pressedIconLineWidth':5,'pressedBackgroundColorDirection':'vertical','iconLineWidth':5,'paddingLeft':5,'borderSize':0,'rollOverIconColor':'#666666','pressedIconHeight':20,'rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'rollOverBorderColor':'#000000','rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBackgroundOpacity':0.3,'borderColor':'#000000','paddingRight':5,'rollOverIconWidth':20,'backgroundColorRatios':[0,0.09803921568627451,1],'pressedIconWidth':20,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBorderColor':'#000000'}, null, null, null, null, this.audio_31771C79_3EDE_EAD4_41B9_426C83D37781, true)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_2D313D27_3F6B_5D8D_41C1_EBF91C3FB1C3",
   "yaw": -169.31,
   "pitch": -0.96,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 3.46
  }
 ],
 "data": {
  "label": "Info 02"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 3.46,
   "yaw": -169.31,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_313846DD_3A60_5369_41A7_DDA3DD5AAE59_0_HS_4_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -0.96
  }
 ],
 "id": "overlay_2EDAC036_3D6B_0A19_41CE_01C225C1512E",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.showPopupPanoramaOverlay(this.popup_78CC59EA_3D5B_1A08_419D_9B1926282CF0, {'pressedIconColor':'#888888','paddingTop':5,'rollOverBackgroundOpacity':0.3,'pressedBorderSize':0,'rollOverIconHeight':20,'backgroundOpacity':0.3,'iconHeight':20,'paddingBottom':5,'rollOverBorderSize':0,'backgroundColorDirection':'vertical','pressedBackgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconLineWidth':5,'iconColor':'#000000','iconWidth':20,'rollOverBackgroundColorDirection':'vertical','pressedIconLineWidth':5,'pressedBackgroundColorDirection':'vertical','iconLineWidth':5,'paddingLeft':5,'borderSize':0,'rollOverIconColor':'#666666','pressedIconHeight':20,'rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'rollOverBorderColor':'#000000','rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBackgroundOpacity':0.3,'borderColor':'#000000','paddingRight':5,'rollOverIconWidth':20,'backgroundColorRatios':[0,0.09803921568627451,1],'pressedIconWidth':20,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBorderColor':'#000000'}, null, null, null, null, this.audio_01516C96_3D59_3A19_41B1_C8568AF31169, true)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_2D22C0E9_3E2C_183C_41CE_808C201A239D",
   "yaw": 48.9,
   "pitch": 10.79,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 10.11
  }
 ],
 "data": {
  "label": "Info 02"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 10.11,
   "yaw": 48.9,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_313846DD_3A60_5369_41A7_DDA3DD5AAE59_0_HS_5_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": 10.79
  }
 ],
 "id": "overlay_7914A3A7_3D5B_0E07_41CC_5B4D2E2D07CA",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_30101FD7_3A60_3179_41C3_113097DF0D20, this.camera_55599CBE_4377_82FE_41C1_9CB30078D138); this.mainPlayList.set('selectedIndex', 12)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D5E3896_3DE7_1A19_41C7_7822B2F8D17A",
   "yaw": 83.94,
   "pitch": -10.69,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 18.55
  }
 ],
 "data": {
  "label": "Arrow 01b"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 18.55,
   "yaw": 83.94,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_301A8930_3A60_3137_41CA_2A8C0FAC632E_0_HS_0_0_0_map.gif",
      "width": 29,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -10.69
  }
 ],
 "id": "overlay_0E51B723_3DF8_F63F_41A1_5D106EF68631",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.showPopupPanoramaOverlay(this.popup_51941F5D_435F_9FBD_41C7_5787A786222E, {'pressedIconColor':'#888888','paddingTop':5,'rollOverBackgroundOpacity':0.3,'pressedBorderSize':0,'rollOverIconHeight':20,'backgroundOpacity':0.3,'iconHeight':20,'paddingBottom':5,'rollOverBorderSize':0,'backgroundColorDirection':'vertical','pressedBackgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconLineWidth':5,'iconColor':'#000000','iconWidth':20,'rollOverBackgroundColorDirection':'vertical','pressedIconLineWidth':5,'pressedBackgroundColorDirection':'vertical','iconLineWidth':5,'paddingLeft':5,'borderSize':0,'rollOverIconColor':'#666666','pressedIconHeight':20,'rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'rollOverBorderColor':'#000000','rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBackgroundOpacity':0.3,'borderColor':'#000000','paddingRight':5,'rollOverIconWidth':20,'backgroundColorRatios':[0,0.09803921568627451,1],'pressedIconWidth':20,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBorderColor':'#000000'}, null, null, null, null, this.audio_522888FD_435F_827D_41BC_DB695BF96D37, true)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D5F9896_3DE7_1A19_41CE_6865D37AF7A2",
   "yaw": 3.67,
   "pitch": -8.22,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 10.19
  }
 ],
 "data": {
  "label": "Info 02"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 10.19,
   "yaw": 3.67,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_301A8930_3A60_3137_41CA_2A8C0FAC632E_0_HS_1_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -8.22
  }
 ],
 "id": "overlay_09BDDA15_3DFB_3E1B_41CA_01840242B056",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_303941AF_3A60_5129_41CA_81B38E2078FF, this.camera_55404CB5_4377_828D_41CE_509ECCF039AF); this.mainPlayList.set('selectedIndex', 17)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D5F5896_3DE7_1A19_41B4_A009E2881D48",
   "yaw": -79.72,
   "pitch": -11.99,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "hfov": 16.78
  }
 ],
 "data": {
  "label": "Arrow 02b Right-Up"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 16.78,
   "yaw": -79.72,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_301A8930_3A60_3137_41CA_2A8C0FAC632E_0_HS_2_0_0_map.gif",
      "width": 26,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -11.99
  }
 ],
 "id": "overlay_09BA589B_3DF9_1A08_41BA_64D6396FB42C",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_301AE895_3A61_DFF9_41AB_6A71B83D509D, this.camera_55282CD7_4377_828D_41C9_BEDF0964CD51); this.mainPlayList.set('selectedIndex', 32)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D586896_3DE7_1A19_41C5_620ECE6B5F09",
   "yaw": -73.68,
   "pitch": -10.42,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "hfov": 16.88
  }
 ],
 "data": {
  "label": "Arrow 02b Right-Up"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 16.88,
   "yaw": -73.68,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303B1AF5_3A63_D339_41C2_0BC19F4940EE_0_HS_0_0_0_map.gif",
      "width": 26,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -10.42
  }
 ],
 "id": "overlay_11E799AE_3DD9_1A09_41C4_C823555C6AE1",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.showPopupPanoramaOverlay(this.popup_51FED507_435D_838E_41B1_028010961E88, {'pressedIconColor':'#888888','paddingTop':5,'rollOverBackgroundOpacity':0.3,'pressedBorderSize':0,'rollOverIconHeight':20,'backgroundOpacity':0.3,'iconHeight':20,'paddingBottom':5,'rollOverBorderSize':0,'backgroundColorDirection':'vertical','pressedBackgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconLineWidth':5,'iconColor':'#000000','iconWidth':20,'rollOverBackgroundColorDirection':'vertical','pressedIconLineWidth':5,'pressedBackgroundColorDirection':'vertical','iconLineWidth':5,'paddingLeft':5,'borderSize':0,'rollOverIconColor':'#666666','pressedIconHeight':20,'rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'rollOverBorderColor':'#000000','rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBackgroundOpacity':0.3,'borderColor':'#000000','paddingRight':5,'rollOverIconWidth':20,'backgroundColorRatios':[0,0.09803921568627451,1],'pressedIconWidth':20,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBorderColor':'#000000'}, null, null, null, null, this.audio_52623F64_435C_BF83_41A7_1F212586D625, true)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D59E896_3DE7_1A19_41C4_252205055373",
   "yaw": 0.31,
   "pitch": 2.76,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 10.28
  }
 ],
 "data": {
  "label": "Info 02"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 10.28,
   "yaw": 0.31,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303B1AF5_3A63_D339_41C2_0BC19F4940EE_0_HS_1_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": 2.76
  }
 ],
 "id": "overlay_174F4770_3DDF_3619_4196_18D3D5F4DC12",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_30136B27_3A60_32D9_41C4_E3B499C62CEF, this.camera_5B5F9A79_4377_8185_41BD_D2458A3DF128); this.mainPlayList.set('selectedIndex', 16)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D40289E_3DE7_1A09_41CE_9B3907EAE90E",
   "yaw": 77.83,
   "pitch": -17.62,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 17.99
  }
 ],
 "data": {
  "label": "Arrow 01b"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 17.99,
   "yaw": 77.83,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30141129_3A60_5129_41A5_AA0A00CC4580_0_HS_0_0_0_map.gif",
      "width": 29,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -17.62
  }
 ],
 "id": "overlay_094F96F1_3DFB_361B_41BB_0D1A098F45CB",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_30369998_3A61_D1F7_41C4_CF8E47ED4B09, this.camera_5B4E6A71_4377_8185_41B7_99BFE0D2721B); this.mainPlayList.set('selectedIndex', 10)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D5F78A0_3DE7_1A39_41B1_67D7AA8F9083",
   "yaw": -94.72,
   "pitch": -8.97,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 18.64
  }
 ],
 "data": {
  "label": "Arrow 01b"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 18.64,
   "yaw": -94.72,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30141129_3A60_5129_41A5_AA0A00CC4580_0_HS_1_0_0_map.gif",
      "width": 29,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -8.97
  }
 ],
 "id": "overlay_0890D932_3DF9_3A18_41CA_CF32786A9ADE",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.showPopupPanoramaOverlay(this.popup_2C1A560E_3F67_CF9F_41C1_494AF35074B6, {'pressedIconColor':'#888888','paddingTop':5,'rollOverBackgroundOpacity':0.3,'pressedBorderSize':0,'rollOverIconHeight':20,'backgroundOpacity':0.3,'iconHeight':20,'paddingBottom':5,'rollOverBorderSize':0,'backgroundColorDirection':'vertical','pressedBackgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconLineWidth':5,'iconColor':'#000000','iconWidth':20,'rollOverBackgroundColorDirection':'vertical','pressedIconLineWidth':5,'pressedBackgroundColorDirection':'vertical','iconLineWidth':5,'paddingLeft':5,'borderSize':0,'rollOverIconColor':'#666666','pressedIconHeight':20,'rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'rollOverBorderColor':'#000000','rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBackgroundOpacity':0.3,'borderColor':'#000000','paddingRight':5,'rollOverIconWidth':20,'backgroundColorRatios':[0,0.09803921568627451,1],'pressedIconWidth':20,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBorderColor':'#000000'}, null, null, null, null, this.audio_2FE8ED82_3D69_3AF9_41B9_F40514110021, true)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_2D0D6D27_3F6B_5D8D_41C8_05D2E386713C",
   "yaw": -0.24,
   "pitch": 0.36,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 10.3
  }
 ],
 "data": {
  "label": "Info 02"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 10.3,
   "yaw": -0.24,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30141129_3A60_5129_41A5_AA0A00CC4580_0_HS_2_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": 0.36
  }
 ],
 "id": "overlay_2EF527DB_3F20_31F3_41B0_6265BAA5BB3D",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_30156DC3_3A60_7159_41B2_BF1DCD2620F3, this.camera_553D6CEF_4377_829D_4197_A1CC9A6AF345); this.mainPlayList.set('selectedIndex', 26)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D6FB88F_3DE7_1A08_41B6_6403762CB198",
   "yaw": 98.22,
   "pitch": -11.65,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 18.49
  }
 ],
 "data": {
  "label": "Arrow 01b"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 18.49,
   "yaw": 98.22,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3036D19A_3A60_31EB_41C7_382462CAA6D0_0_HS_0_0_0_map.gif",
      "width": 29,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -11.65
  }
 ],
 "id": "overlay_23FDBD4C_3DAB_1A08_41CD_383AB7660B2D",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_30369998_3A61_D1F7_41C4_CF8E47ED4B09, this.camera_5536DCF9_4377_8282_41C6_A761DD77555F); this.mainPlayList.set('selectedIndex', 10)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D6F188F_3DE7_1A08_417C_5ED46A9576E5",
   "yaw": -90.6,
   "pitch": -17.49,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 18
  }
 ],
 "data": {
  "label": "Arrow 01b"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 18,
   "yaw": -90.6,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3036D19A_3A60_31EB_41C7_382462CAA6D0_0_HS_1_0_0_map.gif",
      "width": 29,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -17.49
  }
 ],
 "id": "overlay_23B47091_3DA9_0A1B_4177_9E4A0BE1E9B5",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.showPopupPanoramaOverlay(this.popup_30069EB0_3F07_8DCA_41C5_E0DBB1852040, {'pressedIconColor':'#888888','paddingTop':5,'rollOverBackgroundOpacity':0.3,'pressedBorderSize':0,'rollOverIconHeight':20,'backgroundOpacity':0.3,'iconHeight':20,'paddingBottom':5,'rollOverBorderSize':0,'backgroundColorDirection':'vertical','pressedBackgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconLineWidth':5,'iconColor':'#000000','iconWidth':20,'rollOverBackgroundColorDirection':'vertical','pressedIconLineWidth':5,'pressedBackgroundColorDirection':'vertical','iconLineWidth':5,'paddingLeft':5,'borderSize':0,'rollOverIconColor':'#666666','pressedIconHeight':20,'rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'rollOverBorderColor':'#000000','rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBackgroundOpacity':0.3,'borderColor':'#000000','paddingRight':5,'rollOverIconWidth':20,'backgroundColorRatios':[0,0.09803921568627451,1],'pressedIconWidth':20,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBorderColor':'#000000'}, null, null, null, null, this.audio_31D8C2CA_3F06_955F_41C2_D6375FAD934A, true)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_2D3F4D27_3F6B_5D8D_41CA_FD6B4995F00A",
   "yaw": 5.94,
   "pitch": -23.8,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 9.42
  }
 ],
 "data": {
  "label": "Info 02"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 9.42,
   "yaw": 5.94,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3036D19A_3A60_31EB_41C7_382462CAA6D0_0_HS_2_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -23.8
  }
 ],
 "id": "overlay_1D1EF280_3DB9_0EF8_41C7_1EB20AB30B7C",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_301A1AE5_3A60_3359_419A_2BB1EA00ADA6, this.camera_54B5BA4A_4377_8187_4180_F7EAB83DB5B3); this.mainPlayList.set('selectedIndex', 28)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D67E882_3DE7_1AF9_41CE_C145123E8C96",
   "yaw": 31.85,
   "pitch": -10.35,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 18.57
  }
 ],
 "data": {
  "label": "Arrow 01b"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 18.57,
   "yaw": 31.85,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3018EDA0_3A60_51D8_41C5_079B6892BF39_0_HS_0_0_0_map.gif",
      "width": 29,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -10.35
  }
 ],
 "id": "overlay_29072840_3D69_1A79_41B9_5849E5BC3A88",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_30133E48_3A60_3357_41CC_0EF7B37DF252, this.camera_54A54A3F_4377_81FE_418E_036100150572); this.mainPlayList.set('selectedIndex', 4)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D675882_3DE7_1AF9_41CA_155C8252D133",
   "yaw": -83.94,
   "pitch": -10.48,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 18.56
  }
 ],
 "data": {
  "label": "Arrow 01b"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 18.56,
   "yaw": -83.94,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3018EDA0_3A60_51D8_41C5_079B6892BF39_0_HS_1_0_0_map.gif",
      "width": 29,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -10.48
  }
 ],
 "id": "overlay_2B42B6E6_3D67_7638_41CD_D4FCA181A1F4",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.showPopupPanoramaOverlay(this.popup_31CF85B0_3EF2_9479_41C9_B2D1A357E64C, {'pressedIconColor':'#888888','paddingTop':5,'rollOverBackgroundOpacity':0.3,'pressedBorderSize':0,'rollOverIconHeight':20,'backgroundOpacity':0.3,'iconHeight':20,'paddingBottom':5,'rollOverBorderSize':0,'backgroundColorDirection':'vertical','pressedBackgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconLineWidth':5,'iconColor':'#000000','iconWidth':20,'rollOverBackgroundColorDirection':'vertical','pressedIconLineWidth':5,'pressedBackgroundColorDirection':'vertical','iconLineWidth':5,'paddingLeft':5,'borderSize':0,'rollOverIconColor':'#666666','pressedIconHeight':20,'rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'rollOverBorderColor':'#000000','rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBackgroundOpacity':0.3,'borderColor':'#000000','paddingRight':5,'rollOverIconWidth':20,'backgroundColorRatios':[0,0.09803921568627451,1],'pressedIconWidth':20,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBorderColor':'#000000'}, null, null, null, null, this.audio_31944733_3EF2_947F_41C8_A44EF4EBBF06, true)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_2D37AD27_3F6B_5D8D_41C9_B467E0C12C66",
   "yaw": -11.84,
   "pitch": 4.48,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 10.26
  }
 ],
 "data": {
  "label": "Info 02"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 10.26,
   "yaw": -11.84,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3018EDA0_3A60_51D8_41C5_079B6892BF39_0_HS_2_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": 4.48
  }
 ],
 "id": "overlay_31E9208B_3EDF_BA34_419D_AAF3D9D5E342",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.showPopupPanoramaOverlay(this.popup_523E1283_434B_8685_41C0_3D3A5CC56FAC, {'pressedIconColor':'#888888','paddingTop':5,'rollOverBackgroundOpacity':0.3,'pressedBorderSize':0,'rollOverIconHeight':20,'backgroundOpacity':0.3,'iconHeight':20,'paddingBottom':5,'rollOverBorderSize':0,'backgroundColorDirection':'vertical','pressedBackgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconLineWidth':5,'iconColor':'#000000','iconWidth':20,'rollOverBackgroundColorDirection':'vertical','pressedIconLineWidth':5,'pressedBackgroundColorDirection':'vertical','iconLineWidth':5,'paddingLeft':5,'borderSize':0,'rollOverIconColor':'#666666','pressedIconHeight':20,'rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'rollOverBorderColor':'#000000','rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBackgroundOpacity':0.3,'borderColor':'#000000','paddingRight':5,'rollOverIconWidth':20,'backgroundColorRatios':[0,0.09803921568627451,1],'pressedIconWidth':20,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBorderColor':'#000000'}, null, null, null, null, this.audio_4CBB5F2C_4354_9F83_41B2_BB68233BEE61, true)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D52F88F_3DE7_1A08_41BA_2D73C04132E3",
   "yaw": -50.84,
   "pitch": -7.11,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 3.43
  }
 ],
 "data": {
  "label": "Info 02"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 3.43,
   "yaw": -50.84,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303941AF_3A60_5129_41CA_81B38E2078FF_0_HS_0_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -7.11
  }
 ],
 "id": "overlay_1E3EC84B_3DB9_1A0F_41C4_DBDB8620EBAA",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_30132375_3A61_F139_419A_F9097618189F, this.camera_5AF81BB9_4377_8685_41A8_7597C63A44C3); this.mainPlayList.set('selectedIndex', 11)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D50288F_3DE7_1A08_41C1_35295A3D625C",
   "yaw": 89.98,
   "pitch": -12.89,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 18.4
  }
 ],
 "data": {
  "label": "Arrow 01b"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 18.4,
   "yaw": 89.98,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303941AF_3A60_5129_41CA_81B38E2078FF_0_HS_1_0_0_map.gif",
      "width": 29,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -12.89
  }
 ],
 "id": "overlay_1EFD1457_3DB9_0A07_41BC_7B94560CACEE",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_301A8930_3A60_3137_41CA_2A8C0FAC632E, this.camera_5AF63BC2_4377_8686_41C6_2B2DDDB0421F); this.mainPlayList.set('selectedIndex', 31)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D51E88F_3DE7_1A08_41C0_0FC4818F016F",
   "yaw": -101.96,
   "pitch": -12.34,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "hfov": 16.76
  }
 ],
 "data": {
  "label": "Arrow 02b Left-Up"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 16.76,
   "yaw": -101.96,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303941AF_3A60_5129_41CA_81B38E2078FF_0_HS_2_0_0_map.gif",
      "width": 26,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -12.34
  }
 ],
 "id": "overlay_1E8C8C4D_3DA7_3A0B_41C9_4D21D3C27827",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_30132375_3A61_F139_419A_F9097618189F, this.camera_5A41AB6C_4377_8783_41AE_23C90E9CBA32); this.mainPlayList.set('selectedIndex', 11)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D40C896_3DE7_1A19_41AF_A04C5A1CF137",
   "yaw": -81.4,
   "pitch": -10.14,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 18.58
  }
 ],
 "data": {
  "label": "Arrow 01b"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 18.58,
   "yaw": -81.4,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_301AE895_3A61_DFF9_41AB_6A71B83D509D_0_HS_0_0_0_map.gif",
      "width": 29,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -10.14
  }
 ],
 "id": "overlay_0E60A443_3DF9_0A7F_41C9_2CE78B44ABA4",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_303B1AF5_3A63_D339_41C2_0BC19F4940EE, this.camera_5A5FAB7E_4377_867E_41CB_726BF8FB465F); this.mainPlayList.set('selectedIndex', 24)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D409896_3DE7_1A19_41CE_4CF017060295",
   "yaw": 98.63,
   "pitch": -8.7,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 18.66
  }
 ],
 "data": {
  "label": "Arrow 01b"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 18.66,
   "yaw": 98.63,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_301AE895_3A61_DFF9_41AB_6A71B83D509D_0_HS_1_0_0_map.gif",
      "width": 29,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -8.7
  }
 ],
 "id": "overlay_098512C2_3DFF_0E79_41C9_7AA4A5CF13CD",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.showPopupPanoramaOverlay(this.popup_52333124_435C_8382_41B5_7F4D7489CFA9, {'pressedIconColor':'#888888','paddingTop':5,'rollOverBackgroundOpacity':0.3,'pressedBorderSize':0,'rollOverIconHeight':20,'backgroundOpacity':0.3,'iconHeight':20,'paddingBottom':5,'rollOverBorderSize':0,'backgroundColorDirection':'vertical','pressedBackgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconLineWidth':5,'iconColor':'#000000','iconWidth':20,'rollOverBackgroundColorDirection':'vertical','pressedIconLineWidth':5,'pressedBackgroundColorDirection':'vertical','iconLineWidth':5,'paddingLeft':5,'borderSize':0,'rollOverIconColor':'#666666','pressedIconHeight':20,'rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'rollOverBorderColor':'#000000','rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBackgroundOpacity':0.3,'borderColor':'#000000','paddingRight':5,'rollOverIconWidth':20,'backgroundColorRatios':[0,0.09803921568627451,1],'pressedIconWidth':20,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBorderColor':'#000000'}, null, null, null, null, this.audio_52F3CB26_435D_878F_41B1_401A1B8D6FB1, true)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D400896_3DE7_1A19_41CD_50B3806143CE",
   "yaw": 8.27,
   "pitch": -8.22,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 10.19
  }
 ],
 "data": {
  "label": "Info 02"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 10.19,
   "yaw": 8.27,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_301AE895_3A61_DFF9_41AB_6A71B83D509D_0_HS_2_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -8.22
  }
 ],
 "id": "overlay_09ECEFE3_3DF9_F63F_41B4_0B35F4700288",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_3019B165_3A60_5159_41CB_87912C61EBBF, this.camera_541ADA11_4377_8185_41C6_125D99444C0F); this.mainPlayList.set('selectedIndex', 21)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D5A4896_3DE7_1A19_41CE_AA9BC8EF1163",
   "yaw": 57.31,
   "pitch": -15.91,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 18.15
  }
 ],
 "data": {
  "label": "Arrow 01b"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 18.15,
   "yaw": 57.31,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303B0C8C_3A60_57EF_41C6_2BE1FA3875D0_0_HS_0_0_0_map.gif",
      "width": 29,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -15.91
  }
 ],
 "id": "overlay_12692028_3DE9_0A08_41B6_FD699A18FDEB",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_30369998_3A61_D1F7_41C4_CF8E47ED4B09, this.camera_54E81A19_4377_8182_417D_1FFB5DF91D9E); this.mainPlayList.set('selectedIndex', 10)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D5A2896_3DE7_1A19_41C2_329B5DFF6D15",
   "yaw": -134.73,
   "pitch": -13.23,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 18.37
  }
 ],
 "data": {
  "label": "Arrow 01b"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 18.37,
   "yaw": -134.73,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303B0C8C_3A60_57EF_41C6_2BE1FA3875D0_0_HS_1_0_0_map.gif",
      "width": 29,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -13.23
  }
 ],
 "id": "overlay_0E78DDEF_3DE9_1A08_41C5_C2553522DED3",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.showPopupPanoramaOverlay(this.popup_2F475104_3F20_0E56_41B4_B636E4F602EE, {'pressedIconColor':'#888888','paddingTop':5,'rollOverBackgroundOpacity':0.3,'pressedBorderSize':0,'rollOverIconHeight':20,'backgroundOpacity':0.3,'iconHeight':20,'paddingBottom':5,'rollOverBorderSize':0,'backgroundColorDirection':'vertical','pressedBackgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconLineWidth':5,'iconColor':'#000000','iconWidth':20,'rollOverBackgroundColorDirection':'vertical','pressedIconLineWidth':5,'pressedBackgroundColorDirection':'vertical','iconLineWidth':5,'paddingLeft':5,'borderSize':0,'rollOverIconColor':'#666666','pressedIconHeight':20,'rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'rollOverBorderColor':'#000000','rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBackgroundOpacity':0.3,'borderColor':'#000000','paddingRight':5,'rollOverIconWidth':20,'backgroundColorRatios':[0,0.09803921568627451,1],'pressedIconWidth':20,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBorderColor':'#000000'}, null, null, null, null, this.audio_2F5A7DDC_3F27_F1F5_41CC_E41D794705F5, true)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D5BF896_3DE7_1A19_41CC_7B01D9E3C8BC",
   "yaw": -4.91,
   "pitch": 8.87,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 10.17
  }
 ],
 "data": {
  "label": "Info 02"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 10.17,
   "yaw": -4.91,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303B0C8C_3A60_57EF_41C6_2BE1FA3875D0_0_HS_2_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": 8.87
  }
 ],
 "id": "overlay_0CD58D34_3DE8_FA19_41A9_91E104568028",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_30193569_3A60_D129_41B1_6F9F5878D1DE, this.camera_543F89FF_4377_827D_41A9_C88E374B11FB); this.mainPlayList.set('selectedIndex', 3)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D649882_3DE7_1AF9_41A5_0028A32C1EE4",
   "yaw": -94.44,
   "pitch": -14.81,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 18.25
  }
 ],
 "data": {
  "label": "Arrow 01b"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 18.25,
   "yaw": -94.44,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30133E48_3A60_3357_41CC_0EF7B37DF252_0_HS_0_0_0_map.gif",
      "width": 29,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -14.81
  }
 ],
 "id": "overlay_2DD78502_3D6B_0BF9_41B0_7B30D1386F6E",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_3018EDA0_3A60_51D8_41C5_079B6892BF39, this.camera_540D9A07_4377_818D_41BA_3BE5E96E6BC2); this.mainPlayList.set('selectedIndex', 6)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D647882_3DE7_1AF9_41BB_A4648DF02F29",
   "yaw": 79.82,
   "pitch": -11.99,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 18.46
  }
 ],
 "data": {
  "label": "Arrow 01b"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 18.46,
   "yaw": 79.82,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30133E48_3A60_3357_41CC_0EF7B37DF252_0_HS_1_0_0_map.gif",
      "width": 29,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -11.99
  }
 ],
 "id": "overlay_2C0AE4C5_3D6B_0A7B_41AB_EDF93273AD39",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.showPopupPanoramaOverlay(this.popup_29D2331B_3D6B_0E0F_41CD_70A13E3ABC8C, {'pressedIconColor':'#888888','paddingTop':5,'rollOverBackgroundOpacity':0.3,'pressedBorderSize':0,'rollOverIconHeight':20,'backgroundOpacity':0.3,'iconHeight':20,'paddingBottom':5,'rollOverBorderSize':0,'backgroundColorDirection':'vertical','pressedBackgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconLineWidth':5,'iconColor':'#000000','iconWidth':20,'rollOverBackgroundColorDirection':'vertical','pressedIconLineWidth':5,'pressedBackgroundColorDirection':'vertical','iconLineWidth':5,'paddingLeft':5,'borderSize':0,'rollOverIconColor':'#666666','pressedIconHeight':20,'rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'rollOverBorderColor':'#000000','rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBackgroundOpacity':0.3,'borderColor':'#000000','paddingRight':5,'rollOverIconWidth':20,'backgroundColorRatios':[0,0.09803921568627451,1],'pressedIconWidth':20,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBorderColor':'#000000'}, null, null, null, null, this.audio_2CB82287_3D79_0E07_41BD_E153EEB2ED34, true)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D643882_3DE7_1AF9_41C0_11614B8C5BDD",
   "yaw": -6.62,
   "pitch": -4.03,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 10.27
  }
 ],
 "data": {
  "label": "Info 02"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 10.27,
   "yaw": -6.62,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30133E48_3A60_3357_41CC_0EF7B37DF252_0_HS_2_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -4.03
  }
 ],
 "id": "overlay_2CAC4B96_3D69_1E19_4142_CDF3930F1D96",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.showPopupPanoramaOverlay(this.popup_30B01372_3EEE_8CF9_419B_CD6DBD14BEC2, {'pressedIconColor':'#888888','paddingTop':5,'rollOverBackgroundOpacity':0.3,'pressedBorderSize':0,'rollOverIconHeight':20,'backgroundOpacity':0.3,'iconHeight':20,'paddingBottom':5,'rollOverBorderSize':0,'backgroundColorDirection':'vertical','pressedBackgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconLineWidth':5,'iconColor':'#000000','iconWidth':20,'rollOverBackgroundColorDirection':'vertical','pressedIconLineWidth':5,'pressedBackgroundColorDirection':'vertical','iconLineWidth':5,'paddingLeft':5,'borderSize':0,'rollOverIconColor':'#666666','pressedIconHeight':20,'rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'rollOverBorderColor':'#000000','rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBackgroundOpacity':0.3,'borderColor':'#000000','paddingRight':5,'rollOverIconWidth':20,'backgroundColorRatios':[0,0.09803921568627451,1],'pressedIconWidth':20,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBorderColor':'#000000'}, null, null, null, null, this.audio_315FC31E_3EF2_8C26_41CD_0D00FDE4A3A9, true)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_2D32ED27_3F6B_5D8D_41B4_2D154BBFE1E6",
   "yaw": 119.33,
   "pitch": 4.82,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 10.26
  }
 ],
 "data": {
  "label": "Info 02"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 10.26,
   "yaw": 119.33,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30133E48_3A60_3357_41CC_0EF7B37DF252_0_HS_3_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": 4.82
  }
 ],
 "id": "overlay_30DDFF38_3EEE_9469_4178_CA8A6D072148",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "id": "IconButton_2CBA5E3B_3F7D_3F86_41C2_946F174C64DA",
 "backgroundOpacity": 0,
 "width": 40,
 "paddingBottom": 0,
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverIconURL": "skin/IconButton_2CBA5E3B_3F7D_3F86_41C2_946F174C64DA_rollover.png",
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 0,
 "propagateClick": false,
 "minWidth": 0,
 "mode": "toggle",
 "height": 40,
 "horizontalAlign": "center",
 "pressedIconURL": "skin/IconButton_2CBA5E3B_3F7D_3F86_41C2_946F174C64DA_pressed.png",
 "transparencyActive": false,
 "paddingTop": 0,
 "class": "IconButton",
 "shadow": false,
 "iconURL": "skin/IconButton_2CBA5E3B_3F7D_3F86_41C2_946F174C64DA.png",
 "cursor": "hand",
 "data": {
  "name": "Button46347"
 }
},
{
 "id": "IconButton_2CBABE3B_3F7D_3F86_41C9_05E326586E36",
 "backgroundOpacity": 0,
 "width": 40,
 "paddingBottom": 0,
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverIconURL": "skin/IconButton_2CBABE3B_3F7D_3F86_41C9_05E326586E36_rollover.png",
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 0,
 "propagateClick": false,
 "minWidth": 0,
 "mode": "push",
 "height": 40,
 "horizontalAlign": "center",
 "pressedIconURL": "skin/IconButton_2CBABE3B_3F7D_3F86_41C9_05E326586E36_pressed.png",
 "transparencyActive": false,
 "paddingTop": 0,
 "class": "IconButton",
 "shadow": false,
 "iconURL": "skin/IconButton_2CBABE3B_3F7D_3F86_41C9_05E326586E36.png",
 "cursor": "hand",
 "data": {
  "name": "Button46342"
 }
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_303924C2_3A60_375B_41C2_466A9C01AFEB, this.camera_5B829B29_4377_8785_41C1_EA5E0354E605); this.mainPlayList.set('selectedIndex', 18)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_55D8D9BA_4377_8287_41CA_3948557E7024",
   "yaw": -42.31,
   "pitch": -15.01,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "hfov": 16.57
  }
 ],
 "data": {
  "label": "Arrow 02b Left-Up"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 16.57,
   "yaw": -42.31,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3036FDB9_3A61_F129_41BE_AA107B11A049_0_HS_0_0_0_map.gif",
      "width": 26,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -15.01
  }
 ],
 "id": "overlay_26B9BC9A_3DAB_1A08_41B1_A9950B99450F",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_3011E7B9_3A61_D129_41C9_32DDEDC460E4, this.camera_5B934B3E_4377_87FF_41C6_48E5FD094655); this.mainPlayList.set('selectedIndex', 14)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_55D819BA_4377_8287_41C7_B884F6F289AF",
   "yaw": 27.28,
   "pitch": -16.73,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "hfov": 16.43
  }
 ],
 "data": {
  "label": "Arrow 02b Right-Up"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 16.43,
   "yaw": 27.28,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3036FDB9_3A61_F129_41BE_AA107B11A049_0_HS_1_0_0_map.gif",
      "width": 26,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -16.73
  }
 ],
 "id": "overlay_210C3F1C_3DA9_1609_41C0_3EE32291D34E",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_30136B27_3A60_32D9_41C4_E3B499C62CEF, this.camera_5A609B4B_4377_8786_41B3_AC51C50D8999); this.mainPlayList.set('selectedIndex', 16)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7DF69D42_3DE9_FA79_41C2_CC98473D8C8E",
   "yaw": -173.89,
   "pitch": -8.43,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "hfov": 16.97
  }
 ],
 "data": {
  "label": "Arrow 02b Left-Up"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 16.97,
   "yaw": -173.89,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3036FDB9_3A61_F129_41BE_AA107B11A049_0_HS_2_0_0_map.gif",
      "width": 26,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -8.43
  }
 ],
 "id": "overlay_107B22A8_3DDB_0E09_41C3_0B74E4404A84",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_30E67D7E_3A60_312B_41C8_4684C9090882, this.camera_5BB56B1F_4377_87BD_41BA_261023DCEA38); this.mainPlayList.set('selectedIndex', 25)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7DF53D42_3DE9_FA79_41C0_FA5C5804B4FC",
   "yaw": -113.01,
   "pitch": -7.05,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "hfov": 17.03
  }
 ],
 "data": {
  "label": "Arrow 02b Right-Up"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 17.03,
   "yaw": -113.01,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3036FDB9_3A61_F129_41BE_AA107B11A049_0_HS_3_0_0_map.gif",
      "width": 26,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -7.05
  }
 ],
 "id": "overlay_11C72072_3DDB_0A19_41CC_C362CEE3E99A",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_303941AF_3A60_5129_41CA_81B38E2078FF, this.camera_54F8BA21_4377_8185_41BD_C84F04B0BEC3); this.mainPlayList.set('selectedIndex', 17)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D88BD42_3DE9_FA79_41C5_F07C291DDE8E",
   "yaw": -22.65,
   "pitch": -6.71,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 18.75
  }
 ],
 "data": {
  "label": "Arrow 01b"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 18.75,
   "yaw": -22.65,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30132375_3A61_F139_419A_F9097618189F_0_HS_0_0_0_map.gif",
      "width": 29,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -6.71
  }
 ],
 "id": "overlay_247F1D04_3DA7_3BF9_41A0_5BF90E11C3CB",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_301AE895_3A61_DFF9_41AB_6A71B83D509D, this.camera_54C75A2F_4377_819D_41C1_173C6D1DBE64); this.mainPlayList.set('selectedIndex', 32)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7DF76D42_3DE9_FA79_41CA_C846582ED529",
   "yaw": 33.87,
   "pitch": -9.73,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "hfov": 16.91
  }
 ],
 "data": {
  "label": "Arrow 02b Right-Up"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 16.91,
   "yaw": 33.87,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30132375_3A61_F139_419A_F9097618189F_0_HS_1_0_0_map.gif",
      "width": 26,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -9.73
  }
 ],
 "id": "overlay_24681C3C_3DA9_1A08_419C_AD952344294F",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_3004D1FB_3A60_5129_419B_DFA67A89D712, this.camera_54C95A29_4377_8185_41C6_56941381A64C); this.mainPlayList.set('selectedIndex', 7)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7DF7CD42_3DE9_FA79_41A4_CE77B240830B",
   "yaw": 154.91,
   "pitch": -6.85,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 18.74
  }
 ],
 "data": {
  "label": "Arrow 01b"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 18.74,
   "yaw": 154.91,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30132375_3A61_F139_419A_F9097618189F_0_HS_2_0_0_map.gif",
      "width": 29,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -6.85
  }
 ],
 "id": "overlay_26983157_3DA9_0A07_41C6_E767B9302936",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_303B0C8C_3A60_57EF_41C6_2BE1FA3875D0, this.camera_5552DCCE_4377_829F_41CE_FFE747AD636A); this.mainPlayList.set('selectedIndex', 27)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D55888F_3DE7_1A08_41BD_5C17634AABB4",
   "yaw": 32.67,
   "pitch": -12.2,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 18.45
  }
 ],
 "data": {
  "label": "Arrow 01b"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 18.45,
   "yaw": 32.67,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3019B165_3A60_5159_41CB_87912C61EBBF_0_HS_0_0_0_map.gif",
      "width": 29,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -12.2
  }
 ],
 "id": "overlay_1A031D51_3DAB_FA1B_41C4_01BC52252BD5",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_303B367B_3A60_5329_41CB_C786100FBECB, this.camera_555D4CC6_4377_828E_41C1_B319480F5D6D); this.mainPlayList.set('selectedIndex', 30)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D55688F_3DE7_1A08_41C3_040D976F1F20",
   "yaw": -96.57,
   "pitch": -13.78,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 18.33
  }
 ],
 "data": {
  "label": "Arrow 01b"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 18.33,
   "yaw": -96.57,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3019B165_3A60_5159_41CB_87912C61EBBF_0_HS_1_0_0_map.gif",
      "width": 29,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -13.78
  }
 ],
 "id": "overlay_1A4CF6EA_3DA9_1609_4131_525EDB3F32E4",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.showPopupPanoramaOverlay(this.popup_2EEF298C_3F1E_B7D9_41C5_A645809DD699, {'pressedIconColor':'#888888','paddingTop':5,'rollOverBackgroundOpacity':0.3,'pressedBorderSize':0,'rollOverIconHeight':20,'backgroundOpacity':0.3,'iconHeight':20,'paddingBottom':5,'rollOverBorderSize':0,'backgroundColorDirection':'vertical','pressedBackgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconLineWidth':5,'iconColor':'#000000','iconWidth':20,'rollOverBackgroundColorDirection':'vertical','pressedIconLineWidth':5,'pressedBackgroundColorDirection':'vertical','iconLineWidth':5,'paddingLeft':5,'borderSize':0,'rollOverIconColor':'#666666','pressedIconHeight':20,'rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'rollOverBorderColor':'#000000','rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBackgroundOpacity':0.3,'borderColor':'#000000','paddingRight':5,'rollOverIconWidth':20,'backgroundColorRatios':[0,0.09803921568627451,1],'pressedIconWidth':20,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBorderColor':'#000000'}, null, null, null, null, this.audio_2B775096_3F1B_95C9_41C7_612FBE1D8924, true)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D56F892_3DE7_1A18_41CD_765097F7A8C6",
   "yaw": -1.34,
   "pitch": -8.08,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 10.19
  }
 ],
 "data": {
  "label": "Info 02"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 10.19,
   "yaw": -1.34,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3019B165_3A60_5159_41CB_87912C61EBBF_0_HS_2_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -8.08
  }
 ],
 "id": "overlay_141BECD3_3DA8_FA1F_41C5_1EB6C3F3449D",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_301E4961_3A60_3159_41BF_5D418350142A, this.camera_55271CE7_4377_828D_41BC_F6CECA486C7C); this.mainPlayList.set('selectedIndex', 19)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7DF17D42_3DE9_FA79_41C2_93FFD2601A27",
   "yaw": -63.45,
   "pitch": -11.72,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "hfov": 16.8
  }
 ],
 "data": {
  "label": "Arrow 02b Right-Up"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 16.8,
   "yaw": -63.45,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303924C2_3A60_375B_41C2_466A9C01AFEB_0_HS_0_0_0_map.gif",
      "width": 26,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -11.72
  }
 ],
 "id": "overlay_1A29C97D_3DA8_FA08_41C4_80849940803A",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.showPopupPanoramaOverlay(this.popup_2ECE8B8F_3F0D_8BD7_41BB_9190DD2CB07A, {'pressedIconColor':'#888888','paddingTop':5,'rollOverBackgroundOpacity':0.3,'pressedBorderSize':0,'rollOverIconHeight':20,'backgroundOpacity':0.3,'iconHeight':20,'paddingBottom':5,'rollOverBorderSize':0,'backgroundColorDirection':'vertical','pressedBackgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconLineWidth':5,'iconColor':'#000000','iconWidth':20,'rollOverBackgroundColorDirection':'vertical','pressedIconLineWidth':5,'pressedBackgroundColorDirection':'vertical','iconLineWidth':5,'paddingLeft':5,'borderSize':0,'rollOverIconColor':'#666666','pressedIconHeight':20,'rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'rollOverBorderColor':'#000000','rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBackgroundOpacity':0.3,'borderColor':'#000000','paddingRight':5,'rollOverIconWidth':20,'backgroundColorRatios':[0,0.09803921568627451,1],'pressedIconWidth':20,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBorderColor':'#000000'}, null, null, null, null, this.audio_2D0193F4_3F06_7B49_41CB_1048BC69E474, true)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_2D3C7D27_3F6B_5D8D_41B1_4DB2C0EB88E9",
   "yaw": 3.47,
   "pitch": -16.18,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 9.89
  }
 ],
 "data": {
  "label": "Info 02"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 9.89,
   "yaw": 3.47,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303924C2_3A60_375B_41C2_466A9C01AFEB_0_HS_1_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -16.18
  }
 ],
 "id": "overlay_1B04D53F_3DA9_0A08_419B_1570EDD4DAAE",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_3036FDB9_3A61_F129_41BE_AA107B11A049, this.camera_552F5CE1_4377_8285_41BA_C02779D2E91D); this.mainPlayList.set('selectedIndex', 13)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7DF1FD42_3DE9_FA79_419D_20C02D8E52C4",
   "yaw": 92.42,
   "pitch": -9.94,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "hfov": 16.9
  }
 ],
 "data": {
  "label": "Arrow 02b Right"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 16.9,
   "yaw": 92.42,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303924C2_3A60_375B_41C2_466A9C01AFEB_0_HS_2_0_0_map.gif",
      "width": 26,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -9.94
  }
 ],
 "id": "overlay_1958F2DE_3DAB_0E09_41BC_7C92E476BA8E",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.showPopupPanoramaOverlay(this.popup_2EA78204_3F07_94CA_41CC_89AE1B29CDEF, {'pressedIconColor':'#888888','paddingTop':5,'rollOverBackgroundOpacity':0.3,'pressedBorderSize':0,'rollOverIconHeight':20,'backgroundOpacity':0.3,'iconHeight':20,'paddingBottom':5,'rollOverBorderSize':0,'backgroundColorDirection':'vertical','pressedBackgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconLineWidth':5,'iconColor':'#000000','iconWidth':20,'rollOverBackgroundColorDirection':'vertical','pressedIconLineWidth':5,'pressedBackgroundColorDirection':'vertical','iconLineWidth':5,'paddingLeft':5,'borderSize':0,'rollOverIconColor':'#666666','pressedIconHeight':20,'rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'rollOverBorderColor':'#000000','rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBackgroundOpacity':0.3,'borderColor':'#000000','paddingRight':5,'rollOverIconWidth':20,'backgroundColorRatios':[0,0.09803921568627451,1],'pressedIconWidth':20,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBorderColor':'#000000'}, null, null, null, null, this.audio_2E2824DA_3F06_FD7E_41B0_8B258D2013BD, true)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_2D03DD27_3F6B_5D8D_41C0_5B9F2BEB8359",
   "yaw": -23.03,
   "pitch": -8.22,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 10.19
  }
 ],
 "data": {
  "label": "Info 02"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 10.19,
   "yaw": -23.03,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303924C2_3A60_375B_41C2_466A9C01AFEB_0_HS_3_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -8.22
  }
 ],
 "id": "overlay_2F81D992_3F06_97C9_41CE_F804DE0C22E3",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_3036FDB9_3A61_F129_41BE_AA107B11A049, this.camera_5A826BE7_4377_868D_41BB_5C94A30B9C7B); this.mainPlayList.set('selectedIndex', 13)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D50488F_3DE7_1A08_419B_DB0CDDFFC830",
   "yaw": 40.5,
   "pitch": -6.23,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 18.76
  }
 ],
 "data": {
  "label": "Arrow 01b"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 18.76,
   "yaw": 40.5,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30136B27_3A60_32D9_41C4_E3B499C62CEF_0_HS_0_0_0_map.gif",
      "width": 29,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -6.23
  }
 ],
 "id": "overlay_1DAD9301_3DB9_0FFB_41C0_07456A835A7D",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_30141129_3A60_5129_41A5_AA0A00CC4580, this.camera_5AA42BD7_4377_868D_41C6_5515E348B331); this.mainPlayList.set('selectedIndex', 33)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D51C88F_3DE7_1A08_41B9_2F5F446C9C0C",
   "yaw": 113.15,
   "pitch": -11.93,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "hfov": 16.79
  }
 ],
 "data": {
  "label": "Arrow 02b Right-Up"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 16.79,
   "yaw": 113.15,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30136B27_3A60_32D9_41C4_E3B499C62CEF_0_HS_1_0_0_map.gif",
      "width": 26,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -11.93
  }
 ],
 "id": "overlay_1EEA16A9_3DB9_160B_41CA_50F180026D00",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.showPopupPanoramaOverlay(this.popup_2E5035D0_3F06_7F4A_41BA_0F17EF580F40, {'pressedIconColor':'#888888','paddingTop':5,'rollOverBackgroundOpacity':0.3,'pressedBorderSize':0,'rollOverIconHeight':20,'backgroundOpacity':0.3,'iconHeight':20,'paddingBottom':5,'rollOverBorderSize':0,'backgroundColorDirection':'vertical','pressedBackgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconLineWidth':5,'iconColor':'#000000','iconWidth':20,'rollOverBackgroundColorDirection':'vertical','pressedIconLineWidth':5,'pressedBackgroundColorDirection':'vertical','iconLineWidth':5,'paddingLeft':5,'borderSize':0,'rollOverIconColor':'#666666','pressedIconHeight':20,'rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'rollOverBorderColor':'#000000','rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBackgroundOpacity':0.3,'borderColor':'#000000','paddingRight':5,'rollOverIconWidth':20,'backgroundColorRatios':[0,0.09803921568627451,1],'pressedIconWidth':20,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBorderColor':'#000000'}, null, null, null, null, this.audio_1C55F8BC_3CAA_7391_41CA_3A5EB9B8D9EF, true)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D51A88F_3DE7_1A08_41BD_C7E7DC6256BC",
   "yaw": -2.16,
   "pitch": 3.86,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 10.27
  }
 ],
 "data": {
  "label": "Info 02"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 10.27,
   "yaw": -2.16,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30136B27_3A60_32D9_41C4_E3B499C62CEF_0_HS_2_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": 3.86
  }
 ],
 "id": "overlay_1FEF0AC3_3DBB_1E7F_41C4_F687F060F1E0",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_301AA404_3A61_D6DB_41BC_16DC0EC08525, this.camera_5AB4DBE1_4377_8685_41D0_71C18502324D); this.mainPlayList.set('selectedIndex', 23)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D51088F_3DE7_1A08_41AF_A8F5D30F6679",
   "yaw": -134.25,
   "pitch": -11.93,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 18.47
  }
 ],
 "data": {
  "label": "Arrow 01b"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 18.47,
   "yaw": -134.25,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30136B27_3A60_32D9_41C4_E3B499C62CEF_0_HS_3_0_0_map.gif",
      "width": 29,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -11.93
  }
 ],
 "id": "overlay_1CF482C2_3DBB_0E79_41CC_2CF9F400D230",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_303B367B_3A60_5329_41CB_C786100FBECB, this.camera_54831A51_4377_8182_41AC_AF793CC19C5F); this.mainPlayList.set('selectedIndex', 30)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D54D88F_3DE7_1A08_41A4_F3F4427E7ED1",
   "yaw": -35.14,
   "pitch": -10.48,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 18.56
  }
 ],
 "data": {
  "label": "Arrow 01b"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 18.56,
   "yaw": -35.14,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303913B8_3A60_5137_41C5_E96D274A26E9_0_HS_0_0_0_map.gif",
      "width": 29,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -10.48
  }
 ],
 "id": "overlay_1BBD1697_3DA8_F618_41B4_50564AEE7E2A",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.showPopupPanoramaOverlay(this.popup_2EDB4B19_3F1F_94FB_41C7_5FAB25B209D0, {'pressedIconColor':'#888888','paddingTop':5,'rollOverBackgroundOpacity':0.3,'pressedBorderSize':0,'rollOverIconHeight':20,'backgroundOpacity':0.3,'iconHeight':20,'paddingBottom':5,'rollOverBorderSize':0,'backgroundColorDirection':'vertical','pressedBackgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconLineWidth':5,'iconColor':'#000000','iconWidth':20,'rollOverBackgroundColorDirection':'vertical','pressedIconLineWidth':5,'pressedBackgroundColorDirection':'vertical','iconLineWidth':5,'paddingLeft':5,'borderSize':0,'rollOverIconColor':'#666666','pressedIconHeight':20,'rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'rollOverBorderColor':'#000000','rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBackgroundOpacity':0.3,'borderColor':'#000000','paddingRight':5,'rollOverIconWidth':20,'backgroundColorRatios':[0,0.09803921568627451,1],'pressedIconWidth':20,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBorderColor':'#000000'}, null, null, null, null, this.audio_2EEA4566_3F1E_7F49_4191_95FA96A0A3ED, true)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D54B88F_3DE7_1A08_41B4_7A7E9B16B995",
   "yaw": 27.49,
   "pitch": 10.45,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 10.12
  }
 ],
 "data": {
  "label": "Info 02"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 10.12,
   "yaw": 27.49,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303913B8_3A60_5137_41C5_E96D274A26E9_0_HS_1_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": 10.45
  }
 ],
 "id": "overlay_1BD1AA67_3DA9_1E07_41B4_B23C31D8F2C3",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_30156DC3_3A60_7159_41B2_BF1DCD2620F3, this.camera_5493AA59_4377_8185_41C6_5D5D100B2975); this.mainPlayList.set('selectedIndex', 26)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D54088F_3DE7_1A08_41C2_D86E6E9407E3",
   "yaw": -144.69,
   "pitch": -10.76,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 18.54
  }
 ],
 "data": {
  "label": "Arrow 01b"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 18.54,
   "yaw": -144.69,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303913B8_3A60_5137_41C5_E96D274A26E9_0_HS_2_0_0_map.gif",
      "width": 29,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -10.76
  }
 ],
 "id": "overlay_1AB8AE67_3DA9_1638_41C0_CF886C8B8CF9",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "id": "IconButton_2CBA2E3B_3F7D_3F86_41C7_B9FB9A61E632",
 "backgroundOpacity": 0,
 "width": 40,
 "paddingBottom": 0,
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverIconURL": "skin/IconButton_2CBA2E3B_3F7D_3F86_41C7_B9FB9A61E632_rollover.png",
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 0,
 "propagateClick": false,
 "minWidth": 0,
 "mode": "push",
 "height": 40,
 "horizontalAlign": "center",
 "pressedIconURL": "skin/IconButton_2CBA2E3B_3F7D_3F86_41C7_B9FB9A61E632_pressed.png",
 "transparencyActive": false,
 "paddingTop": 0,
 "class": "IconButton",
 "shadow": false,
 "iconURL": "skin/IconButton_2CBA2E3B_3F7D_3F86_41C7_B9FB9A61E632.png",
 "cursor": "hand",
 "data": {
  "name": "Button46350"
 }
},
{
 "id": "IconButton_2CBA4E3B_3F7D_3F86_41B4_A1CD9200C228",
 "backgroundOpacity": 0,
 "width": 32,
 "paddingBottom": 0,
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverIconURL": "skin/IconButton_2CBA4E3B_3F7D_3F86_41B4_A1CD9200C228_rollover.png",
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 0,
 "propagateClick": false,
 "minWidth": 0,
 "mode": "push",
 "height": 32,
 "horizontalAlign": "center",
 "pressedIconURL": "skin/IconButton_2CBA4E3B_3F7D_3F86_41B4_A1CD9200C228_pressed.png",
 "transparencyActive": false,
 "paddingTop": 0,
 "class": "IconButton",
 "shadow": false,
 "iconURL": "skin/IconButton_2CBA4E3B_3F7D_3F86_41B4_A1CD9200C228.png",
 "cursor": "hand",
 "data": {
  "name": "Button46348"
 }
},
{
 "id": "IconButton_2CBAAE3B_3F7D_3F86_41C6_D2AF99FEB7B2",
 "backgroundOpacity": 0,
 "width": 40,
 "paddingBottom": 0,
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverIconURL": "skin/IconButton_2CBAAE3B_3F7D_3F86_41C6_D2AF99FEB7B2_rollover.png",
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 0,
 "propagateClick": false,
 "minWidth": 0,
 "mode": "push",
 "height": 40,
 "horizontalAlign": "center",
 "pressedIconURL": "skin/IconButton_2CBAAE3B_3F7D_3F86_41C6_D2AF99FEB7B2_pressed.png",
 "transparencyActive": false,
 "paddingTop": 0,
 "class": "IconButton",
 "shadow": false,
 "iconURL": "skin/IconButton_2CBAAE3B_3F7D_3F86_41C6_D2AF99FEB7B2.png",
 "cursor": "hand",
 "data": {
  "name": "Button46343"
 }
},
{
 "id": "IconButton_2CBA3E3B_3F7D_3F86_4180_412DAA5CAE6D",
 "backgroundOpacity": 0,
 "width": 32,
 "paddingBottom": 0,
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverIconURL": "skin/IconButton_2CBA3E3B_3F7D_3F86_4180_412DAA5CAE6D_rollover.png",
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 0,
 "propagateClick": false,
 "minWidth": 0,
 "mode": "push",
 "height": 32,
 "horizontalAlign": "center",
 "pressedIconURL": "skin/IconButton_2CBA3E3B_3F7D_3F86_4180_412DAA5CAE6D_pressed.png",
 "transparencyActive": false,
 "paddingTop": 0,
 "class": "IconButton",
 "shadow": false,
 "iconURL": "skin/IconButton_2CBA3E3B_3F7D_3F86_4180_412DAA5CAE6D.png",
 "cursor": "hand",
 "data": {
  "name": "Button46349"
 }
},
{
 "id": "IconButton_2CBA6E3B_3F7D_3F86_41B3_1FDB6B1AA9C9",
 "backgroundOpacity": 0,
 "width": 32,
 "paddingBottom": 0,
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverIconURL": "skin/IconButton_2CBA6E3B_3F7D_3F86_41B3_1FDB6B1AA9C9_rollover.png",
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 0,
 "propagateClick": false,
 "minWidth": 0,
 "mode": "push",
 "height": 32,
 "horizontalAlign": "center",
 "pressedIconURL": "skin/IconButton_2CBA6E3B_3F7D_3F86_41B3_1FDB6B1AA9C9_pressed.png",
 "transparencyActive": false,
 "paddingTop": 0,
 "class": "IconButton",
 "shadow": false,
 "iconURL": "skin/IconButton_2CBA6E3B_3F7D_3F86_41B3_1FDB6B1AA9C9.png",
 "cursor": "hand",
 "data": {
  "name": "Button46346"
 }
},
{
 "id": "IconButton_2CBA8E3B_3F7D_3F86_41AE_7E0001CACA5C",
 "backgroundOpacity": 0,
 "width": 32,
 "paddingBottom": 0,
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverIconURL": "skin/IconButton_2CBA8E3B_3F7D_3F86_41AE_7E0001CACA5C_rollover.png",
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 0,
 "propagateClick": false,
 "minWidth": 0,
 "mode": "push",
 "height": 32,
 "horizontalAlign": "center",
 "pressedIconURL": "skin/IconButton_2CBA8E3B_3F7D_3F86_41AE_7E0001CACA5C_pressed.png",
 "transparencyActive": false,
 "paddingTop": 0,
 "class": "IconButton",
 "shadow": false,
 "iconURL": "skin/IconButton_2CBA8E3B_3F7D_3F86_41AE_7E0001CACA5C.png",
 "cursor": "hand",
 "data": {
  "name": "Button46344"
 }
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_313846DD_3A60_5369_41A7_DDA3DD5AAE59, this.camera_5AC66BC6_4377_868E_41AA_C121440D1E06); this.mainPlayList.set('selectedIndex', 5)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D68C882_3DE7_1AF9_41C6_DDA26CB14A91",
   "yaw": -88.95,
   "pitch": -13.16,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 18.38
  }
 ],
 "data": {
  "label": "Arrow 01b"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 18.38,
   "yaw": -88.95,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3004D1FB_3A60_5129_419B_DFA67A89D712_0_HS_0_0_0_map.gif",
      "width": 29,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -13.16
  }
 ],
 "id": "overlay_2B7FD646_3D67_7679_41AF_396D5CD8ADF3",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_30132375_3A61_F139_419A_F9097618189F, this.camera_5AD44BCE_4377_869F_41C6_9B2681141FE9); this.mainPlayList.set('selectedIndex', 11)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D68A882_3DE7_1AF9_4198_866E16A1DC6C",
   "yaw": 90.46,
   "pitch": -12.13,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 18.45
  }
 ],
 "data": {
  "label": "Arrow 01b"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 18.45,
   "yaw": 90.46,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3004D1FB_3A60_5129_419B_DFA67A89D712_0_HS_1_0_0_map.gif",
      "width": 29,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -12.13
  }
 ],
 "id": "overlay_2B2A8225_3D59_0E3B_41C6_2D4D471E59D8",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.showPopupPanoramaOverlay(this.popup_2EDB9EE4_3EF6_7419_41C4_6D6253026BCB, {'pressedIconColor':'#888888','paddingTop':5,'rollOverBackgroundOpacity':0.3,'pressedBorderSize':0,'rollOverIconHeight':20,'backgroundOpacity':0.3,'iconHeight':20,'paddingBottom':5,'rollOverBorderSize':0,'backgroundColorDirection':'vertical','pressedBackgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconLineWidth':5,'iconColor':'#000000','iconWidth':20,'rollOverBackgroundColorDirection':'vertical','pressedIconLineWidth':5,'pressedBackgroundColorDirection':'vertical','iconLineWidth':5,'paddingLeft':5,'borderSize':0,'rollOverIconColor':'#666666','pressedIconHeight':20,'rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'rollOverBorderColor':'#000000','rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBackgroundOpacity':0.3,'borderColor':'#000000','paddingRight':5,'rollOverIconWidth':20,'backgroundColorRatios':[0,0.09803921568627451,1],'pressedIconWidth':20,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBorderColor':'#000000'}, null, null, null, null, this.audio_31944733_3EF2_947F_41C8_A44EF4EBBF06, true)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_2D36FD27_3F6B_5D8D_41A8_4EDA58DB3F4F",
   "yaw": -171.97,
   "pitch": 9.63,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 10.15
  }
 ],
 "data": {
  "label": "Info 02"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 10.15,
   "yaw": -171.97,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3004D1FB_3A60_5129_419B_DFA67A89D712_0_HS_2_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": 9.63
  }
 ],
 "id": "overlay_2B99A447_3D59_0A07_41A6_06095A7B9E00",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_30141129_3A60_5129_41A5_AA0A00CC4580, this.camera_5A2C7B8F_4377_869E_41AC_96352F9B27DA); this.mainPlayList.set('selectedIndex', 33)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D6A4882_3DE7_1AF9_4190_9C260D3F46AB",
   "yaw": -76.74,
   "pitch": -12.96,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 18.39
  }
 ],
 "data": {
  "label": "Arrow 01b"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 18.39,
   "yaw": -76.74,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30369998_3A61_D1F7_41C4_CF8E47ED4B09_0_HS_0_0_0_map.gif",
      "width": 29,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -12.96
  }
 ],
 "id": "overlay_25AC5030_3D5B_0A19_41C8_F262BEAA762E",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_303B0C8C_3A60_57EF_41C6_2BE1FA3875D0, this.camera_5A3D0B97_4377_868D_41B4_F2C422D3C002); this.mainPlayList.set('selectedIndex', 27)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D6A3882_3DE7_1AF9_41BF_2E18CCE45341",
   "yaw": 32.05,
   "pitch": -10.42,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 18.56
  }
 ],
 "data": {
  "label": "Arrow 01b"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 18.56,
   "yaw": 32.05,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30369998_3A61_D1F7_41C4_CF8E47ED4B09_0_HS_1_0_0_map.gif",
      "width": 29,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -10.42
  }
 ],
 "id": "overlay_24B146F0_3D58_F619_41CB_D72DF1353EBC",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.showPopupPanoramaOverlay(this.popup_2CEF6686_3EF7_9419_41A4_5E2131EF926D, {'pressedIconColor':'#888888','paddingTop':5,'rollOverBackgroundOpacity':0.3,'pressedBorderSize':0,'rollOverIconHeight':20,'backgroundOpacity':0.3,'iconHeight':20,'paddingBottom':5,'rollOverBorderSize':0,'backgroundColorDirection':'vertical','pressedBackgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconLineWidth':5,'iconColor':'#000000','iconWidth':20,'rollOverBackgroundColorDirection':'vertical','pressedIconLineWidth':5,'pressedBackgroundColorDirection':'vertical','iconLineWidth':5,'paddingLeft':5,'borderSize':0,'rollOverIconColor':'#666666','pressedIconHeight':20,'rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'rollOverBorderColor':'#000000','rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBackgroundOpacity':0.3,'borderColor':'#000000','paddingRight':5,'rollOverIconWidth':20,'backgroundColorRatios':[0,0.09803921568627451,1],'pressedIconWidth':20,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBorderColor':'#000000'}, null, null, null, null, this.audio_2FD1B9D6_3EF6_7C39_41CE_EF543FEA4676, true)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D6B9882_3DE7_1AF9_41C7_731217B7B49A",
   "yaw": -16.99,
   "pitch": 7.91,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 10.2
  }
 ],
 "data": {
  "label": "Info 02"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 10.2,
   "yaw": -16.99,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30369998_3A61_D1F7_41C4_CF8E47ED4B09_0_HS_2_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": 7.91
  }
 ],
 "id": "overlay_27574F97_3D59_1607_41B2_DD75CEE755EE",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_3036D19A_3A60_31EB_41C7_382462CAA6D0, this.camera_5A0A7B9C_4377_8682_419A_0EB35B67D6D7); this.mainPlayList.set('selectedIndex', 15)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_012C5E2B_3DDB_760F_4191_CB36C721504E",
   "yaw": 134.39,
   "pitch": -9.94,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 18.59
  }
 ],
 "data": {
  "label": "Arrow 01b"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 18.59,
   "yaw": 134.39,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30369998_3A61_D1F7_41C4_CF8E47ED4B09_0_HS_3_0_0_map.gif",
      "width": 29,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -9.94
  }
 ],
 "id": "overlay_0A2F8221_3DD9_0E3B_41BC_211D21D46964",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_313846DD_3A60_5369_41A7_DDA3DD5AAE59, this.camera_5BF62ADB_4377_8685_4182_36E3809D8C18); this.mainPlayList.set('selectedIndex', 5)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D683882_3DE7_1AF9_41A2_281DC7EC51A9",
   "yaw": 85.8,
   "pitch": -14.05,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 18.31
  }
 ],
 "data": {
  "label": "Arrow 01b"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 18.31,
   "yaw": 85.8,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30140BB7_3A60_5139_41C7_5FC9526895C3_0_HS_0_0_0_map.gif",
      "width": 29,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -14.05
  }
 ],
 "id": "overlay_2B040DB7_3D59_1A07_419D_A7D48FEC6CDA",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_303725B1_3A60_3139_4194_6F26F51AB054, this.camera_5BC68AEC_4377_8682_41AA_1B4200E4AB66); this.mainPlayList.set('selectedIndex', 9)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D699882_3DE7_1AF9_41C0_EC1F465BBAB8",
   "yaw": -90.15,
   "pitch": -13.71,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "hfov": 16.67
  }
 ],
 "data": {
  "label": "Arrow 02b Right-Up"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 16.67,
   "yaw": -90.15,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30140BB7_3A60_5139_41C7_5FC9526895C3_0_HS_1_0_0_map.gif",
      "width": 26,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -13.71
  }
 ],
 "id": "overlay_2A032F17_3D5B_1607_419F_DA777FD726A2",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.showPopupPanoramaOverlay(this.popup_2CA9E9BF_3EF6_BC67_41C6_882619698F66, {'pressedIconColor':'#888888','paddingTop':5,'rollOverBackgroundOpacity':0.3,'pressedBorderSize':0,'rollOverIconHeight':20,'backgroundOpacity':0.3,'iconHeight':20,'paddingBottom':5,'rollOverBorderSize':0,'backgroundColorDirection':'vertical','pressedBackgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconLineWidth':5,'iconColor':'#000000','iconWidth':20,'rollOverBackgroundColorDirection':'vertical','pressedIconLineWidth':5,'pressedBackgroundColorDirection':'vertical','iconLineWidth':5,'paddingLeft':5,'borderSize':0,'rollOverIconColor':'#666666','pressedIconHeight':20,'rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'rollOverBorderColor':'#000000','rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBackgroundOpacity':0.3,'borderColor':'#000000','paddingRight':5,'rollOverIconWidth':20,'backgroundColorRatios':[0,0.09803921568627451,1],'pressedIconWidth':20,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBorderColor':'#000000'}, null, null, null, null, this.audio_2E88B4CD_3EF1_942B_41CD_1093C4BA0CEB, false)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_2D35FD27_3F6B_5D8D_41A9_F00AFB8CDA04",
   "yaw": -14.32,
   "pitch": -15.85,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 9.9
  }
 ],
 "data": {
  "label": "Info 02"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 9.9,
   "yaw": -14.32,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30140BB7_3A60_5139_41C7_5FC9526895C3_0_HS_2_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -15.85
  }
 ],
 "id": "overlay_2A788F10_3D59_1619_41A0_438854EDFEBC",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.showPopupPanoramaOverlay(this.popup_2D4D0A7A_3F05_9539_41CF_1B894BD23C18, {'pressedIconColor':'#888888','paddingTop':5,'rollOverBackgroundOpacity':0.3,'pressedBorderSize':0,'rollOverIconHeight':20,'backgroundOpacity':0.3,'iconHeight':20,'paddingBottom':5,'rollOverBorderSize':0,'backgroundColorDirection':'vertical','pressedBackgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconLineWidth':5,'iconColor':'#000000','iconWidth':20,'rollOverBackgroundColorDirection':'vertical','pressedIconLineWidth':5,'pressedBackgroundColorDirection':'vertical','iconLineWidth':5,'paddingLeft':5,'borderSize':0,'rollOverIconColor':'#666666','pressedIconHeight':20,'rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'rollOverBorderColor':'#000000','rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBackgroundOpacity':0.3,'borderColor':'#000000','paddingRight':5,'rollOverIconWidth':20,'backgroundColorRatios':[0,0.09803921568627451,1],'pressedIconWidth':20,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBorderColor':'#000000'}, null, null, null, null, this.audio_2DD2358A_3F06_9FD9_41C6_E41DE0A5B12F, true)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D56A892_3DE7_1A18_41A4_ACEBE10C3196",
   "yaw": 10.19,
   "pitch": -6.09,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 10.24
  }
 ],
 "data": {
  "label": "Info 02"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 10.24,
   "yaw": 10.19,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303AE719_3A63_D2E9_41CD_1427C7646CF9_0_HS_0_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -6.09
  }
 ],
 "id": "overlay_150263B4_3DA7_0E19_41C4_E84234CCA465",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_30E67D7E_3A60_312B_41C8_4684C9090882, this.camera_5A920BF1_4377_8685_41B2_886699647326); this.mainPlayList.set('selectedIndex', 25)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D560896_3DE7_1A19_41AF_80C9F32127D6",
   "yaw": 103.85,
   "pitch": -7.88,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 18.7
  }
 ],
 "data": {
  "label": "Arrow 01b"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 18.7,
   "yaw": 103.85,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303AE719_3A63_D2E9_41CD_1427C7646CF9_0_HS_1_0_0_map.gif",
      "width": 29,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -7.88
  }
 ],
 "id": "overlay_1435B368_3DA7_0E09_41B3_8E651924CEC2",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_30155A2A_3A60_D32B_41C7_36DFBC36FE35, this.camera_59606BF8_4377_8683_41BE_FB4F9EFE511F); this.mainPlayList.set('selectedIndex', 29)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D57F896_3DE7_1A19_41C9_099E22F2E00F",
   "yaw": -77.42,
   "pitch": -9.18,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 18.63
  }
 ],
 "data": {
  "label": "Arrow 01b"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 18.63,
   "yaw": -77.42,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303AE719_3A63_D2E9_41CD_1427C7646CF9_0_HS_2_0_0_map.gif",
      "width": 29,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -9.18
  }
 ],
 "id": "overlay_14F8347B_3DD9_0A08_41BB_C712F6ADE1A9",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_30133E48_3A60_3357_41CC_0EF7B37DF252, this.camera_5A1B0BA4_4377_8683_41C7_2914CE47B278); this.mainPlayList.set('selectedIndex', 4)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D638882_3DE7_1AF9_41BF_B45FB29DA2C0",
   "yaw": -112.15,
   "pitch": -13.44,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 18.36
  }
 ],
 "data": {
  "label": "Arrow 01b"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 18.36,
   "yaw": -112.15,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30193569_3A60_D129_41B1_6F9F5878D1DE_0_HS_0_0_0_map.gif",
      "width": 29,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -13.44
  }
 ],
 "id": "overlay_32CF9740_3D59_1679_41C0_9B4E9E1AEEF4",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_3039FB63_3A60_F159_41A8_861FD51B8B07, this.camera_5AE87BAD_4377_8682_41B8_EB31F63F8ADF); this.mainPlayList.set('selectedIndex', 1)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D637882_3DE7_1AF9_41A3_709A614A290B",
   "yaw": 119.63,
   "pitch": -18.72,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 17.88
  }
 ],
 "data": {
  "label": "Arrow 01b"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 17.88,
   "yaw": 119.63,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30193569_3A60_D129_41B1_6F9F5878D1DE_0_HS_1_0_0_map.gif",
      "width": 29,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -18.72
  }
 ],
 "id": "overlay_2D7187D4_3D5F_1618_41C8_C3FFE70CC299",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.showPopupPanoramaOverlay(this.popup_04A8CAA3_3D59_3E38_41AB_AD3D47645E97, {'pressedIconColor':'#888888','paddingTop':5,'rollOverBackgroundOpacity':0.3,'pressedBorderSize':0,'rollOverIconHeight':20,'backgroundOpacity':0.3,'iconHeight':20,'paddingBottom':5,'rollOverBorderSize':0,'backgroundColorDirection':'vertical','pressedBackgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconLineWidth':5,'iconColor':'#000000','iconWidth':20,'rollOverBackgroundColorDirection':'vertical','pressedIconLineWidth':5,'pressedBackgroundColorDirection':'vertical','iconLineWidth':5,'paddingLeft':5,'borderSize':0,'rollOverIconColor':'#666666','pressedIconHeight':20,'rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'rollOverBorderColor':'#000000','rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBackgroundOpacity':0.3,'borderColor':'#000000','paddingRight':5,'rollOverIconWidth':20,'backgroundColorRatios':[0,0.09803921568627451,1],'pressedIconWidth':20,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBorderColor':'#000000'}, null, null, null, null, this.audio_2FE8ED82_3D69_3AF9_41B9_F40514110021, true)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D633882_3DE7_1AF9_41A5_D2CA693B2E0B",
   "yaw": -8,
   "pitch": 8.73,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 10.18
  }
 ],
 "data": {
  "label": "Info 02"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 10.18,
   "yaw": -8,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30193569_3A60_D129_41B1_6F9F5878D1DE_0_HS_2_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": 8.73
  }
 ],
 "id": "overlay_2D35FCDA_3D5F_3A08_41C6_E07B767F1A24",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_303913B8_3A60_5137_41C5_E96D274A26E9, this.camera_5BA4CB0D_4377_8782_41CD_9337CDFB4C30); this.mainPlayList.set('selectedIndex', 20)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D5D0896_3DE7_1A19_4147_FA535C8C977C",
   "yaw": 88.34,
   "pitch": -11.58,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 18.49
  }
 ],
 "data": {
  "label": "Arrow 01b"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 18.49,
   "yaw": 88.34,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303B367B_3A60_5329_41CB_C786100FBECB_0_HS_0_0_0_map.gif",
      "width": 29,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -11.58
  }
 ],
 "id": "overlay_0AE1A78B_3DE9_160F_41C9_76DDC8DA4F89",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.showPopupPanoramaOverlay(this.popup_2E41265F_3F20_32F2_41C1_9B7736D1F688, {'pressedIconColor':'#888888','paddingTop':5,'rollOverBackgroundOpacity':0.3,'pressedBorderSize':0,'rollOverIconHeight':20,'backgroundOpacity':0.3,'iconHeight':20,'paddingBottom':5,'rollOverBorderSize':0,'backgroundColorDirection':'vertical','pressedBackgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconLineWidth':5,'iconColor':'#000000','iconWidth':20,'rollOverBackgroundColorDirection':'vertical','pressedIconLineWidth':5,'pressedBackgroundColorDirection':'vertical','iconLineWidth':5,'paddingLeft':5,'borderSize':0,'rollOverIconColor':'#666666','pressedIconHeight':20,'rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'rollOverBorderColor':'#000000','rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBackgroundOpacity':0.3,'borderColor':'#000000','paddingRight':5,'rollOverIconWidth':20,'backgroundColorRatios':[0,0.09803921568627451,1],'pressedIconWidth':20,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBorderColor':'#000000'}, null, null, null, null, this.audio_31771C79_3EDE_EAD4_41B9_426C83D37781, true)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D5E8896_3DE7_1A19_41C8_B455527C0E28",
   "yaw": -9.37,
   "pitch": 8.39,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 10.19
  }
 ],
 "data": {
  "label": "Info 02"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 10.19,
   "yaw": -9.37,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303B367B_3A60_5329_41CB_C786100FBECB_0_HS_1_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": 8.39
  }
 ],
 "id": "overlay_095471E9_3DE7_0A0B_41C4_335864DA578E",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_3019B165_3A60_5159_41CB_87912C61EBBF, this.camera_5BD77AFE_4377_867F_41D0_D78C5792DB89); this.mainPlayList.set('selectedIndex', 21)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D5E4896_3DE7_1A19_418B_3C7B1EB9EF90",
   "yaw": -119.02,
   "pitch": -11.79,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 18.48
  }
 ],
 "data": {
  "label": "Arrow 01b"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 18.48,
   "yaw": -119.02,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303B367B_3A60_5329_41CB_C786100FBECB_0_HS_2_0_0_map.gif",
      "width": 29,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -11.79
  }
 ],
 "id": "overlay_0EA2213B_3DE7_0A0F_41C6_4EFE02B3D128",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_3039FB63_3A60_F159_41A8_861FD51B8B07, this.camera_5A711B5F_4377_87BD_41BD_F124D1654912); this.mainPlayList.set('selectedIndex', 1)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_357FE2AB_3A95_611A_41C9_F55AE56386F4",
   "yaw": -179.45,
   "pitch": -13.47,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 18.36
  }
 ],
 "data": {
  "label": "Arrow 01a"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 18.36,
   "yaw": -179.45,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30125814_3A60_7EFF_41C1_BA78175DFD9A_1_HS_0_0_0_map.gif",
      "width": 29,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -13.47
  }
 ],
 "id": "overlay_3500D622_3A60_52DB_41A1_79D246469F07",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_303913B8_3A60_5137_41C5_E96D274A26E9, this.camera_5B1ADAA8_4377_8683_41BF_65D21F200E91); this.mainPlayList.set('selectedIndex', 20)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D59C896_3DE7_1A19_41C7_60DD9BF8FDF7",
   "yaw": 67.88,
   "pitch": -9.87,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 18.6
  }
 ],
 "data": {
  "label": "Arrow 01b"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 18.6,
   "yaw": 67.88,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30156DC3_3A60_7159_41B2_BF1DCD2620F3_0_HS_0_0_0_map.gif",
      "width": 29,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -9.87
  }
 ],
 "id": "overlay_13B47A08_3DE9_1E08_41B9_854194DA251F",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_301A1AE5_3A60_3359_419A_2BB1EA00ADA6, this.camera_5BF8DAC6_4377_868F_41B7_EC9278A06EBE); this.mainPlayList.set('selectedIndex', 28)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D59A896_3DE7_1A19_41B5_10139ECED965",
   "yaw": -117.3,
   "pitch": -9.04,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 18.64
  }
 ],
 "data": {
  "label": "Arrow 01b"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 18.64,
   "yaw": -117.3,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30156DC3_3A60_7159_41B2_BF1DCD2620F3_0_HS_1_0_0_map.gif",
      "width": 29,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -9.04
  }
 ],
 "id": "overlay_0CE4DE7D_3DE9_160B_41C4_519DD9CF3766",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_3036D19A_3A60_31EB_41C7_382462CAA6D0, this.camera_5BE82AB9_4377_86F9_41CD_AF1D40D50F64); this.mainPlayList.set('selectedIndex', 15)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D590896_3DE7_1A19_41AB_FE5BF84EE81B",
   "yaw": -48.15,
   "pitch": -12.34,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "hfov": 16.76
  }
 ],
 "data": {
  "label": "Arrow 02b Right-Up"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 16.76,
   "yaw": -48.15,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30156DC3_3A60_7159_41B2_BF1DCD2620F3_0_HS_2_0_0_map.gif",
      "width": 26,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -12.34
  }
 ],
 "id": "overlay_0C4FF45C_3DEB_0A09_41C5_E3100D14429A",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.showPopupPanoramaOverlay(this.popup_2EAAE37E_3F20_32B5_41CC_C62A1D25CF9F, {'pressedIconColor':'#888888','paddingTop':5,'rollOverBackgroundOpacity':0.3,'pressedBorderSize':0,'rollOverIconHeight':20,'backgroundOpacity':0.3,'iconHeight':20,'paddingBottom':5,'rollOverBorderSize':0,'backgroundColorDirection':'vertical','pressedBackgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconLineWidth':5,'iconColor':'#000000','iconWidth':20,'rollOverBackgroundColorDirection':'vertical','pressedIconLineWidth':5,'pressedBackgroundColorDirection':'vertical','iconLineWidth':5,'paddingLeft':5,'borderSize':0,'rollOverIconColor':'#666666','pressedIconHeight':20,'rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'rollOverBorderColor':'#000000','rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBackgroundOpacity':0.3,'borderColor':'#000000','paddingRight':5,'rollOverIconWidth':20,'backgroundColorRatios':[0,0.09803921568627451,1],'pressedIconWidth':20,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBorderColor':'#000000'}, null, null, null, null, this.audio_2F41B1EC_3F20_11D6_41CB_1C8DAABF7666, true)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D5AE896_3DE7_1A19_41C1_8DD5B92E70D3",
   "yaw": 25.7,
   "pitch": 3.45,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 11.65
  }
 ],
 "data": {
  "label": "Info 02"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 11.65,
   "yaw": 25.7,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30156DC3_3A60_7159_41B2_BF1DCD2620F3_0_HS_3_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": 3.45
  }
 ],
 "id": "overlay_12FD496D_3DEB_3A0B_41B2_721FEF8DEFC5",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_3036FDB9_3A61_F129_41BE_AA107B11A049, this.camera_54D70A39_4377_8185_41A6_D695F4E28DD8); this.mainPlayList.set('selectedIndex', 13)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7DF5CD42_3DE9_FA79_41C0_4C3908E37957",
   "yaw": -176.71,
   "pitch": -10,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "hfov": 16.9
  }
 ],
 "data": {
  "label": "Arrow 02b Left-Up"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 16.9,
   "yaw": -176.71,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3011E7B9_3A61_D129_41C9_32DDEDC460E4_0_HS_0_0_0_map.gif",
      "width": 26,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -10
  }
 ],
 "id": "overlay_260F70DC_3DAF_0A09_41C3_0A970EE69407",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.showPopupPanoramaOverlay(this.popup_506AA714_434C_8F83_41C7_DFFCE44E562D, {'pressedIconColor':'#888888','paddingTop':5,'rollOverBackgroundOpacity':0.3,'pressedBorderSize':0,'rollOverIconHeight':20,'backgroundOpacity':0.3,'iconHeight':20,'paddingBottom':5,'rollOverBorderSize':0,'backgroundColorDirection':'vertical','pressedBackgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconLineWidth':5,'iconColor':'#000000','iconWidth':20,'rollOverBackgroundColorDirection':'vertical','pressedIconLineWidth':5,'pressedBackgroundColorDirection':'vertical','iconLineWidth':5,'paddingLeft':5,'borderSize':0,'rollOverIconColor':'#666666','pressedIconHeight':20,'rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'rollOverBorderColor':'#000000','rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBackgroundOpacity':0.3,'borderColor':'#000000','paddingRight':5,'rollOverIconWidth':20,'backgroundColorRatios':[0,0.09803921568627451,1],'pressedIconWidth':20,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBorderColor':'#000000'}, null, null, null, null, this.audio_57D76362_434C_8786_41BD_B6A578E73576, true)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D6FE88F_3DE7_1A08_4174_D67C545EDCD5",
   "yaw": -4.43,
   "pitch": -4.44,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 10.26
  }
 ],
 "data": {
  "label": "Info 02"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 10.26,
   "yaw": -4.43,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3011E7B9_3A61_D129_41C9_32DDEDC460E4_0_HS_1_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -4.44
  }
 ],
 "id": "overlay_207938B7_3DA9_1A07_41B9_B204E3C904D1",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.showPopupPanoramaOverlay(this.popup_2E4B9DCE_3F1A_8F59_41B0_7BF47B9955F8, {'pressedIconColor':'#888888','paddingTop':5,'rollOverBackgroundOpacity':0.3,'pressedBorderSize':0,'rollOverIconHeight':20,'backgroundOpacity':0.3,'iconHeight':20,'paddingBottom':5,'rollOverBorderSize':0,'backgroundColorDirection':'vertical','pressedBackgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconLineWidth':5,'iconColor':'#000000','iconWidth':20,'rollOverBackgroundColorDirection':'vertical','pressedIconLineWidth':5,'pressedBackgroundColorDirection':'vertical','iconLineWidth':5,'paddingLeft':5,'borderSize':0,'rollOverIconColor':'#666666','pressedIconHeight':20,'rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'rollOverBorderColor':'#000000','rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBackgroundOpacity':0.3,'borderColor':'#000000','paddingRight':5,'rollOverIconWidth':20,'backgroundColorRatios':[0,0.09803921568627451,1],'pressedIconWidth':20,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBorderColor':'#000000'}, null, null, null, null, this.audio_2DA25EEC_3F1E_8D59_41A0_7E7B7570DEA1, true)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D52388F_3DE7_1A08_41CB_84D035792449",
   "yaw": 5.8,
   "pitch": -0.53,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 10.3
  }
 ],
 "data": {
  "label": "Info 02"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 10.3,
   "yaw": 5.8,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_301E4961_3A60_3159_41BF_5D418350142A_0_HS_0_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -0.53
  }
 ],
 "id": "overlay_1AF17358_3DA9_0E08_41A5_4A706A4AAD26",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.showPopupPanoramaOverlay(this.popup_2E93229A_3F1A_95F9_4150_9740BF3881BD, {'pressedIconColor':'#888888','paddingTop':5,'rollOverBackgroundOpacity':0.3,'pressedBorderSize':0,'rollOverIconHeight':20,'backgroundOpacity':0.3,'iconHeight':20,'paddingBottom':5,'rollOverBorderSize':0,'backgroundColorDirection':'vertical','pressedBackgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconLineWidth':5,'iconColor':'#000000','iconWidth':20,'rollOverBackgroundColorDirection':'vertical','pressedIconLineWidth':5,'pressedBackgroundColorDirection':'vertical','iconLineWidth':5,'paddingLeft':5,'borderSize':0,'rollOverIconColor':'#666666','pressedIconHeight':20,'rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'rollOverBorderColor':'#000000','rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBackgroundOpacity':0.3,'borderColor':'#000000','paddingRight':5,'rollOverIconWidth':20,'backgroundColorRatios':[0,0.09803921568627451,1],'pressedIconWidth':20,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBorderColor':'#000000'}, null, null, null, null, this.audio_2E88DC30_3F1B_8CCA_41CC_D0ABECE92227, true)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D53E88F_3DE7_1A08_41BD_8C1E696AAEE3",
   "yaw": 19.53,
   "pitch": -5.27,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 10.25
  }
 ],
 "data": {
  "label": "Info 02"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 10.25,
   "yaw": 19.53,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_301E4961_3A60_3159_41BF_5D418350142A_0_HS_1_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -5.27
  }
 ],
 "id": "overlay_18023BC9_3DA9_1E0B_419B_CD44D8F94F86",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.showPopupPanoramaOverlay(this.popup_2D0E0FF7_3F05_8B36_41C0_62E27ED7DE46, {'pressedIconColor':'#888888','paddingTop':5,'rollOverBackgroundOpacity':0.3,'pressedBorderSize':0,'rollOverIconHeight':20,'backgroundOpacity':0.3,'iconHeight':20,'paddingBottom':5,'rollOverBorderSize':0,'backgroundColorDirection':'vertical','pressedBackgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconLineWidth':5,'iconColor':'#000000','iconWidth':20,'rollOverBackgroundColorDirection':'vertical','pressedIconLineWidth':5,'pressedBackgroundColorDirection':'vertical','iconLineWidth':5,'paddingLeft':5,'borderSize':0,'rollOverIconColor':'#666666','pressedIconHeight':20,'rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'rollOverBorderColor':'#000000','rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBackgroundOpacity':0.3,'borderColor':'#000000','paddingRight':5,'rollOverIconWidth':20,'backgroundColorRatios':[0,0.09803921568627451,1],'pressedIconWidth':20,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBorderColor':'#000000'}, null, null, null, null, this.audio_2ED23488_3F1A_FDDA_41C6_81F904FD8043, true)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D53A88F_3DE7_1A08_41C9_68356B1A3282",
   "yaw": 45.61,
   "pitch": -7.67,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 10.2
  }
 ],
 "data": {
  "label": "Info 02"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 10.2,
   "yaw": 45.61,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_301E4961_3A60_3159_41BF_5D418350142A_0_HS_2_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -7.67
  }
 ],
 "id": "overlay_18A989A2_3DA9_7A39_41B7_0136BD62705F",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_303924C2_3A60_375B_41C2_466A9C01AFEB, this.camera_59519C12_4377_8187_4184_F0DBE23456DC); this.mainPlayList.set('selectedIndex', 18)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D53788F_3DE7_1A08_41AF_53DAD955C7EF",
   "yaw": -113.32,
   "pitch": -13.92,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 18.32
  }
 ],
 "data": {
  "label": "Arrow 01b"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 18.32,
   "yaw": -113.32,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_301E4961_3A60_3159_41BF_5D418350142A_0_HS_3_0_0_map.gif",
      "width": 29,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -13.92
  }
 ],
 "id": "overlay_1B0EF5DE_3DAF_0A08_41C8_89179E993E6C",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_303AE719_3A63_D2E9_41CD_1427C7646CF9, this.camera_593FBC1F_4377_81BD_4191_214D23C608EA); this.mainPlayList.set('selectedIndex', 22)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D5C5896_3DE7_1A19_41C7_3CCE93542C6C",
   "yaw": 57.69,
   "pitch": -9.18,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "hfov": 16.94
  }
 ],
 "data": {
  "label": "Arrow 02b Right-Up"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 16.94,
   "yaw": 57.69,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30155A2A_3A60_D32B_41C7_36DFBC36FE35_0_HS_0_0_0_map.gif",
      "width": 26,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -9.18
  }
 ],
 "id": "overlay_0E81345A_3DEB_0A09_41CA_B44E5CC814A0",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.showPopupPanoramaOverlay(this.popup_2CE4D0A1_3F20_0E4E_41CA_0207E4139365, {'pressedIconColor':'#888888','paddingTop':5,'rollOverBackgroundOpacity':0.3,'pressedBorderSize':0,'rollOverIconHeight':20,'backgroundOpacity':0.3,'iconHeight':20,'paddingBottom':5,'rollOverBorderSize':0,'backgroundColorDirection':'vertical','pressedBackgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconLineWidth':5,'iconColor':'#000000','iconWidth':20,'rollOverBackgroundColorDirection':'vertical','pressedIconLineWidth':5,'pressedBackgroundColorDirection':'vertical','iconLineWidth':5,'paddingLeft':5,'borderSize':0,'rollOverIconColor':'#666666','pressedIconHeight':20,'rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'rollOverBorderColor':'#000000','rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBackgroundOpacity':0.3,'borderColor':'#000000','paddingRight':5,'rollOverIconWidth':20,'backgroundColorRatios':[0,0.09803921568627451,1],'pressedIconWidth':20,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBorderColor':'#000000'}, null, null, null, null, this.audio_31944733_3EF2_947F_41C8_A44EF4EBBF06, true)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D5DD896_3DE7_1A19_41C1_B48C8488ED9B",
   "yaw": -18.63,
   "pitch": 5.1,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 10.25
  }
 ],
 "data": {
  "label": "Info 02"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 10.25,
   "yaw": -18.63,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30155A2A_3A60_D32B_41C7_36DFBC36FE35_0_HS_1_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": 5.1
  }
 ],
 "id": "overlay_0F8A6271_3DEB_0E1B_41C6_4FCFCF226A4B",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_313846DD_3A60_5369_41A7_DDA3DD5AAE59, this.camera_592E7C19_4377_8185_41C7_1E5785F9D134); this.mainPlayList.set('selectedIndex', 5)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D5D9896_3DE7_1A19_41BA_E648736DBD8C",
   "yaw": -107.42,
   "pitch": -10.42,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 18.56
  }
 ],
 "data": {
  "label": "Arrow 01b"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 18.56,
   "yaw": -107.42,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30155A2A_3A60_D32B_41C7_36DFBC36FE35_0_HS_2_0_0_map.gif",
      "width": 29,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -10.42
  }
 ],
 "id": "overlay_0F55A2A0_3DEB_0E38_41CE_08F8B07210AA",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_30136B27_3A60_32D9_41C4_E3B499C62CEF, this.camera_5B719A69_4377_8185_41CF_88159106D757); this.mainPlayList.set('selectedIndex', 16)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D576896_3DE7_1A19_41BD_E0DCC3D02D98",
   "yaw": 83.19,
   "pitch": -8.36,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 18.67
  }
 ],
 "data": {
  "label": "Arrow 01b"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 18.67,
   "yaw": 83.19,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_301AA404_3A61_D6DB_41BC_16DC0EC08525_0_HS_0_0_0_map.gif",
      "width": 29,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -8.36
  }
 ],
 "id": "overlay_14019A70_3DD8_FE19_41C1_B4912FCF3A49",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_30393EFE_3A60_D32B_41C8_007DD2068B4E, this.camera_5B639A61_4377_8185_41B1_95C51066313E); this.mainPlayList.set('selectedIndex', 2)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D58E896_3DE7_1A19_41C5_3195DC4D2E85",
   "yaw": -96.98,
   "pitch": -9.39,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 18.62
  }
 ],
 "data": {
  "label": "Arrow 01b"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 18.62,
   "yaw": -96.98,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_301AA404_3A61_D6DB_41BC_16DC0EC08525_0_HS_1_0_0_map.gif",
      "width": 29,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -9.39
  }
 ],
 "id": "overlay_16E65F98_3DDB_3608_41C7_F27C0FD25699",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.showPopupPanoramaOverlay(this.popup_53DC6B6B_435B_8785_418B_CBD302568169, {'pressedIconColor':'#888888','paddingTop':5,'rollOverBackgroundOpacity':0.3,'pressedBorderSize':0,'rollOverIconHeight':20,'backgroundOpacity':0.3,'iconHeight':20,'paddingBottom':5,'rollOverBorderSize':0,'backgroundColorDirection':'vertical','pressedBackgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconLineWidth':5,'iconColor':'#000000','iconWidth':20,'rollOverBackgroundColorDirection':'vertical','pressedIconLineWidth':5,'pressedBackgroundColorDirection':'vertical','iconLineWidth':5,'paddingLeft':5,'borderSize':0,'rollOverIconColor':'#666666','pressedIconHeight':20,'rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'rollOverBorderColor':'#000000','rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBackgroundOpacity':0.3,'borderColor':'#000000','paddingRight':5,'rollOverIconWidth':20,'backgroundColorRatios':[0,0.09803921568627451,1],'pressedIconWidth':20,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBorderColor':'#000000'}, null, null, null, null, this.audio_511D163E_435C_81FE_41B3_E8445AF95A2C, true)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D58B896_3DE7_1A19_41C6_F3770C993479",
   "yaw": 28.93,
   "pitch": 4.27,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 10.27
  }
 ],
 "data": {
  "label": "Info 02"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 10.27,
   "yaw": 28.93,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_301AA404_3A61_D6DB_41BC_16DC0EC08525_0_HS_2_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": 4.27
  }
 ],
 "id": "overlay_170BD903_3DD9_7BFF_41BA_C7DB8F97C85D",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_3039FB63_3A60_F159_41A8_861FD51B8B07, this.camera_59CBBC4A_4377_8187_41C9_29F208BAE96C); this.mainPlayList.set('selectedIndex', 1)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_1CE0593E_3C76_D291_4199_CADED9942902",
   "yaw": -80.51,
   "pitch": -15.63,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 18.18
  }
 ],
 "data": {
  "label": "Arrow 01b"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 18.18,
   "yaw": -80.51,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30393EFE_3A60_D32B_41C8_007DD2068B4E_0_HS_0_0_0_map.gif",
      "width": 29,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -15.63
  }
 ],
 "id": "overlay_24B8E312_3C76_5691_41C2_A66CD33C71DA",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_30101FD7_3A60_3179_41C3_113097DF0D20, this.camera_59FB0C42_4377_8186_41C5_87B6C970F79A); this.mainPlayList.set('selectedIndex', 12)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_1CE0293E_3C76_D291_41C5_807D65B40A9F",
   "yaw": 80.44,
   "pitch": -6.02,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 18.77
  }
 ],
 "data": {
  "label": "Arrow 01b"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 18.77,
   "yaw": 80.44,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30393EFE_3A60_D32B_41C8_007DD2068B4E_0_HS_1_0_0_map.gif",
      "width": 29,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -6.02
  }
 ],
 "id": "overlay_253ABE08_3C76_6E71_41B3_57370E0A8C32",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_301AA404_3A61_D6DB_41BC_16DC0EC08525, this.camera_59ED8C38_4377_8183_41A8_B06A4DAF27FE); this.mainPlayList.set('selectedIndex', 23)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_1CE08940_3C76_D2F1_4190_48618A950858",
   "yaw": 173.17,
   "pitch": -13.47,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 15.29
  }
 ],
 "data": {
  "label": "Arrow 01b"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 15.29,
   "yaw": 173.17,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30393EFE_3A60_D32B_41C8_007DD2068B4E_0_HS_2_0_0_map.gif",
      "width": 29,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -13.47
  }
 ],
 "id": "overlay_2666E709_3C75_BE73_41A5_0779CECDD0CB",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "if(this.getGlobalAudio(this.audio_1C55F8BC_3CAA_7391_41CA_3A5EB9B8D9EF).get('state') == 'playing') { this.pauseGlobalAudio(this.audio_1C55F8BC_3CAA_7391_41CA_3A5EB9B8D9EF); } else { var src = this.playGlobalAudioWhilePlay(this.mainPlayList, 0, this.audio_1C55F8BC_3CAA_7391_41CA_3A5EB9B8D9EF); var stateChangeFunc = function(){ if(src.get('state') == 'playing'){ this.pauseGlobalAudios(src.get('id'), [src]); } else { this.resumeGlobalAudios(src.get('id')); src.unbind('stateChange', stateChangeFunc, this); } }; src.bind('stateChange', stateChangeFunc, this); }; this.showPopupPanoramaOverlay(this.popup_1C95EE49_3CAA_AEF3_41CA_105979E2BD23, {'pressedIconColor':'#888888','paddingTop':5,'rollOverBackgroundOpacity':0.3,'pressedBorderSize':0,'rollOverIconHeight':20,'backgroundOpacity':0.3,'iconHeight':20,'paddingBottom':5,'rollOverBorderSize':0,'backgroundColorDirection':'vertical','pressedBackgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconLineWidth':5,'iconColor':'#000000','iconWidth':20,'rollOverBackgroundColorDirection':'vertical','pressedIconLineWidth':5,'pressedBackgroundColorDirection':'vertical','iconLineWidth':5,'paddingLeft':5,'borderSize':0,'rollOverIconColor':'#666666','pressedIconHeight':20,'rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'rollOverBorderColor':'#000000','rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBackgroundOpacity':0.3,'borderColor':'#000000','paddingRight':5,'rollOverIconWidth':20,'backgroundColorRatios':[0,0.09803921568627451,1],'pressedIconWidth':20,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBorderColor':'#000000'}, null, null, null, null, this.audio_1C55F8BC_3CAA_7391_41CA_3A5EB9B8D9EF, true)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_1CE17940_3C76_D2F1_41C2_BAD76B4DDAE6",
   "yaw": 138.13,
   "pitch": 5.51,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 10.25
  }
 ],
 "data": {
  "label": "Info 02"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 10.25,
   "yaw": 138.13,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30393EFE_3A60_D32B_41C8_007DD2068B4E_0_HS_3_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": 5.51
  }
 ],
 "id": "overlay_2670CF31_3C7A_EE93_41B0_7415BF19EAE8",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_30156DC3_3A60_7159_41B2_BF1DCD2620F3, this.camera_590FCC2C_4377_8182_41C5_0E3666DECBCD); this.mainPlayList.set('selectedIndex', 26)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D5B5896_3DE7_1A19_41C8_85624E70F7A1",
   "yaw": 97.26,
   "pitch": -5.89,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 18.78
  }
 ],
 "data": {
  "label": "Arrow 01b"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 18.78,
   "yaw": 97.26,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_301A1AE5_3A60_3359_419A_2BB1EA00ADA6_0_HS_0_0_0_map.gif",
      "width": 29,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -5.89
  }
 ],
 "id": "overlay_0E7F652B_3DEF_0A0F_41C5_37E44D4D723C",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.showPopupPanoramaOverlay(this.popup_2D7CCF94_3F20_1276_41A8_4E34FA105A23, {'pressedIconColor':'#888888','paddingTop':5,'rollOverBackgroundOpacity':0.3,'pressedBorderSize':0,'rollOverIconHeight':20,'backgroundOpacity':0.3,'iconHeight':20,'paddingBottom':5,'rollOverBorderSize':0,'backgroundColorDirection':'vertical','pressedBackgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconLineWidth':5,'iconColor':'#000000','iconWidth':20,'rollOverBackgroundColorDirection':'vertical','pressedIconLineWidth':5,'pressedBackgroundColorDirection':'vertical','iconLineWidth':5,'paddingLeft':5,'borderSize':0,'rollOverIconColor':'#666666','pressedIconHeight':20,'rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'rollOverBorderColor':'#000000','rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBackgroundOpacity':0.3,'borderColor':'#000000','paddingRight':5,'rollOverIconWidth':20,'backgroundColorRatios':[0,0.09803921568627451,1],'pressedIconWidth':20,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBorderColor':'#000000'}, null, null, null, null, this.audio_31944733_3EF2_947F_41C8_A44EF4EBBF06, true)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D5CD896_3DE7_1A19_41C5_14A4C9FC6237",
   "yaw": 7.93,
   "pitch": 0.84,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 10.29
  }
 ],
 "data": {
  "label": "Info 02"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 10.29,
   "yaw": 7.93,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_301A1AE5_3A60_3359_419A_2BB1EA00ADA6_0_HS_1_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": 0.84
  }
 ],
 "id": "overlay_0A7A1E6C_3DEF_1608_41C3_71CAABA2510D",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_3018EDA0_3A60_51D8_41C5_079B6892BF39, this.camera_591D0C34_4377_8183_41D0_50C892CDCC5A); this.mainPlayList.set('selectedIndex', 6)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D5C8896_3DE7_1A19_41CB_0B880A944206",
   "yaw": -79.34,
   "pitch": -8.91,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 18.65
  }
 ],
 "data": {
  "label": "Arrow 01b"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 18.65,
   "yaw": -79.34,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_301A1AE5_3A60_3359_419A_2BB1EA00ADA6_0_HS_2_0_0_map.gif",
      "width": 29,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -8.91
  }
 ],
 "id": "overlay_0C7FED98_3DE9_1A08_41C9_8AB7C7ABDA5C",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_30125814_3A60_7EFF_41C1_BA78175DFD9A, this.camera_554C8CB1_4377_8282_41A3_30F688B009D5); this.mainPlayList.set('selectedIndex', 0)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_1CE3693E_3C76_D291_41CB_FABA529FA2FB",
   "yaw": -0.62,
   "pitch": -20.51,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 17.68
  }
 ],
 "data": {
  "label": "Arrow 01b"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 17.68,
   "yaw": -0.62,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3039FB63_3A60_F159_41A8_861FD51B8B07_0_HS_0_0_0_map.gif",
      "width": 29,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -20.51
  }
 ],
 "id": "overlay_2A8F712A_3C6A_F2B1_41C7_5C1A962EBA35",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_30193569_3A60_D129_41B1_6F9F5878D1DE, this.camera_55769CA8_4377_8283_41B1_C41683CA73AF); this.mainPlayList.set('selectedIndex', 3)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_1CE3393E_3C76_D291_41C2_BA034BB45559",
   "yaw": -82.23,
   "pitch": -12.89,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 18.4
  }
 ],
 "data": {
  "label": "Arrow 01b"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 18.4,
   "yaw": -82.23,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3039FB63_3A60_F159_41A8_861FD51B8B07_0_HS_1_0_0_map.gif",
      "width": 29,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -12.89
  }
 ],
 "id": "overlay_2B5B3EA5_3C6B_AFB2_419B_9180CAABFFEF",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_30393EFE_3A60_D32B_41C8_007DD2068B4E, this.camera_55727CA0_4377_8283_41B4_F0AF0C13FBD6); this.mainPlayList.set('selectedIndex', 2)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_1CE3893E_3C76_D291_41BF_2106014F57BB",
   "yaw": 112.98,
   "pitch": -12.13,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 18.45
  }
 ],
 "data": {
  "label": "Arrow 01b"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 18.45,
   "yaw": 112.98,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_3039FB63_3A60_F159_41A8_861FD51B8B07_0_HS_2_0_0_map.gif",
      "width": 29,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -12.13
  }
 ],
 "id": "overlay_2BEF22DC_3C6A_5791_41CB_457D1018E04C",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.showPopupPanoramaOverlay(this.popup_2E3ECE42_3EF3_B419_41B4_001908711480, {'pressedIconColor':'#888888','paddingTop':5,'rollOverBackgroundOpacity':0.3,'pressedBorderSize':0,'rollOverIconHeight':20,'backgroundOpacity':0.3,'iconHeight':20,'paddingBottom':5,'rollOverBorderSize':0,'backgroundColorDirection':'vertical','pressedBackgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconLineWidth':5,'iconColor':'#000000','iconWidth':20,'rollOverBackgroundColorDirection':'vertical','pressedIconLineWidth':5,'pressedBackgroundColorDirection':'vertical','iconLineWidth':5,'paddingLeft':5,'borderSize':0,'rollOverIconColor':'#666666','pressedIconHeight':20,'rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'rollOverBorderColor':'#000000','rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBackgroundOpacity':0.3,'borderColor':'#000000','paddingRight':5,'rollOverIconWidth':20,'backgroundColorRatios':[0,0.09803921568627451,1],'pressedIconWidth':20,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBorderColor':'#000000'}, null, null, null, null, this.audio_01516C96_3D59_3A19_41B1_C8568AF31169, true)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D692882_3DE7_1AF9_41CC_2231E0F3A85C",
   "yaw": -41.97,
   "pitch": 9.63,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 10.15
  }
 ],
 "data": {
  "label": "Info 02"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 10.15,
   "yaw": -41.97,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303725B1_3A60_3139_4194_6F26F51AB054_0_HS_0_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": 9.63
  }
 ],
 "id": "overlay_2A30EE08_3D59_7609_41C2_03445B3FB44F",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.showPopupPanoramaOverlay(this.popup_2F53EA26_3EF1_9C19_41C5_AF12676D4657, {'pressedIconColor':'#888888','paddingTop':5,'rollOverBackgroundOpacity':0.3,'pressedBorderSize':0,'rollOverIconHeight':20,'backgroundOpacity':0.3,'iconHeight':20,'paddingBottom':5,'rollOverBorderSize':0,'backgroundColorDirection':'vertical','pressedBackgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconLineWidth':5,'iconColor':'#000000','iconWidth':20,'rollOverBackgroundColorDirection':'vertical','pressedIconLineWidth':5,'pressedBackgroundColorDirection':'vertical','iconLineWidth':5,'paddingLeft':5,'borderSize':0,'rollOverIconColor':'#666666','pressedIconHeight':20,'rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'rollOverBorderColor':'#000000','rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBackgroundOpacity':0.3,'borderColor':'#000000','paddingRight':5,'rollOverIconWidth':20,'backgroundColorRatios':[0,0.09803921568627451,1],'pressedIconWidth':20,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBorderColor':'#000000'}, null, null, null, null, this.audio_2E68B6C7_3EF2_9427_41C9_259A958AD70A, true)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D6A9882_3DE7_1AF9_41A4_057DC8124D6F",
   "yaw": 26.12,
   "pitch": 5.37,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 10.25
  }
 ],
 "data": {
  "label": "Info 02"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 10.25,
   "yaw": 26.12,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303725B1_3A60_3139_4194_6F26F51AB054_0_HS_1_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": 5.37
  }
 ],
 "id": "overlay_2A2C8904_3D58_FBF9_41B9_26AE709D686C",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_30140BB7_3A60_5139_41C7_5FC9526895C3, this.camera_544699E7_4377_828E_41BF_40E2E68AC058); this.mainPlayList.set('selectedIndex', 8)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D8ABD3B_3DE9_FA0F_419E_8D256C82DB92",
   "yaw": -104.84,
   "pitch": -11.1,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "hfov": 16.84
  }
 ],
 "data": {
  "label": "Arrow 02b Left-Up"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 16.84,
   "yaw": -104.84,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_303725B1_3A60_3139_4194_6F26F51AB054_0_HS_2_0_0_map.gif",
      "width": 26,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -11.1
  }
 ],
 "id": "overlay_25732832_3D5F_1A18_41A5_597AEF454BE0",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_30393EFE_3A60_D32B_41C8_007DD2068B4E, this.camera_542F79F7_4377_828E_41C5_DF7598201082); this.mainPlayList.set('selectedIndex', 2)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D6A7882_3DE7_1AF9_41C1_71721EBA2125",
   "yaw": 90.67,
   "pitch": -13.16,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 18.38
  }
 ],
 "data": {
  "label": "Arrow 01b"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 18.38,
   "yaw": 90.67,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30101FD7_3A60_3179_41C3_113097DF0D20_0_HS_0_0_0_map.gif",
      "width": 29,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -13.16
  }
 ],
 "id": "overlay_2AB9C718_3D5F_1609_41BF_640207D24007",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_301A8930_3A60_3137_41CA_2A8C0FAC632E, this.camera_545269F2_4377_8287_41B5_6283DC9A7D08); this.mainPlayList.set('selectedIndex', 31)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "items": [
  {
   "image": "this.AnimatedImageResource_7D696882_3DE7_1AF9_41B3_A6DC5A0DFB53",
   "yaw": -86.89,
   "pitch": -9.18,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 18.63
  }
 ],
 "data": {
  "label": "Arrow 01b"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "maps": [
  {
   "hfov": 18.63,
   "yaw": -86.89,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30101FD7_3A60_3179_41C3_113097DF0D20_0_HS_1_0_0_map.gif",
      "width": 29,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -9.18
  }
 ],
 "id": "overlay_252C2345_3D59_0E7B_41BA_CFD4DF091AED",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "maps": [
  {
   "hfov": 8.9,
   "yaw": 133.46,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_30101FD7_3A60_3179_41C3_113097DF0D20_0_HS_2_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": 30.22
  }
 ],
 "data": {
  "label": "Info Red 02"
 },
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_7D6AD882_3DE7_1AF9_41BA_7E9A5603E5DC",
   "yaw": 133.46,
   "pitch": 30.22,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100,
   "hfov": 8.9
  }
 ],
 "id": "overlay_25CF2704_3D5B_17F9_41B3_07269883FE63",
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "children": [
  "this.Container_33618262_3C5A_56B1_41C9_382B2F7BF97C",
  "this.IconButton_33619262_3C5A_56B1_41C6_E4A7D5F1FAEA"
 ],
 "id": "Container_33607262_3C5A_56B1_41C5_F10D1CC9F766",
 "left": "0%",
 "backgroundOpacity": 0,
 "width": 66,
 "paddingBottom": 0,
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "paddingRight": 0,
 "overflow": "scroll",
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "top",
 "minHeight": 1,
 "propagateClick": true,
 "top": "0%",
 "scrollBarColor": "#000000",
 "minWidth": 1,
 "scrollBarOpacity": 0.5,
 "scrollBarVisible": "rollOver",
 "gap": 10,
 "horizontalAlign": "left",
 "layout": "absolute",
 "scrollBarMargin": 2,
 "height": "100%",
 "contentOpaque": false,
 "paddingTop": 0,
 "class": "Container",
 "shadow": false,
 "data": {
  "name": "- COLLAPSE"
 }
},
{
 "children": [
  "this.Container_3361C262_3C5A_56B1_41C5_23743570A379",
  "this.IconButton_33638262_3C5A_56B1_41C6_973F4171CF20"
 ],
 "id": "Container_3361A262_3C5A_56B1_41B4_6839ABA92A06",
 "backgroundOpacity": 0,
 "width": 330,
 "paddingBottom": 0,
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "paddingRight": 0,
 "right": 0,
 "overflow": "visible",
 "paddingLeft": 0,
 "borderSize": 0,
 "minHeight": 1,
 "propagateClick": false,
 "top": "0%",
 "verticalAlign": "top",
 "scrollBarColor": "#000000",
 "minWidth": 1,
 "scrollBarOpacity": 0.5,
 "scrollBarVisible": "rollOver",
 "gap": 10,
 "horizontalAlign": "left",
 "layout": "absolute",
 "scrollBarMargin": 2,
 "height": "100%",
 "contentOpaque": false,
 "paddingTop": 0,
 "class": "Container",
 "shadow": false,
 "data": {
  "name": "- EXPANDED"
 }
},
{
 "children": [
  "this.IconButton_2CBA6E3B_3F7D_3F86_41B3_1FDB6B1AA9C9",
  "this.IconButton_2CBA5E3B_3F7D_3F86_41C2_946F174C64DA",
  "this.IconButton_2CBA4E3B_3F7D_3F86_41B4_A1CD9200C228"
 ],
 "id": "Container_2CBA7E3B_3F7D_3F86_41BA_350E311083EB",
 "backgroundOpacity": 0,
 "width": 40,
 "paddingBottom": 0,
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "paddingRight": 0,
 "overflow": "hidden",
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 20,
 "propagateClick": false,
 "scrollBarColor": "#000000",
 "minWidth": 20,
 "scrollBarOpacity": 0.5,
 "scrollBarVisible": "rollOver",
 "gap": 4,
 "horizontalAlign": "center",
 "layout": "vertical",
 "scrollBarMargin": 2,
 "height": "100%",
 "contentOpaque": false,
 "paddingTop": 0,
 "class": "Container",
 "shadow": false,
 "data": {
  "name": "Container46345"
 }
},
{
 "frameDuration": 62,
 "id": "AnimatedImageResource_7D59B896_3DE7_1A19_41B0_54B18FE21DD2",
 "colCount": 3,
 "frameCount": 9,
 "levels": [
  {
   "url": "media/panorama_30E67D7E_3A60_312B_41C8_4684C9090882_0_HS_0_0.png",
   "width": 330,
   "class": "ImageResourceLevel",
   "height": 180
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 3
},
{
 "frameDuration": 62,
 "id": "AnimatedImageResource_7D58F896_3DE7_1A19_41A8_1405478AD801",
 "colCount": 3,
 "frameCount": 9,
 "levels": [
  {
   "url": "media/panorama_30E67D7E_3A60_312B_41C8_4684C9090882_0_HS_1_0.png",
   "width": 330,
   "class": "ImageResourceLevel",
   "height": 180
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 3
},
{
 "frameDuration": 41,
 "id": "AnimatedImageResource_7D586896_3DE7_1A19_41C3_FC899E6E570D",
 "colCount": 4,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_30E67D7E_3A60_312B_41C8_4684C9090882_0_HS_2_0.png",
   "width": 460,
   "class": "ImageResourceLevel",
   "height": 690
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "frameDuration": 62,
 "id": "AnimatedImageResource_7D65B882_3DE7_1AF9_4199_4C44A504BF3C",
 "colCount": 3,
 "frameCount": 9,
 "levels": [
  {
   "url": "media/panorama_313846DD_3A60_5369_41A7_DDA3DD5AAE59_0_HS_0_0.png",
   "width": 330,
   "class": "ImageResourceLevel",
   "height": 180
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 3
},
{
 "frameDuration": 41,
 "id": "AnimatedImageResource_7D657882_3DE7_1AF9_41CD_A324D48ADE5E",
 "colCount": 4,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_313846DD_3A60_5369_41A7_DDA3DD5AAE59_0_HS_1_0.png",
   "width": 400,
   "class": "ImageResourceLevel",
   "height": 360
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "frameDuration": 62,
 "id": "AnimatedImageResource_7D66C882_3DE7_1AF9_41C2_7D77C69F94F9",
 "colCount": 3,
 "frameCount": 9,
 "levels": [
  {
   "url": "media/panorama_313846DD_3A60_5369_41A7_DDA3DD5AAE59_0_HS_2_0.png",
   "width": 330,
   "class": "ImageResourceLevel",
   "height": 180
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 3
},
{
 "frameDuration": 41,
 "id": "AnimatedImageResource_7D665882_3DE7_1AF9_41BC_B16CDB52FB50",
 "colCount": 4,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_313846DD_3A60_5369_41A7_DDA3DD5AAE59_0_HS_3_0.png",
   "width": 460,
   "class": "ImageResourceLevel",
   "height": 690
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "frameDuration": 41,
 "id": "AnimatedImageResource_2D313D27_3F6B_5D8D_41C1_EBF91C3FB1C3",
 "colCount": 4,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_313846DD_3A60_5369_41A7_DDA3DD5AAE59_0_HS_4_0.png",
   "width": 460,
   "class": "ImageResourceLevel",
   "height": 690
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "frameDuration": 41,
 "id": "AnimatedImageResource_2D22C0E9_3E2C_183C_41CE_808C201A239D",
 "colCount": 4,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_313846DD_3A60_5369_41A7_DDA3DD5AAE59_0_HS_5_0.png",
   "width": 460,
   "class": "ImageResourceLevel",
   "height": 690
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "frameDuration": 62,
 "id": "AnimatedImageResource_7D5E3896_3DE7_1A19_41C7_7822B2F8D17A",
 "colCount": 3,
 "frameCount": 9,
 "levels": [
  {
   "url": "media/panorama_301A8930_3A60_3137_41CA_2A8C0FAC632E_0_HS_0_0.png",
   "width": 330,
   "class": "ImageResourceLevel",
   "height": 180
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 3
},
{
 "frameDuration": 41,
 "id": "AnimatedImageResource_7D5F9896_3DE7_1A19_41CE_6865D37AF7A2",
 "colCount": 4,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_301A8930_3A60_3137_41CA_2A8C0FAC632E_0_HS_1_0.png",
   "width": 460,
   "class": "ImageResourceLevel",
   "height": 690
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "frameDuration": 41,
 "id": "AnimatedImageResource_7D5F5896_3DE7_1A19_41B4_A009E2881D48",
 "colCount": 4,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_301A8930_3A60_3137_41CA_2A8C0FAC632E_0_HS_2_0.png",
   "width": 400,
   "class": "ImageResourceLevel",
   "height": 360
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "frameDuration": 41,
 "id": "AnimatedImageResource_7D586896_3DE7_1A19_41C5_620ECE6B5F09",
 "colCount": 4,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_303B1AF5_3A63_D339_41C2_0BC19F4940EE_0_HS_0_0.png",
   "width": 400,
   "class": "ImageResourceLevel",
   "height": 360
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "frameDuration": 41,
 "id": "AnimatedImageResource_7D59E896_3DE7_1A19_41C4_252205055373",
 "colCount": 4,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_303B1AF5_3A63_D339_41C2_0BC19F4940EE_0_HS_1_0.png",
   "width": 460,
   "class": "ImageResourceLevel",
   "height": 690
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "frameDuration": 62,
 "id": "AnimatedImageResource_7D40289E_3DE7_1A09_41CE_9B3907EAE90E",
 "colCount": 3,
 "frameCount": 9,
 "levels": [
  {
   "url": "media/panorama_30141129_3A60_5129_41A5_AA0A00CC4580_0_HS_0_0.png",
   "width": 330,
   "class": "ImageResourceLevel",
   "height": 180
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 3
},
{
 "frameDuration": 62,
 "id": "AnimatedImageResource_7D5F78A0_3DE7_1A39_41B1_67D7AA8F9083",
 "colCount": 3,
 "frameCount": 9,
 "levels": [
  {
   "url": "media/panorama_30141129_3A60_5129_41A5_AA0A00CC4580_0_HS_1_0.png",
   "width": 330,
   "class": "ImageResourceLevel",
   "height": 180
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 3
},
{
 "frameDuration": 41,
 "id": "AnimatedImageResource_2D0D6D27_3F6B_5D8D_41C8_05D2E386713C",
 "colCount": 4,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_30141129_3A60_5129_41A5_AA0A00CC4580_0_HS_2_0.png",
   "width": 460,
   "class": "ImageResourceLevel",
   "height": 690
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "frameDuration": 62,
 "id": "AnimatedImageResource_7D6FB88F_3DE7_1A08_41B6_6403762CB198",
 "colCount": 3,
 "frameCount": 9,
 "levels": [
  {
   "url": "media/panorama_3036D19A_3A60_31EB_41C7_382462CAA6D0_0_HS_0_0.png",
   "width": 330,
   "class": "ImageResourceLevel",
   "height": 180
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 3
},
{
 "frameDuration": 62,
 "id": "AnimatedImageResource_7D6F188F_3DE7_1A08_417C_5ED46A9576E5",
 "colCount": 3,
 "frameCount": 9,
 "levels": [
  {
   "url": "media/panorama_3036D19A_3A60_31EB_41C7_382462CAA6D0_0_HS_1_0.png",
   "width": 330,
   "class": "ImageResourceLevel",
   "height": 180
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 3
},
{
 "frameDuration": 41,
 "id": "AnimatedImageResource_2D3F4D27_3F6B_5D8D_41CA_FD6B4995F00A",
 "colCount": 4,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_3036D19A_3A60_31EB_41C7_382462CAA6D0_0_HS_2_0.png",
   "width": 460,
   "class": "ImageResourceLevel",
   "height": 690
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "frameDuration": 62,
 "id": "AnimatedImageResource_7D67E882_3DE7_1AF9_41CE_C145123E8C96",
 "colCount": 3,
 "frameCount": 9,
 "levels": [
  {
   "url": "media/panorama_3018EDA0_3A60_51D8_41C5_079B6892BF39_0_HS_0_0.png",
   "width": 330,
   "class": "ImageResourceLevel",
   "height": 180
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 3
},
{
 "frameDuration": 62,
 "id": "AnimatedImageResource_7D675882_3DE7_1AF9_41CA_155C8252D133",
 "colCount": 3,
 "frameCount": 9,
 "levels": [
  {
   "url": "media/panorama_3018EDA0_3A60_51D8_41C5_079B6892BF39_0_HS_1_0.png",
   "width": 330,
   "class": "ImageResourceLevel",
   "height": 180
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 3
},
{
 "frameDuration": 41,
 "id": "AnimatedImageResource_2D37AD27_3F6B_5D8D_41C9_B467E0C12C66",
 "colCount": 4,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_3018EDA0_3A60_51D8_41C5_079B6892BF39_0_HS_2_0.png",
   "width": 460,
   "class": "ImageResourceLevel",
   "height": 690
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "frameDuration": 41,
 "id": "AnimatedImageResource_7D52F88F_3DE7_1A08_41BA_2D73C04132E3",
 "colCount": 4,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_303941AF_3A60_5129_41CA_81B38E2078FF_0_HS_0_0.png",
   "width": 460,
   "class": "ImageResourceLevel",
   "height": 690
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "frameDuration": 62,
 "id": "AnimatedImageResource_7D50288F_3DE7_1A08_41C1_35295A3D625C",
 "colCount": 3,
 "frameCount": 9,
 "levels": [
  {
   "url": "media/panorama_303941AF_3A60_5129_41CA_81B38E2078FF_0_HS_1_0.png",
   "width": 330,
   "class": "ImageResourceLevel",
   "height": 180
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 3
},
{
 "frameDuration": 41,
 "id": "AnimatedImageResource_7D51E88F_3DE7_1A08_41C0_0FC4818F016F",
 "colCount": 4,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_303941AF_3A60_5129_41CA_81B38E2078FF_0_HS_2_0.png",
   "width": 400,
   "class": "ImageResourceLevel",
   "height": 360
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "frameDuration": 62,
 "id": "AnimatedImageResource_7D40C896_3DE7_1A19_41AF_A04C5A1CF137",
 "colCount": 3,
 "frameCount": 9,
 "levels": [
  {
   "url": "media/panorama_301AE895_3A61_DFF9_41AB_6A71B83D509D_0_HS_0_0.png",
   "width": 330,
   "class": "ImageResourceLevel",
   "height": 180
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 3
},
{
 "frameDuration": 62,
 "id": "AnimatedImageResource_7D409896_3DE7_1A19_41CE_4CF017060295",
 "colCount": 3,
 "frameCount": 9,
 "levels": [
  {
   "url": "media/panorama_301AE895_3A61_DFF9_41AB_6A71B83D509D_0_HS_1_0.png",
   "width": 330,
   "class": "ImageResourceLevel",
   "height": 180
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 3
},
{
 "frameDuration": 41,
 "id": "AnimatedImageResource_7D400896_3DE7_1A19_41CD_50B3806143CE",
 "colCount": 4,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_301AE895_3A61_DFF9_41AB_6A71B83D509D_0_HS_2_0.png",
   "width": 460,
   "class": "ImageResourceLevel",
   "height": 690
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "frameDuration": 62,
 "id": "AnimatedImageResource_7D5A4896_3DE7_1A19_41CE_AA9BC8EF1163",
 "colCount": 3,
 "frameCount": 9,
 "levels": [
  {
   "url": "media/panorama_303B0C8C_3A60_57EF_41C6_2BE1FA3875D0_0_HS_0_0.png",
   "width": 330,
   "class": "ImageResourceLevel",
   "height": 180
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 3
},
{
 "frameDuration": 62,
 "id": "AnimatedImageResource_7D5A2896_3DE7_1A19_41C2_329B5DFF6D15",
 "colCount": 3,
 "frameCount": 9,
 "levels": [
  {
   "url": "media/panorama_303B0C8C_3A60_57EF_41C6_2BE1FA3875D0_0_HS_1_0.png",
   "width": 330,
   "class": "ImageResourceLevel",
   "height": 180
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 3
},
{
 "frameDuration": 41,
 "id": "AnimatedImageResource_7D5BF896_3DE7_1A19_41CC_7B01D9E3C8BC",
 "colCount": 4,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_303B0C8C_3A60_57EF_41C6_2BE1FA3875D0_0_HS_2_0.png",
   "width": 460,
   "class": "ImageResourceLevel",
   "height": 690
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "frameDuration": 62,
 "id": "AnimatedImageResource_7D649882_3DE7_1AF9_41A5_0028A32C1EE4",
 "colCount": 3,
 "frameCount": 9,
 "levels": [
  {
   "url": "media/panorama_30133E48_3A60_3357_41CC_0EF7B37DF252_0_HS_0_0.png",
   "width": 330,
   "class": "ImageResourceLevel",
   "height": 180
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 3
},
{
 "frameDuration": 62,
 "id": "AnimatedImageResource_7D647882_3DE7_1AF9_41BB_A4648DF02F29",
 "colCount": 3,
 "frameCount": 9,
 "levels": [
  {
   "url": "media/panorama_30133E48_3A60_3357_41CC_0EF7B37DF252_0_HS_1_0.png",
   "width": 330,
   "class": "ImageResourceLevel",
   "height": 180
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 3
},
{
 "frameDuration": 41,
 "id": "AnimatedImageResource_7D643882_3DE7_1AF9_41C0_11614B8C5BDD",
 "colCount": 4,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_30133E48_3A60_3357_41CC_0EF7B37DF252_0_HS_2_0.png",
   "width": 460,
   "class": "ImageResourceLevel",
   "height": 690
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "frameDuration": 41,
 "id": "AnimatedImageResource_2D32ED27_3F6B_5D8D_41B4_2D154BBFE1E6",
 "colCount": 4,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_30133E48_3A60_3357_41CC_0EF7B37DF252_0_HS_3_0.png",
   "width": 460,
   "class": "ImageResourceLevel",
   "height": 690
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "frameDuration": 41,
 "id": "AnimatedImageResource_55D8D9BA_4377_8287_41CA_3948557E7024",
 "colCount": 4,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_3036FDB9_3A61_F129_41BE_AA107B11A049_0_HS_0_0.png",
   "width": 400,
   "class": "ImageResourceLevel",
   "height": 360
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "frameDuration": 41,
 "id": "AnimatedImageResource_55D819BA_4377_8287_41C7_B884F6F289AF",
 "colCount": 4,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_3036FDB9_3A61_F129_41BE_AA107B11A049_0_HS_1_0.png",
   "width": 400,
   "class": "ImageResourceLevel",
   "height": 360
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "frameDuration": 41,
 "id": "AnimatedImageResource_7DF69D42_3DE9_FA79_41C2_CC98473D8C8E",
 "colCount": 4,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_3036FDB9_3A61_F129_41BE_AA107B11A049_0_HS_2_0.png",
   "width": 400,
   "class": "ImageResourceLevel",
   "height": 360
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "frameDuration": 41,
 "id": "AnimatedImageResource_7DF53D42_3DE9_FA79_41C0_FA5C5804B4FC",
 "colCount": 4,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_3036FDB9_3A61_F129_41BE_AA107B11A049_0_HS_3_0.png",
   "width": 400,
   "class": "ImageResourceLevel",
   "height": 360
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "frameDuration": 62,
 "id": "AnimatedImageResource_7D88BD42_3DE9_FA79_41C5_F07C291DDE8E",
 "colCount": 3,
 "frameCount": 9,
 "levels": [
  {
   "url": "media/panorama_30132375_3A61_F139_419A_F9097618189F_0_HS_0_0.png",
   "width": 330,
   "class": "ImageResourceLevel",
   "height": 180
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 3
},
{
 "frameDuration": 41,
 "id": "AnimatedImageResource_7DF76D42_3DE9_FA79_41CA_C846582ED529",
 "colCount": 4,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_30132375_3A61_F139_419A_F9097618189F_0_HS_1_0.png",
   "width": 400,
   "class": "ImageResourceLevel",
   "height": 360
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "frameDuration": 62,
 "id": "AnimatedImageResource_7DF7CD42_3DE9_FA79_41A4_CE77B240830B",
 "colCount": 3,
 "frameCount": 9,
 "levels": [
  {
   "url": "media/panorama_30132375_3A61_F139_419A_F9097618189F_0_HS_2_0.png",
   "width": 330,
   "class": "ImageResourceLevel",
   "height": 180
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 3
},
{
 "frameDuration": 62,
 "id": "AnimatedImageResource_7D55888F_3DE7_1A08_41BD_5C17634AABB4",
 "colCount": 3,
 "frameCount": 9,
 "levels": [
  {
   "url": "media/panorama_3019B165_3A60_5159_41CB_87912C61EBBF_0_HS_0_0.png",
   "width": 330,
   "class": "ImageResourceLevel",
   "height": 180
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 3
},
{
 "frameDuration": 62,
 "id": "AnimatedImageResource_7D55688F_3DE7_1A08_41C3_040D976F1F20",
 "colCount": 3,
 "frameCount": 9,
 "levels": [
  {
   "url": "media/panorama_3019B165_3A60_5159_41CB_87912C61EBBF_0_HS_1_0.png",
   "width": 330,
   "class": "ImageResourceLevel",
   "height": 180
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 3
},
{
 "frameDuration": 41,
 "id": "AnimatedImageResource_7D56F892_3DE7_1A18_41CD_765097F7A8C6",
 "colCount": 4,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_3019B165_3A60_5159_41CB_87912C61EBBF_0_HS_2_0.png",
   "width": 460,
   "class": "ImageResourceLevel",
   "height": 690
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "frameDuration": 41,
 "id": "AnimatedImageResource_7DF17D42_3DE9_FA79_41C2_93FFD2601A27",
 "colCount": 4,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_303924C2_3A60_375B_41C2_466A9C01AFEB_0_HS_0_0.png",
   "width": 400,
   "class": "ImageResourceLevel",
   "height": 360
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "frameDuration": 41,
 "id": "AnimatedImageResource_2D3C7D27_3F6B_5D8D_41B1_4DB2C0EB88E9",
 "colCount": 4,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_303924C2_3A60_375B_41C2_466A9C01AFEB_0_HS_1_0.png",
   "width": 460,
   "class": "ImageResourceLevel",
   "height": 690
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "frameDuration": 41,
 "id": "AnimatedImageResource_7DF1FD42_3DE9_FA79_419D_20C02D8E52C4",
 "colCount": 4,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_303924C2_3A60_375B_41C2_466A9C01AFEB_0_HS_2_0.png",
   "width": 400,
   "class": "ImageResourceLevel",
   "height": 360
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "frameDuration": 41,
 "id": "AnimatedImageResource_2D03DD27_3F6B_5D8D_41C0_5B9F2BEB8359",
 "colCount": 4,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_303924C2_3A60_375B_41C2_466A9C01AFEB_0_HS_3_0.png",
   "width": 460,
   "class": "ImageResourceLevel",
   "height": 690
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "frameDuration": 62,
 "id": "AnimatedImageResource_7D50488F_3DE7_1A08_419B_DB0CDDFFC830",
 "colCount": 3,
 "frameCount": 9,
 "levels": [
  {
   "url": "media/panorama_30136B27_3A60_32D9_41C4_E3B499C62CEF_0_HS_0_0.png",
   "width": 330,
   "class": "ImageResourceLevel",
   "height": 180
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 3
},
{
 "frameDuration": 41,
 "id": "AnimatedImageResource_7D51C88F_3DE7_1A08_41B9_2F5F446C9C0C",
 "colCount": 4,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_30136B27_3A60_32D9_41C4_E3B499C62CEF_0_HS_1_0.png",
   "width": 400,
   "class": "ImageResourceLevel",
   "height": 360
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "frameDuration": 41,
 "id": "AnimatedImageResource_7D51A88F_3DE7_1A08_41BD_C7E7DC6256BC",
 "colCount": 4,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_30136B27_3A60_32D9_41C4_E3B499C62CEF_0_HS_2_0.png",
   "width": 460,
   "class": "ImageResourceLevel",
   "height": 690
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "frameDuration": 62,
 "id": "AnimatedImageResource_7D51088F_3DE7_1A08_41AF_A8F5D30F6679",
 "colCount": 3,
 "frameCount": 9,
 "levels": [
  {
   "url": "media/panorama_30136B27_3A60_32D9_41C4_E3B499C62CEF_0_HS_3_0.png",
   "width": 330,
   "class": "ImageResourceLevel",
   "height": 180
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 3
},
{
 "frameDuration": 62,
 "id": "AnimatedImageResource_7D54D88F_3DE7_1A08_41A4_F3F4427E7ED1",
 "colCount": 3,
 "frameCount": 9,
 "levels": [
  {
   "url": "media/panorama_303913B8_3A60_5137_41C5_E96D274A26E9_0_HS_0_0.png",
   "width": 330,
   "class": "ImageResourceLevel",
   "height": 180
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 3
},
{
 "frameDuration": 41,
 "id": "AnimatedImageResource_7D54B88F_3DE7_1A08_41B4_7A7E9B16B995",
 "colCount": 4,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_303913B8_3A60_5137_41C5_E96D274A26E9_0_HS_1_0.png",
   "width": 460,
   "class": "ImageResourceLevel",
   "height": 690
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "frameDuration": 62,
 "id": "AnimatedImageResource_7D54088F_3DE7_1A08_41C2_D86E6E9407E3",
 "colCount": 3,
 "frameCount": 9,
 "levels": [
  {
   "url": "media/panorama_303913B8_3A60_5137_41C5_E96D274A26E9_0_HS_2_0.png",
   "width": 330,
   "class": "ImageResourceLevel",
   "height": 180
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 3
},
{
 "frameDuration": 62,
 "id": "AnimatedImageResource_7D68C882_3DE7_1AF9_41C6_DDA26CB14A91",
 "colCount": 3,
 "frameCount": 9,
 "levels": [
  {
   "url": "media/panorama_3004D1FB_3A60_5129_419B_DFA67A89D712_0_HS_0_0.png",
   "width": 330,
   "class": "ImageResourceLevel",
   "height": 180
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 3
},
{
 "frameDuration": 62,
 "id": "AnimatedImageResource_7D68A882_3DE7_1AF9_4198_866E16A1DC6C",
 "colCount": 3,
 "frameCount": 9,
 "levels": [
  {
   "url": "media/panorama_3004D1FB_3A60_5129_419B_DFA67A89D712_0_HS_1_0.png",
   "width": 330,
   "class": "ImageResourceLevel",
   "height": 180
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 3
},
{
 "frameDuration": 41,
 "id": "AnimatedImageResource_2D36FD27_3F6B_5D8D_41A8_4EDA58DB3F4F",
 "colCount": 4,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_3004D1FB_3A60_5129_419B_DFA67A89D712_0_HS_2_0.png",
   "width": 460,
   "class": "ImageResourceLevel",
   "height": 690
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "frameDuration": 62,
 "id": "AnimatedImageResource_7D6A4882_3DE7_1AF9_4190_9C260D3F46AB",
 "colCount": 3,
 "frameCount": 9,
 "levels": [
  {
   "url": "media/panorama_30369998_3A61_D1F7_41C4_CF8E47ED4B09_0_HS_0_0.png",
   "width": 330,
   "class": "ImageResourceLevel",
   "height": 180
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 3
},
{
 "frameDuration": 62,
 "id": "AnimatedImageResource_7D6A3882_3DE7_1AF9_41BF_2E18CCE45341",
 "colCount": 3,
 "frameCount": 9,
 "levels": [
  {
   "url": "media/panorama_30369998_3A61_D1F7_41C4_CF8E47ED4B09_0_HS_1_0.png",
   "width": 330,
   "class": "ImageResourceLevel",
   "height": 180
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 3
},
{
 "frameDuration": 41,
 "id": "AnimatedImageResource_7D6B9882_3DE7_1AF9_41C7_731217B7B49A",
 "colCount": 4,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_30369998_3A61_D1F7_41C4_CF8E47ED4B09_0_HS_2_0.png",
   "width": 460,
   "class": "ImageResourceLevel",
   "height": 690
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "frameDuration": 62,
 "id": "AnimatedImageResource_012C5E2B_3DDB_760F_4191_CB36C721504E",
 "colCount": 3,
 "frameCount": 9,
 "levels": [
  {
   "url": "media/panorama_30369998_3A61_D1F7_41C4_CF8E47ED4B09_0_HS_3_0.png",
   "width": 330,
   "class": "ImageResourceLevel",
   "height": 180
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 3
},
{
 "frameDuration": 62,
 "id": "AnimatedImageResource_7D683882_3DE7_1AF9_41A2_281DC7EC51A9",
 "colCount": 3,
 "frameCount": 9,
 "levels": [
  {
   "url": "media/panorama_30140BB7_3A60_5139_41C7_5FC9526895C3_0_HS_0_0.png",
   "width": 330,
   "class": "ImageResourceLevel",
   "height": 180
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 3
},
{
 "frameDuration": 41,
 "id": "AnimatedImageResource_7D699882_3DE7_1AF9_41C0_EC1F465BBAB8",
 "colCount": 4,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_30140BB7_3A60_5139_41C7_5FC9526895C3_0_HS_1_0.png",
   "width": 400,
   "class": "ImageResourceLevel",
   "height": 360
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "frameDuration": 41,
 "id": "AnimatedImageResource_2D35FD27_3F6B_5D8D_41A9_F00AFB8CDA04",
 "colCount": 4,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_30140BB7_3A60_5139_41C7_5FC9526895C3_0_HS_2_0.png",
   "width": 460,
   "class": "ImageResourceLevel",
   "height": 690
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "frameDuration": 41,
 "id": "AnimatedImageResource_7D56A892_3DE7_1A18_41A4_ACEBE10C3196",
 "colCount": 4,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_303AE719_3A63_D2E9_41CD_1427C7646CF9_0_HS_0_0.png",
   "width": 460,
   "class": "ImageResourceLevel",
   "height": 690
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "frameDuration": 62,
 "id": "AnimatedImageResource_7D560896_3DE7_1A19_41AF_80C9F32127D6",
 "colCount": 3,
 "frameCount": 9,
 "levels": [
  {
   "url": "media/panorama_303AE719_3A63_D2E9_41CD_1427C7646CF9_0_HS_1_0.png",
   "width": 330,
   "class": "ImageResourceLevel",
   "height": 180
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 3
},
{
 "frameDuration": 62,
 "id": "AnimatedImageResource_7D57F896_3DE7_1A19_41C9_099E22F2E00F",
 "colCount": 3,
 "frameCount": 9,
 "levels": [
  {
   "url": "media/panorama_303AE719_3A63_D2E9_41CD_1427C7646CF9_0_HS_2_0.png",
   "width": 330,
   "class": "ImageResourceLevel",
   "height": 180
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 3
},
{
 "frameDuration": 62,
 "id": "AnimatedImageResource_7D638882_3DE7_1AF9_41BF_B45FB29DA2C0",
 "colCount": 3,
 "frameCount": 9,
 "levels": [
  {
   "url": "media/panorama_30193569_3A60_D129_41B1_6F9F5878D1DE_0_HS_0_0.png",
   "width": 330,
   "class": "ImageResourceLevel",
   "height": 180
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 3
},
{
 "frameDuration": 62,
 "id": "AnimatedImageResource_7D637882_3DE7_1AF9_41A3_709A614A290B",
 "colCount": 3,
 "frameCount": 9,
 "levels": [
  {
   "url": "media/panorama_30193569_3A60_D129_41B1_6F9F5878D1DE_0_HS_1_0.png",
   "width": 330,
   "class": "ImageResourceLevel",
   "height": 180
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 3
},
{
 "frameDuration": 41,
 "id": "AnimatedImageResource_7D633882_3DE7_1AF9_41A5_D2CA693B2E0B",
 "colCount": 4,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_30193569_3A60_D129_41B1_6F9F5878D1DE_0_HS_2_0.png",
   "width": 460,
   "class": "ImageResourceLevel",
   "height": 690
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "frameDuration": 62,
 "id": "AnimatedImageResource_7D5D0896_3DE7_1A19_4147_FA535C8C977C",
 "colCount": 3,
 "frameCount": 9,
 "levels": [
  {
   "url": "media/panorama_303B367B_3A60_5329_41CB_C786100FBECB_0_HS_0_0.png",
   "width": 330,
   "class": "ImageResourceLevel",
   "height": 180
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 3
},
{
 "frameDuration": 41,
 "id": "AnimatedImageResource_7D5E8896_3DE7_1A19_41C8_B455527C0E28",
 "colCount": 4,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_303B367B_3A60_5329_41CB_C786100FBECB_0_HS_1_0.png",
   "width": 460,
   "class": "ImageResourceLevel",
   "height": 690
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "frameDuration": 62,
 "id": "AnimatedImageResource_7D5E4896_3DE7_1A19_418B_3C7B1EB9EF90",
 "colCount": 3,
 "frameCount": 9,
 "levels": [
  {
   "url": "media/panorama_303B367B_3A60_5329_41CB_C786100FBECB_0_HS_2_0.png",
   "width": 330,
   "class": "ImageResourceLevel",
   "height": 180
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 3
},
{
 "frameDuration": 62,
 "id": "AnimatedImageResource_357FE2AB_3A95_611A_41C9_F55AE56386F4",
 "colCount": 3,
 "frameCount": 9,
 "levels": [
  {
   "url": "media/panorama_30125814_3A60_7EFF_41C1_BA78175DFD9A_1_HS_0_0.png",
   "width": 330,
   "class": "ImageResourceLevel",
   "height": 180
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 3
},
{
 "frameDuration": 62,
 "id": "AnimatedImageResource_7D59C896_3DE7_1A19_41C7_60DD9BF8FDF7",
 "colCount": 3,
 "frameCount": 9,
 "levels": [
  {
   "url": "media/panorama_30156DC3_3A60_7159_41B2_BF1DCD2620F3_0_HS_0_0.png",
   "width": 330,
   "class": "ImageResourceLevel",
   "height": 180
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 3
},
{
 "frameDuration": 62,
 "id": "AnimatedImageResource_7D59A896_3DE7_1A19_41B5_10139ECED965",
 "colCount": 3,
 "frameCount": 9,
 "levels": [
  {
   "url": "media/panorama_30156DC3_3A60_7159_41B2_BF1DCD2620F3_0_HS_1_0.png",
   "width": 330,
   "class": "ImageResourceLevel",
   "height": 180
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 3
},
{
 "frameDuration": 41,
 "id": "AnimatedImageResource_7D590896_3DE7_1A19_41AB_FE5BF84EE81B",
 "colCount": 4,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_30156DC3_3A60_7159_41B2_BF1DCD2620F3_0_HS_2_0.png",
   "width": 400,
   "class": "ImageResourceLevel",
   "height": 360
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "frameDuration": 41,
 "id": "AnimatedImageResource_7D5AE896_3DE7_1A19_41C1_8DD5B92E70D3",
 "colCount": 4,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_30156DC3_3A60_7159_41B2_BF1DCD2620F3_0_HS_3_0.png",
   "width": 460,
   "class": "ImageResourceLevel",
   "height": 690
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "frameDuration": 41,
 "id": "AnimatedImageResource_7DF5CD42_3DE9_FA79_41C0_4C3908E37957",
 "colCount": 4,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_3011E7B9_3A61_D129_41C9_32DDEDC460E4_0_HS_0_0.png",
   "width": 400,
   "class": "ImageResourceLevel",
   "height": 360
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "frameDuration": 41,
 "id": "AnimatedImageResource_7D6FE88F_3DE7_1A08_4174_D67C545EDCD5",
 "colCount": 4,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_3011E7B9_3A61_D129_41C9_32DDEDC460E4_0_HS_1_0.png",
   "width": 460,
   "class": "ImageResourceLevel",
   "height": 690
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "frameDuration": 41,
 "id": "AnimatedImageResource_7D52388F_3DE7_1A08_41CB_84D035792449",
 "colCount": 4,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_301E4961_3A60_3159_41BF_5D418350142A_0_HS_0_0.png",
   "width": 460,
   "class": "ImageResourceLevel",
   "height": 690
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "frameDuration": 41,
 "id": "AnimatedImageResource_7D53E88F_3DE7_1A08_41BD_8C1E696AAEE3",
 "colCount": 4,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_301E4961_3A60_3159_41BF_5D418350142A_0_HS_1_0.png",
   "width": 460,
   "class": "ImageResourceLevel",
   "height": 690
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "frameDuration": 41,
 "id": "AnimatedImageResource_7D53A88F_3DE7_1A08_41C9_68356B1A3282",
 "colCount": 4,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_301E4961_3A60_3159_41BF_5D418350142A_0_HS_2_0.png",
   "width": 460,
   "class": "ImageResourceLevel",
   "height": 690
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "frameDuration": 62,
 "id": "AnimatedImageResource_7D53788F_3DE7_1A08_41AF_53DAD955C7EF",
 "colCount": 3,
 "frameCount": 9,
 "levels": [
  {
   "url": "media/panorama_301E4961_3A60_3159_41BF_5D418350142A_0_HS_3_0.png",
   "width": 330,
   "class": "ImageResourceLevel",
   "height": 180
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 3
},
{
 "frameDuration": 41,
 "id": "AnimatedImageResource_7D5C5896_3DE7_1A19_41C7_3CCE93542C6C",
 "colCount": 4,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_30155A2A_3A60_D32B_41C7_36DFBC36FE35_0_HS_0_0.png",
   "width": 400,
   "class": "ImageResourceLevel",
   "height": 360
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "frameDuration": 41,
 "id": "AnimatedImageResource_7D5DD896_3DE7_1A19_41C1_B48C8488ED9B",
 "colCount": 4,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_30155A2A_3A60_D32B_41C7_36DFBC36FE35_0_HS_1_0.png",
   "width": 460,
   "class": "ImageResourceLevel",
   "height": 690
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "frameDuration": 62,
 "id": "AnimatedImageResource_7D5D9896_3DE7_1A19_41BA_E648736DBD8C",
 "colCount": 3,
 "frameCount": 9,
 "levels": [
  {
   "url": "media/panorama_30155A2A_3A60_D32B_41C7_36DFBC36FE35_0_HS_2_0.png",
   "width": 330,
   "class": "ImageResourceLevel",
   "height": 180
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 3
},
{
 "frameDuration": 62,
 "id": "AnimatedImageResource_7D576896_3DE7_1A19_41BD_E0DCC3D02D98",
 "colCount": 3,
 "frameCount": 9,
 "levels": [
  {
   "url": "media/panorama_301AA404_3A61_D6DB_41BC_16DC0EC08525_0_HS_0_0.png",
   "width": 330,
   "class": "ImageResourceLevel",
   "height": 180
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 3
},
{
 "frameDuration": 62,
 "id": "AnimatedImageResource_7D58E896_3DE7_1A19_41C5_3195DC4D2E85",
 "colCount": 3,
 "frameCount": 9,
 "levels": [
  {
   "url": "media/panorama_301AA404_3A61_D6DB_41BC_16DC0EC08525_0_HS_1_0.png",
   "width": 330,
   "class": "ImageResourceLevel",
   "height": 180
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 3
},
{
 "frameDuration": 41,
 "id": "AnimatedImageResource_7D58B896_3DE7_1A19_41C6_F3770C993479",
 "colCount": 4,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_301AA404_3A61_D6DB_41BC_16DC0EC08525_0_HS_2_0.png",
   "width": 460,
   "class": "ImageResourceLevel",
   "height": 690
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "frameDuration": 62,
 "id": "AnimatedImageResource_1CE0593E_3C76_D291_4199_CADED9942902",
 "colCount": 3,
 "frameCount": 9,
 "levels": [
  {
   "url": "media/panorama_30393EFE_3A60_D32B_41C8_007DD2068B4E_0_HS_0_0.png",
   "width": 330,
   "class": "ImageResourceLevel",
   "height": 180
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 3
},
{
 "frameDuration": 62,
 "id": "AnimatedImageResource_1CE0293E_3C76_D291_41C5_807D65B40A9F",
 "colCount": 3,
 "frameCount": 9,
 "levels": [
  {
   "url": "media/panorama_30393EFE_3A60_D32B_41C8_007DD2068B4E_0_HS_1_0.png",
   "width": 330,
   "class": "ImageResourceLevel",
   "height": 180
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 3
},
{
 "frameDuration": 62,
 "id": "AnimatedImageResource_1CE08940_3C76_D2F1_4190_48618A950858",
 "colCount": 3,
 "frameCount": 9,
 "levels": [
  {
   "url": "media/panorama_30393EFE_3A60_D32B_41C8_007DD2068B4E_0_HS_2_0.png",
   "width": 330,
   "class": "ImageResourceLevel",
   "height": 180
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 3
},
{
 "frameDuration": 41,
 "id": "AnimatedImageResource_1CE17940_3C76_D2F1_41C2_BAD76B4DDAE6",
 "colCount": 4,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_30393EFE_3A60_D32B_41C8_007DD2068B4E_0_HS_3_0.png",
   "width": 460,
   "class": "ImageResourceLevel",
   "height": 690
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "frameDuration": 62,
 "id": "AnimatedImageResource_7D5B5896_3DE7_1A19_41C8_85624E70F7A1",
 "colCount": 3,
 "frameCount": 9,
 "levels": [
  {
   "url": "media/panorama_301A1AE5_3A60_3359_419A_2BB1EA00ADA6_0_HS_0_0.png",
   "width": 330,
   "class": "ImageResourceLevel",
   "height": 180
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 3
},
{
 "frameDuration": 41,
 "id": "AnimatedImageResource_7D5CD896_3DE7_1A19_41C5_14A4C9FC6237",
 "colCount": 4,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_301A1AE5_3A60_3359_419A_2BB1EA00ADA6_0_HS_1_0.png",
   "width": 460,
   "class": "ImageResourceLevel",
   "height": 690
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "frameDuration": 62,
 "id": "AnimatedImageResource_7D5C8896_3DE7_1A19_41CB_0B880A944206",
 "colCount": 3,
 "frameCount": 9,
 "levels": [
  {
   "url": "media/panorama_301A1AE5_3A60_3359_419A_2BB1EA00ADA6_0_HS_2_0.png",
   "width": 330,
   "class": "ImageResourceLevel",
   "height": 180
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 3
},
{
 "frameDuration": 62,
 "id": "AnimatedImageResource_1CE3693E_3C76_D291_41CB_FABA529FA2FB",
 "colCount": 3,
 "frameCount": 9,
 "levels": [
  {
   "url": "media/panorama_3039FB63_3A60_F159_41A8_861FD51B8B07_0_HS_0_0.png",
   "width": 330,
   "class": "ImageResourceLevel",
   "height": 180
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 3
},
{
 "frameDuration": 62,
 "id": "AnimatedImageResource_1CE3393E_3C76_D291_41C2_BA034BB45559",
 "colCount": 3,
 "frameCount": 9,
 "levels": [
  {
   "url": "media/panorama_3039FB63_3A60_F159_41A8_861FD51B8B07_0_HS_1_0.png",
   "width": 330,
   "class": "ImageResourceLevel",
   "height": 180
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 3
},
{
 "frameDuration": 62,
 "id": "AnimatedImageResource_1CE3893E_3C76_D291_41BF_2106014F57BB",
 "colCount": 3,
 "frameCount": 9,
 "levels": [
  {
   "url": "media/panorama_3039FB63_3A60_F159_41A8_861FD51B8B07_0_HS_2_0.png",
   "width": 330,
   "class": "ImageResourceLevel",
   "height": 180
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 3
},
{
 "frameDuration": 41,
 "id": "AnimatedImageResource_7D692882_3DE7_1AF9_41CC_2231E0F3A85C",
 "colCount": 4,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_303725B1_3A60_3139_4194_6F26F51AB054_0_HS_0_0.png",
   "width": 460,
   "class": "ImageResourceLevel",
   "height": 690
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "frameDuration": 41,
 "id": "AnimatedImageResource_7D6A9882_3DE7_1AF9_41A4_057DC8124D6F",
 "colCount": 4,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_303725B1_3A60_3139_4194_6F26F51AB054_0_HS_1_0.png",
   "width": 460,
   "class": "ImageResourceLevel",
   "height": 690
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "frameDuration": 41,
 "id": "AnimatedImageResource_7D8ABD3B_3DE9_FA0F_419E_8D256C82DB92",
 "colCount": 4,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_303725B1_3A60_3139_4194_6F26F51AB054_0_HS_2_0.png",
   "width": 400,
   "class": "ImageResourceLevel",
   "height": 360
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "frameDuration": 62,
 "id": "AnimatedImageResource_7D6A7882_3DE7_1AF9_41C1_71721EBA2125",
 "colCount": 3,
 "frameCount": 9,
 "levels": [
  {
   "url": "media/panorama_30101FD7_3A60_3179_41C3_113097DF0D20_0_HS_0_0.png",
   "width": 330,
   "class": "ImageResourceLevel",
   "height": 180
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 3
},
{
 "frameDuration": 62,
 "id": "AnimatedImageResource_7D696882_3DE7_1AF9_41B3_A6DC5A0DFB53",
 "colCount": 3,
 "frameCount": 9,
 "levels": [
  {
   "url": "media/panorama_30101FD7_3A60_3179_41C3_113097DF0D20_0_HS_1_0.png",
   "width": 330,
   "class": "ImageResourceLevel",
   "height": 180
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 3
},
{
 "frameDuration": 41,
 "id": "AnimatedImageResource_7D6AD882_3DE7_1AF9_41BA_7E9A5603E5DC",
 "colCount": 4,
 "frameCount": 24,
 "levels": [
  {
   "url": "media/panorama_30101FD7_3A60_3179_41C3_113097DF0D20_0_HS_2_0.png",
   "width": 680,
   "class": "ImageResourceLevel",
   "height": 1020
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6
},
{
 "id": "Container_33618262_3C5A_56B1_41C9_382B2F7BF97C",
 "left": "0%",
 "backgroundOpacity": 0.4,
 "width": 36,
 "paddingBottom": 0,
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "paddingRight": 0,
 "overflow": "scroll",
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "top",
 "minHeight": 1,
 "propagateClick": true,
 "top": "0%",
 "backgroundColorRatios": [
  0
 ],
 "scrollBarColor": "#000000",
 "minWidth": 1,
 "backgroundColor": [
  "#000000"
 ],
 "scrollBarVisible": "rollOver",
 "gap": 10,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "layout": "absolute",
 "scrollBarMargin": 2,
 "scrollBarOpacity": 0.5,
 "contentOpaque": false,
 "class": "Container",
 "paddingTop": 0,
 "shadow": false,
 "height": "100%",
 "data": {
  "name": "Container black"
 }
},
{
 "maxHeight": 80,
 "maxWidth": 80,
 "id": "IconButton_33619262_3C5A_56B1_41C6_E4A7D5F1FAEA",
 "left": 10,
 "backgroundOpacity": 0,
 "width": 50,
 "paddingBottom": 0,
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverIconURL": "skin/IconButton_33619262_3C5A_56B1_41C6_E4A7D5F1FAEA_rollover.png",
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "top": "40%",
 "bottom": "40%",
 "minWidth": 1,
 "mode": "push",
 "click": "this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, true, 0, this.effect_49B5BB1B_570B_6EC6_41BA_9E76A2F95A16, 'showEffect', false); this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, false, 0, this.effect_49353574_570C_A542_41D0_43B05AC58F9B, 'hideEffect', false)",
 "horizontalAlign": "center",
 "transparencyActive": true,
 "paddingTop": 0,
 "class": "IconButton",
 "shadow": false,
 "iconURL": "skin/IconButton_33619262_3C5A_56B1_41C6_E4A7D5F1FAEA.png",
 "cursor": "hand",
 "data": {
  "name": "IconButton arrow"
 }
},
{
 "children": [
  "this.Container_3361D262_3C5A_56B1_41C1_227532A7D3E9"
 ],
 "id": "Container_3361C262_3C5A_56B1_41C5_23743570A379",
 "left": "0%",
 "backgroundOpacity": 0.3,
 "width": "90%",
 "paddingBottom": 0,
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "paddingRight": 0,
 "overflow": "scroll",
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "top",
 "minHeight": 1,
 "propagateClick": false,
 "top": "0%",
 "backgroundColorRatios": [
  0,
  1
 ],
 "scrollBarColor": "#000000",
 "minWidth": 1,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "scrollBarVisible": "rollOver",
 "gap": 10,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "layout": "absolute",
 "scrollBarMargin": 2,
 "scrollBarOpacity": 0.5,
 "contentOpaque": false,
 "class": "Container",
 "paddingTop": 0,
 "shadow": false,
 "height": "100%",
 "data": {
  "name": "Container"
 }
},
{
 "maxHeight": 50,
 "maxWidth": 50,
 "id": "IconButton_33638262_3C5A_56B1_41C6_973F4171CF20",
 "backgroundOpacity": 0,
 "width": 50,
 "paddingBottom": 0,
 "right": 9,
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverIconURL": "skin/IconButton_33638262_3C5A_56B1_41C6_973F4171CF20_rollover.png",
 "paddingLeft": 0,
 "borderSize": 0,
 "minHeight": 1,
 "propagateClick": true,
 "top": "40%",
 "bottom": "40%",
 "verticalAlign": "middle",
 "minWidth": 1,
 "mode": "push",
 "click": "this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_2C352674_3AA1_EE57_41A1_BD5B5FE304A0, 'hideEffect', false); this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_4983BDE0_570B_E541_41B3_32D6394D0ACC, 'showEffect', false)",
 "horizontalAlign": "center",
 "transparencyActive": true,
 "paddingTop": 0,
 "class": "IconButton",
 "shadow": false,
 "iconURL": "skin/IconButton_33638262_3C5A_56B1_41C6_973F4171CF20.png",
 "cursor": "hand",
 "data": {
  "name": "IconButton collapse"
 }
},
{
 "children": [
  "this.Container_3361F262_3C5A_56B1_41C5_4A81105CCFDE",
  "this.Container_3362E262_3C5A_56B1_41B2_31B088647758",
  "this.Container_3363C262_3C5A_56B1_41CC_802CEB32F55C",
  "this.Container_33622262_3C5A_56B1_41C8_BDE90F7E206F",
  "this.Container_3362A262_3C5A_56B1_41B6_3A914B627AAD",
  "this.Container_33611262_3C5A_56B1_4189_FDCF44FC2E63",
  "this.Container_33621262_3C5A_56B1_41CD_64B1978F83A8",
  "this.Container_33631262_3C5A_56B1_41C7_D2AA0B73207A",
  "this.Image_2CD4EE82_3C5A_6E71_41CC_3D1159117F8B"
 ],
 "id": "Container_3361D262_3C5A_56B1_41C1_227532A7D3E9",
 "left": "0%",
 "backgroundOpacity": 0.7,
 "width": "100%",
 "paddingBottom": 40,
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "paddingRight": 40,
 "overflow": "scroll",
 "paddingLeft": 40,
 "borderSize": 0,
 "verticalAlign": "top",
 "minHeight": 1,
 "propagateClick": true,
 "top": "0%",
 "backgroundColorRatios": [
  0
 ],
 "scrollBarColor": "#000000",
 "minWidth": 1,
 "backgroundColor": [
  "#000000"
 ],
 "scrollBarVisible": "rollOver",
 "gap": 10,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "layout": "absolute",
 "scrollBarMargin": 2,
 "scrollBarOpacity": 0.5,
 "contentOpaque": false,
 "class": "Container",
 "paddingTop": 40,
 "shadow": false,
 "height": "100%",
 "data": {
  "name": "- Buttons set"
 }
},
{
 "children": [
  "this.Button_3362B262_3C5A_56B1_41BE_BA5ED70772F0",
  "this.Container_33610262_3C5A_56B1_41A3_2F827EA414CA",
  "this.Button_33611262_3C5A_56B1_41CB_DC01824B1BB4",
  "this.Container_33612262_3C5A_56B1_41C6_DF8E9F1D4043",
  "this.Button_33613262_3C5A_56B1_41CD_C448C302D87C",
  "this.Container_33614262_3C5A_56B1_41AC_7694F7171A0D",
  "this.Button_33615262_3C5A_56B1_41C8_7D30DB519B18",
  "this.Container_33616262_3C5A_56B1_41C1_03984AEEC840",
  "this.Button_33617262_3C5A_56B1_41AD_3ECEB43EE8BC",
  "this.Container_33628262_3C5A_56B1_41B3_38524D35A86E",
  "this.Button_33629262_3C5A_56B1_41BE_B772274D96E6",
  "this.Container_3362A262_3C5A_56B1_41C9_73F4A1A91F57",
  "this.Container_3362C262_3C5A_56B1_41C0_ECF408215638",
  "this.Container_2FE18F70_3C56_AE91_41AF_5E843B2A4E47",
  "this.Container_281B0CBE_3C56_F391_4178_75696EF3467F",
  "this.Container_2FA05670_3C56_FE91_41BC_3E9DBC524E43"
 ],
 "id": "Container_3361F262_3C5A_56B1_41C5_4A81105CCFDE",
 "backgroundOpacity": 0,
 "width": "100%",
 "paddingBottom": 0,
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "paddingRight": 0,
 "right": "0%",
 "overflow": "scroll",
 "paddingLeft": 0,
 "borderSize": 0,
 "minHeight": 1,
 "propagateClick": true,
 "top": "26%",
 "bottom": "26%",
 "verticalAlign": "middle",
 "scrollBarColor": "#000000",
 "minWidth": 1,
 "scrollBarOpacity": 0.5,
 "scrollBarVisible": "rollOver",
 "gap": 0,
 "horizontalAlign": "left",
 "layout": "vertical",
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "paddingTop": 0,
 "class": "Container",
 "shadow": false,
 "data": {
  "name": "-Level 1"
 }
},
{
 "children": [
  "this.Container_33620262_3C5A_56B1_41CB_8AA1C3546AB2",
  "this.HTMLText_33621262_3C5A_56B1_41CA_63847393B09F",
  "this.Container_33622262_3C5A_56B1_4193_6EF50D88735E",
  "this.Container_33627262_3C5A_56B1_4198_D26D47283D0C"
 ],
 "id": "Container_3362E262_3C5A_56B1_41B2_31B088647758",
 "left": "0%",
 "backgroundOpacity": 0,
 "width": "100%",
 "paddingBottom": 0,
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "paddingRight": 0,
 "overflow": "scroll",
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "bottom",
 "minHeight": 1,
 "propagateClick": true,
 "creationPolicy": "inAdvance",
 "bottom": "0%",
 "scrollBarColor": "#000000",
 "minWidth": 1,
 "height": 130,
 "scrollBarVisible": "rollOver",
 "gap": 5,
 "horizontalAlign": "left",
 "layout": "vertical",
 "scrollBarMargin": 2,
 "scrollBarOpacity": 0.5,
 "contentOpaque": false,
 "paddingTop": 0,
 "visible": false,
 "class": "Container",
 "shadow": false,
 "data": {
  "name": "-Container footer"
 }
},
{
 "children": [
  "this.Button_3363D262_3C5A_56B1_41CE_157E94EB53B1",
  "this.Container_3363E262_3C5A_56B1_419E_682C43DF8DC8",
  "this.Container_33630262_3C5A_56B1_41C9_A0EB6933AE9F",
  "this.Button_33631262_3C5A_56B1_41C7_48BD9B8CEC83",
  "this.Button_33629262_3C5A_56B1_41C4_6AA649BC317C",
  "this.Button_3362A262_3C5A_56B1_41C3_3B999F2A4F21",
  "this.Button_3362B262_3C5A_56B1_41C0_777B08087D3E",
  "this.Button_3362C262_3C5A_56B1_41B5_F9FA39165B40",
  "this.Button_3362D262_3C5A_56B1_4191_B1C5BF898E23",
  "this.Button_3362E262_3C5A_56B1_4193_6D25233B5DEB",
  "this.Button_3362F262_3C5A_56B1_41C4_F27BF5AABBD1",
  "this.Button_33620262_3C5A_56B1_41A7_A0BF8F97E1B6",
  "this.Button_33621262_3C5A_56B1_41CC_FA33043E0CA1"
 ],
 "id": "Container_3363C262_3C5A_56B1_41CC_802CEB32F55C",
 "left": "0%",
 "backgroundOpacity": 0,
 "width": "100%",
 "paddingBottom": 0,
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "paddingRight": 0,
 "overflow": "scroll",
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "top": "25%",
 "creationPolicy": "inAdvance",
 "bottom": "25%",
 "scrollBarColor": "#000000",
 "minWidth": 1,
 "scrollBarOpacity": 0.5,
 "scrollBarVisible": "rollOver",
 "gap": 0,
 "horizontalAlign": "left",
 "layout": "vertical",
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "paddingTop": 0,
 "visible": false,
 "class": "Container",
 "shadow": false,
 "data": {
  "name": "-Level 2-1"
 }
},
{
 "children": [
  "this.Button_33624262_3C5A_56B1_41BF_C43D33D5C5CB",
  "this.Container_33625262_3C5A_56B1_41C1_729E1E1AB2F5",
  "this.Container_33626262_3C5A_56B1_41C6_5ED455FAA38C",
  "this.Button_33627262_3C5A_56B1_4189_1D62AD914B8A",
  "this.Button_33639262_3C5A_56B1_41C3_381F89A90A4A",
  "this.Button_3363A262_3C5A_56B1_41BA_34C3B84B0E2C",
  "this.Button_3363B262_3C5A_56B1_41C6_1BB8426A93A4",
  "this.Button_3363C262_3C5A_56B1_41C7_3B10242C02B9",
  "this.Button_33614262_3C5A_56B1_4191_A13856A378A0",
  "this.Button_33615262_3C5A_56B1_41B9_D9287A3E1032",
  "this.Button_33616262_3C5A_56B1_41CA_3BE0B4C7E0F7",
  "this.Button_33617262_3C5A_56B1_4171_4A636984F955",
  "this.Button_33629262_3C5A_56B1_41CD_60B8161E7849"
 ],
 "id": "Container_33622262_3C5A_56B1_41C8_BDE90F7E206F",
 "left": "0%",
 "backgroundOpacity": 0,
 "width": "100%",
 "paddingBottom": 0,
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "paddingRight": 0,
 "overflow": "scroll",
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "top": "25%",
 "creationPolicy": "inAdvance",
 "bottom": "25%",
 "scrollBarColor": "#000000",
 "minWidth": 1,
 "scrollBarOpacity": 0.5,
 "scrollBarVisible": "rollOver",
 "gap": 0,
 "horizontalAlign": "left",
 "layout": "vertical",
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "paddingTop": 0,
 "visible": false,
 "class": "Container",
 "shadow": false,
 "data": {
  "name": "-Level 2-2"
 }
},
{
 "children": [
  "this.Button_3362B262_3C5A_56B1_41A5_9D8199E6AD7B",
  "this.Container_3362C262_3C5A_56B1_41C5_FB954D74E89E",
  "this.Container_3362D262_3C5A_56B1_41B9_6B8C88272584",
  "this.Button_3362E262_3C5A_56B1_41C9_7A599C67C99E",
  "this.Button_3362F262_3C5A_56B1_41C6_D7762945EFF7",
  "this.Button_33620262_3C5A_56B1_41CB_38F10EE79E52",
  "this.Button_33622262_3C5A_56B1_41C6_8F1175D7B62B",
  "this.Button_33623262_3C5A_56B1_41C0_98B67283D5C3",
  "this.Button_33624262_3C5A_56B1_41B7_5CF473328BFC",
  "this.Button_33625262_3C5A_56B1_41C4_48B0D726687A",
  "this.Button_33627262_3C5A_56B1_4192_2649B32C7B8F",
  "this.Button_33638262_3C5A_56B1_41CA_8C1D098F48BB",
  "this.Button_33610262_3C5A_56B1_41C8_A2FAAC4C6A94"
 ],
 "id": "Container_3362A262_3C5A_56B1_41B6_3A914B627AAD",
 "left": "0%",
 "backgroundOpacity": 0,
 "width": "100%",
 "paddingBottom": 0,
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "paddingRight": 0,
 "overflow": "scroll",
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "top": "25%",
 "creationPolicy": "inAdvance",
 "bottom": "25%",
 "scrollBarColor": "#000000",
 "minWidth": 1,
 "scrollBarOpacity": 0.5,
 "scrollBarVisible": "rollOver",
 "gap": 0,
 "horizontalAlign": "left",
 "layout": "vertical",
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "paddingTop": 0,
 "visible": false,
 "class": "Container",
 "shadow": false,
 "data": {
  "name": "-Level 2-3"
 }
},
{
 "children": [
  "this.Button_33612262_3C5A_56B1_41C3_04C4FD1E1DF7",
  "this.Container_33613262_3C5A_56B1_41CD_9A575F014C72",
  "this.Container_33614262_3C5A_56B1_41CE_03EF17926AE6",
  "this.Button_33615262_3C5A_56B1_41CB_1C59BAF6F07D",
  "this.Button_33616262_3C5A_56B1_41C2_C2A772EE7986",
  "this.Button_33617262_3C5A_56B1_41C1_539608448BD1",
  "this.Button_33628262_3C5A_56B1_41BB_F48E987AED7E",
  "this.Button_33629262_3C5A_56B1_41CB_6DA7AB3B5FFE",
  "this.Button_3362C262_3C5A_56B1_41B4_0C5E28E8F065",
  "this.Button_3362D262_3C5A_56B1_41BB_4D6D49A670B0",
  "this.Button_3362E262_3C5A_56B1_41CB_5A0D10511955",
  "this.Button_3362F262_3C5A_56B1_418A_5CA3EFA84519",
  "this.Button_33620262_3C5A_56B1_41C9_116F55CF31EB"
 ],
 "id": "Container_33611262_3C5A_56B1_4189_FDCF44FC2E63",
 "left": "0%",
 "backgroundOpacity": 0,
 "width": "100%",
 "paddingBottom": 0,
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "paddingRight": 0,
 "overflow": "scroll",
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "top": "25%",
 "creationPolicy": "inAdvance",
 "bottom": "25%",
 "scrollBarColor": "#000000",
 "minWidth": 1,
 "scrollBarOpacity": 0.5,
 "scrollBarVisible": "rollOver",
 "gap": 0,
 "horizontalAlign": "left",
 "layout": "vertical",
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "paddingTop": 0,
 "visible": false,
 "class": "Container",
 "shadow": false,
 "data": {
  "name": "-Level 2-4"
 }
},
{
 "children": [
  "this.Button_33622262_3C5A_56B1_41CD_9932E3D9A56D",
  "this.Container_33623262_3C5A_56B1_41CA_9697DE523CE9",
  "this.Container_33624262_3C5A_56B1_41CA_3BB339D31D3B",
  "this.Button_33625262_3C5A_56B1_41C5_E0B5FFEB1A3E",
  "this.Button_33626262_3C5A_56B1_41B1_F252B518C458",
  "this.Button_33627262_3C5A_56B1_41CA_FE37D481C7A8",
  "this.Button_33639262_3C5A_56B1_41C0_6D3B81E1EC90",
  "this.Button_3363A262_3C5A_56B1_41CC_AEA82718E7CC",
  "this.Button_3363B262_3C5A_56B1_41C2_5DED2F50A12B",
  "this.Button_3363C262_3C5A_56B1_41C6_CFA387ADC708",
  "this.Button_3363E262_3C5A_56B1_41B4_6156C5EB50EB",
  "this.Button_3363F262_3C5A_56B1_41BB_31A015D30906",
  "this.Button_33630262_3C5A_56B1_41C1_5E124756E6CE"
 ],
 "id": "Container_33621262_3C5A_56B1_41CD_64B1978F83A8",
 "left": "0%",
 "backgroundOpacity": 0,
 "width": "100%",
 "paddingBottom": 0,
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "paddingRight": 0,
 "overflow": "scroll",
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "top": "25%",
 "creationPolicy": "inAdvance",
 "bottom": "25%",
 "scrollBarColor": "#000000",
 "minWidth": 1,
 "scrollBarOpacity": 0.5,
 "scrollBarVisible": "rollOver",
 "gap": 0,
 "horizontalAlign": "left",
 "layout": "vertical",
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "paddingTop": 0,
 "visible": false,
 "class": "Container",
 "shadow": false,
 "data": {
  "name": "-Level 2-5"
 }
},
{
 "children": [
  "this.Button_33632262_3C5A_56B1_41C0_66BE69B8B006",
  "this.Container_33633262_3C5A_56B1_41BD_57D398728C0F",
  "this.Container_33634262_3C5A_56B1_4198_40D991FABF74",
  "this.Button_33635262_3C5A_56B1_41C9_7859C94DE0E1",
  "this.Button_33637262_3C5A_56B1_4193_F4D2000B143C",
  "this.Button_33648262_3C5A_56B1_41C8_4BD9ED1109DC",
  "this.Button_33620262_3C5A_56B1_41C1_8867A84F9B91",
  "this.Button_33621262_3C5A_56B1_41B5_1A2DB2C8BF6D",
  "this.Button_33622262_3C5A_56B1_41A6_D6CE374A834E",
  "this.Button_33623262_3C5A_56B1_41A7_2B169C16A687",
  "this.Button_33624262_3C5A_56B1_41AA_A0FB84ED8BC7",
  "this.Button_33625262_3C5A_56B1_418D_4EFA25D513F7",
  "this.Button_33627262_3C5A_56B1_41CD_91DEF4AD2A32"
 ],
 "id": "Container_33631262_3C5A_56B1_41C7_D2AA0B73207A",
 "left": "0%",
 "backgroundOpacity": 0,
 "width": "100%",
 "paddingBottom": 0,
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "paddingRight": 0,
 "overflow": "scroll",
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "top": "25%",
 "creationPolicy": "inAdvance",
 "bottom": "25%",
 "scrollBarColor": "#000000",
 "minWidth": 1,
 "scrollBarOpacity": 0.5,
 "scrollBarVisible": "rollOver",
 "gap": 0,
 "horizontalAlign": "left",
 "layout": "vertical",
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "paddingTop": 0,
 "visible": false,
 "class": "Container",
 "shadow": false,
 "data": {
  "name": "-Level 2-6"
 }
},
{
 "maxHeight": 250,
 "maxWidth": 250,
 "id": "Image_2CD4EE82_3C5A_6E71_41CC_3D1159117F8B",
 "backgroundOpacity": 0,
 "width": "71.982%",
 "paddingBottom": 0,
 "right": "9.59%",
 "borderRadius": 0,
 "paddingRight": 0,
 "url": "skin/Image_2CD4EE82_3C5A_6E71_41CC_3D1159117F8B.png",
 "paddingLeft": 0,
 "borderSize": 0,
 "minHeight": 1,
 "propagateClick": false,
 "top": "0.13%",
 "verticalAlign": "middle",
 "minWidth": 1,
 "height": "20.622%",
 "horizontalAlign": "center",
 "paddingTop": 0,
 "class": "Image",
 "shadow": false,
 "scaleMode": "fit_inside",
 "data": {
  "name": "Image5301"
 }
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button Contact"
 },
 "id": "Button_3362B262_3C5A_56B1_41BE_BA5ED70772F0",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 34.8,
 "fontSize": 18,
 "label": "Taru Usadha UNHI",
 "gap": 5,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.mainPlayList.set('selectedIndex', 1)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "id": "Container_33610262_3C5A_56B1_41A3_2F827EA414CA",
 "backgroundOpacity": 0.3,
 "width": "100%",
 "paddingBottom": 0,
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "paddingRight": 0,
 "overflow": "scroll",
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "top",
 "minHeight": 1,
 "propagateClick": true,
 "backgroundColorRatios": [
  0,
  1
 ],
 "height": 1,
 "scrollBarColor": "#000000",
 "minWidth": 1,
 "scrollBarVisible": "rollOver",
 "gap": 10,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "layout": "absolute",
 "scrollBarMargin": 2,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "contentOpaque": false,
 "paddingTop": 0,
 "class": "Container",
 "shadow": false,
 "scrollBarOpacity": 0.5,
 "data": {
  "name": "line"
 }
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button Tour Info"
 },
 "id": "Button_33611262_3C5A_56B1_41CB_DC01824B1BB4",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 50,
 "fontSize": 18,
 "label": "Pusat UNHI",
 "gap": 5,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.mainPlayList.set('selectedIndex', 23)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "id": "Container_33612262_3C5A_56B1_41C6_DF8E9F1D4043",
 "backgroundOpacity": 0.3,
 "width": "100%",
 "paddingBottom": 0,
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "paddingRight": 0,
 "overflow": "scroll",
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "top",
 "minHeight": 1,
 "propagateClick": true,
 "backgroundColorRatios": [
  0,
  1
 ],
 "height": 1,
 "scrollBarColor": "#000000",
 "minWidth": 1,
 "scrollBarVisible": "rollOver",
 "gap": 10,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "layout": "absolute",
 "scrollBarMargin": 2,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "contentOpaque": false,
 "paddingTop": 0,
 "class": "Container",
 "shadow": false,
 "scrollBarOpacity": 0.5,
 "data": {
  "name": "line"
 }
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button Panorama List"
 },
 "id": "Button_33613262_3C5A_56B1_41CD_C448C302D87C",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 50,
 "fontSize": 18,
 "label": "Utara UNHI",
 "gap": 23,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.mainPlayList.set('selectedIndex', 5)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "id": "Container_33614262_3C5A_56B1_41AC_7694F7171A0D",
 "backgroundOpacity": 0.3,
 "width": "100%",
 "paddingBottom": 0,
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "paddingRight": 0,
 "overflow": "scroll",
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "top",
 "minHeight": 1,
 "propagateClick": true,
 "backgroundColorRatios": [
  0,
  1
 ],
 "height": 1,
 "scrollBarColor": "#000000",
 "minWidth": 1,
 "scrollBarVisible": "rollOver",
 "gap": 10,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "layout": "absolute",
 "scrollBarMargin": 2,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "contentOpaque": false,
 "paddingTop": 0,
 "class": "Container",
 "shadow": false,
 "scrollBarOpacity": 0.5,
 "data": {
  "name": "line"
 }
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button Location"
 },
 "id": "Button_33615262_3C5A_56B1_41C8_7D30DB519B18",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "pressedLabel": "Inserdt Text",
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 50,
 "fontSize": 18,
 "label": "Timur UNHI",
 "gap": 5,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.mainPlayList.set('selectedIndex', 13)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "id": "Container_33616262_3C5A_56B1_41C1_03984AEEC840",
 "backgroundOpacity": 0.3,
 "width": "100%",
 "paddingBottom": 0,
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "paddingRight": 0,
 "overflow": "scroll",
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "top",
 "minHeight": 1,
 "propagateClick": true,
 "backgroundColorRatios": [
  0,
  1
 ],
 "height": 1,
 "scrollBarColor": "#000000",
 "minWidth": 1,
 "scrollBarVisible": "rollOver",
 "gap": 10,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "layout": "absolute",
 "scrollBarMargin": 2,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "contentOpaque": false,
 "paddingTop": 0,
 "class": "Container",
 "shadow": false,
 "scrollBarOpacity": 0.5,
 "data": {
  "name": "line"
 }
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button Floorplan"
 },
 "id": "Button_33617262_3C5A_56B1_41AD_3ECEB43EE8BC",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 50,
 "fontSize": 18,
 "label": "Selatan UNHI",
 "gap": 5,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.mainPlayList.set('selectedIndex', 28)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "id": "Container_33628262_3C5A_56B1_41B3_38524D35A86E",
 "backgroundOpacity": 0.3,
 "width": "100%",
 "paddingBottom": 0,
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "paddingRight": 0,
 "overflow": "scroll",
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "top",
 "minHeight": 1,
 "propagateClick": true,
 "backgroundColorRatios": [
  0,
  1
 ],
 "height": 1,
 "scrollBarColor": "#000000",
 "minWidth": 1,
 "scrollBarVisible": "rollOver",
 "gap": 10,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "layout": "absolute",
 "scrollBarMargin": 2,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "contentOpaque": false,
 "paddingTop": 0,
 "class": "Container",
 "shadow": false,
 "scrollBarOpacity": 0.5,
 "data": {
  "name": "line"
 }
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button Photoalbum"
 },
 "id": "Button_33629262_3C5A_56B1_41BE_B772274D96E6",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "53.535%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 50,
 "fontSize": 18,
 "label": "Barat UNHI",
 "gap": 5,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.mainPlayList.set('selectedIndex', 3)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "id": "Container_3362A262_3C5A_56B1_41C9_73F4A1A91F57",
 "backgroundOpacity": 0.3,
 "width": "100%",
 "paddingBottom": 0,
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "paddingRight": 0,
 "overflow": "scroll",
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "top",
 "minHeight": 1,
 "propagateClick": true,
 "backgroundColorRatios": [
  0,
  1
 ],
 "height": 1,
 "scrollBarColor": "#000000",
 "minWidth": 1,
 "scrollBarVisible": "rollOver",
 "gap": 10,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "layout": "absolute",
 "scrollBarMargin": 2,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "contentOpaque": false,
 "paddingTop": 0,
 "class": "Container",
 "shadow": false,
 "scrollBarOpacity": 0.5,
 "data": {
  "name": "line"
 }
},
{
 "id": "Container_3362C262_3C5A_56B1_41C0_ECF408215638",
 "backgroundOpacity": 0.3,
 "width": "100%",
 "paddingBottom": 0,
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "paddingRight": 0,
 "overflow": "scroll",
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "top",
 "minHeight": 1,
 "propagateClick": true,
 "backgroundColorRatios": [
  0,
  1
 ],
 "height": 1,
 "scrollBarColor": "#000000",
 "minWidth": 1,
 "scrollBarVisible": "rollOver",
 "gap": 10,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "layout": "absolute",
 "scrollBarMargin": 2,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "contentOpaque": false,
 "paddingTop": 0,
 "class": "Container",
 "shadow": false,
 "scrollBarOpacity": 0.5,
 "data": {
  "name": "line"
 }
},
{
 "id": "Container_2FE18F70_3C56_AE91_41AF_5E843B2A4E47",
 "backgroundOpacity": 0.3,
 "width": "100%",
 "paddingBottom": 0,
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "paddingRight": 0,
 "overflow": "scroll",
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "top",
 "minHeight": 1,
 "propagateClick": true,
 "backgroundColorRatios": [
  0,
  1
 ],
 "height": 1,
 "scrollBarColor": "#000000",
 "minWidth": 1,
 "scrollBarVisible": "rollOver",
 "gap": 10,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "layout": "absolute",
 "scrollBarMargin": 2,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "contentOpaque": false,
 "paddingTop": 0,
 "class": "Container",
 "shadow": false,
 "scrollBarOpacity": 0.5,
 "data": {
  "name": "line"
 }
},
{
 "id": "Container_281B0CBE_3C56_F391_4178_75696EF3467F",
 "backgroundOpacity": 0.3,
 "width": "100%",
 "paddingBottom": 0,
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "paddingRight": 0,
 "overflow": "scroll",
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "top",
 "minHeight": 1,
 "propagateClick": true,
 "backgroundColorRatios": [
  0,
  1
 ],
 "height": 1,
 "scrollBarColor": "#000000",
 "minWidth": 1,
 "scrollBarVisible": "rollOver",
 "gap": 10,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "layout": "absolute",
 "scrollBarMargin": 2,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "contentOpaque": false,
 "paddingTop": 0,
 "class": "Container",
 "shadow": false,
 "scrollBarOpacity": 0.5,
 "data": {
  "name": "line"
 }
},
{
 "id": "Container_2FA05670_3C56_FE91_41BC_3E9DBC524E43",
 "backgroundOpacity": 0.3,
 "width": "100%",
 "paddingBottom": 0,
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "paddingRight": 0,
 "overflow": "scroll",
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "top",
 "minHeight": 1,
 "propagateClick": true,
 "backgroundColorRatios": [
  0,
  1
 ],
 "height": 1,
 "scrollBarColor": "#000000",
 "minWidth": 1,
 "scrollBarVisible": "rollOver",
 "gap": 10,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "layout": "absolute",
 "scrollBarMargin": 2,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "contentOpaque": false,
 "paddingTop": 0,
 "class": "Container",
 "shadow": false,
 "scrollBarOpacity": 0.5,
 "data": {
  "name": "line"
 }
},
{
 "id": "Container_33620262_3C5A_56B1_41CB_8AA1C3546AB2",
 "backgroundOpacity": 1,
 "width": 40,
 "paddingBottom": 0,
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "paddingRight": 0,
 "overflow": "visible",
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "top",
 "minHeight": 1,
 "propagateClick": true,
 "backgroundColorRatios": [
  0
 ],
 "height": 2,
 "scrollBarColor": "#000000",
 "minWidth": 1,
 "scrollBarVisible": "rollOver",
 "gap": 10,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "layout": "horizontal",
 "scrollBarMargin": 2,
 "backgroundColor": [
  "#5CA1DE"
 ],
 "contentOpaque": false,
 "paddingTop": 0,
 "visible": false,
 "class": "Container",
 "shadow": false,
 "scrollBarOpacity": 0.5,
 "data": {
  "name": "blue line"
 }
},
{
 "id": "HTMLText_33621262_3C5A_56B1_41CA_63847393B09F",
 "backgroundOpacity": 0,
 "width": "100%",
 "paddingBottom": 0,
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "paddingRight": 0,
 "paddingLeft": 0,
 "borderSize": 0,
 "minHeight": 1,
 "propagateClick": true,
 "scrollBarColor": "#000000",
 "minWidth": 1,
 "height": 78,
 "scrollBarVisible": "rollOver",
 "scrollBarMargin": 2,
 "scrollBarOpacity": 0.5,
 "html": "<div style=\"text-align:left; color:#000; \"><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0px;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"color:#ffffff;font-size:14px;font-family:'Oswald Regular';\"><I>Universitas Hindu Indonesia</I></SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0px;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"color:#ffffff;font-size:14px;font-family:'Oswald Regular';\"><I>site.unhi.ac.id</I></SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0px;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"color:#ffffff;font-size:14px;font-family:'Oswald Regular';\"><I>info@loremipsum.com</I></SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0px;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"color:#ffffff;font-size:14px;font-family:'Oswald Regular';\"><I>Tlf.: +11 111 111 111</I></SPAN></SPAN></DIV></div>",
 "paddingTop": 0,
 "class": "HTMLText",
 "visible": false,
 "shadow": false,
 "data": {
  "name": "HTMLText47602"
 }
},
{
 "children": [
  "this.IconButton_33623262_3C5A_56B1_41B9_BF92BF5AFCC8",
  "this.IconButton_33624262_3C5A_56B1_41C3_D1F50F95B236",
  "this.IconButton_33625262_3C5A_56B1_41C6_8D8D3E112DE6",
  "this.IconButton_33626262_3C5A_56B1_41A6_CE3F9D6421CB"
 ],
 "id": "Container_33622262_3C5A_56B1_4193_6EF50D88735E",
 "backgroundOpacity": 0,
 "width": "100%",
 "paddingBottom": 0,
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "paddingRight": 0,
 "overflow": "visible",
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "bottom",
 "minHeight": 1,
 "propagateClick": false,
 "scrollBarColor": "#000000",
 "minWidth": 1,
 "height": 56,
 "scrollBarVisible": "rollOver",
 "gap": 7,
 "horizontalAlign": "left",
 "layout": "horizontal",
 "scrollBarMargin": 2,
 "scrollBarOpacity": 0.5,
 "contentOpaque": false,
 "paddingTop": 0,
 "class": "Container",
 "shadow": false,
 "data": {
  "name": "-Container Icons 1"
 }
},
{
 "children": [
  "this.IconButton_33638262_3C5A_56B1_41B2_5C2849F1029B",
  "this.IconButton_33639262_3C5A_56B1_41BA_3D664F52BFBE",
  "this.IconButton_3363A262_3C5A_56B1_41C1_8AAB8A1F77C2",
  "this.IconButton_3363B262_3C5A_56B1_41CB_25E1D910C4B8"
 ],
 "id": "Container_33627262_3C5A_56B1_4198_D26D47283D0C",
 "backgroundOpacity": 0,
 "width": "100%",
 "paddingBottom": 0,
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "paddingRight": 0,
 "overflow": "visible",
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "top",
 "minHeight": 1,
 "propagateClick": false,
 "scrollBarColor": "#000000",
 "minWidth": 1,
 "height": 44,
 "scrollBarVisible": "rollOver",
 "gap": 7,
 "horizontalAlign": "left",
 "layout": "horizontal",
 "scrollBarMargin": 2,
 "scrollBarOpacity": 0.5,
 "contentOpaque": false,
 "paddingTop": 0,
 "class": "Container",
 "shadow": false,
 "data": {
  "name": "-Container Icons 2"
 }
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button <BACK"
 },
 "iconURL": "skin/Button_3363D262_3C5A_56B1_41CE_157E94EB53B1.png",
 "id": "Button_3363D262_3C5A_56B1_41CE_157E94EB53B1",
 "backgroundOpacity": 0,
 "iconHeight": 30,
 "paddingBottom": 0,
 "iconWidth": 30,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "rollOverIconURL": "skin/Button_3363D262_3C5A_56B1_41CE_157E94EB53B1_rollover.png",
 "paddingLeft": 5,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "rollOverFontFamily": "Oswald",
 "borderColor": "#000000",
 "rollOverFontSize": 18,
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "pressedBackgroundOpacity": 1,
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 50,
 "fontSize": 18,
 "label": "BACK",
 "gap": 5,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_3363C262_3C5A_56B1_41CC_802CEB32F55C, false, 0, this.effect_27C1F008_310D_FFFB_41A2_B5C1794EE5C9, 'hideEffect', false); this.setComponentVisibility(this.Container_3361F262_3C5A_56B1_41C5_4A81105CCFDE, true, 0, this.effect_268FAF4D_310E_0075_4179_B2B3CFC7C47E, 'showEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "id": "Container_3363E262_3C5A_56B1_419E_682C43DF8DC8",
 "backgroundOpacity": 0.5,
 "width": "100%",
 "paddingBottom": 0,
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "paddingRight": 0,
 "overflow": "scroll",
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "top",
 "minHeight": 1,
 "propagateClick": true,
 "backgroundColorRatios": [
  0,
  1
 ],
 "height": 1,
 "scrollBarColor": "#000000",
 "minWidth": 1,
 "scrollBarVisible": "rollOver",
 "gap": 10,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "layout": "absolute",
 "scrollBarMargin": 2,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "contentOpaque": false,
 "paddingTop": 0,
 "class": "Container",
 "shadow": false,
 "scrollBarOpacity": 0.5,
 "data": {
  "name": "line"
 }
},
{
 "id": "Container_33630262_3C5A_56B1_41C9_A0EB6933AE9F",
 "backgroundOpacity": 0,
 "width": "100%",
 "paddingBottom": 0,
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "paddingRight": 0,
 "overflow": "scroll",
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "top",
 "minHeight": 1,
 "propagateClick": true,
 "scrollBarColor": "#000000",
 "minWidth": 1,
 "height": 8,
 "scrollBarVisible": "rollOver",
 "gap": 10,
 "horizontalAlign": "left",
 "layout": "absolute",
 "scrollBarMargin": 2,
 "scrollBarOpacity": 0.5,
 "contentOpaque": false,
 "paddingTop": 0,
 "class": "Container",
 "shadow": false,
 "data": {
  "name": "line separator"
 }
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "rollOverShadow": false,
 "data": {
  "name": "Button text 1"
 },
 "id": "Button_33631262_3C5A_56B1_41C7_48BD9B8CEC83",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverShadowBlurRadius": 18,
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Main Entrance",
 "gap": 5,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_6F775B48_7EFC_4464_41D0_5F685A6DF4DF, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_713EE907_7EF5_C5EC_41D2_0A93448DEC18, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 15,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button text 2"
 },
 "id": "Button_33629262_3C5A_56B1_41C4_6AA649BC317C",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Lobby",
 "gap": 23,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_6E72F95C_7EFC_C41C_41D6_75F45577796D, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_6EB6DA23_7EF4_C424_41CD_C7E215878810, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button text 3"
 },
 "id": "Button_3362A262_3C5A_56B1_41C3_3B999F2A4F21",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "pressedLabel": "Reception",
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Reception",
 "gap": 5,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_6F934347_7EFD_C46C_41CD_98E4D1803E93, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_6E417DE0_7EFD_DC24_41C1_9DAD95E670ED, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button text 4"
 },
 "id": "Button_3362B262_3C5A_56B1_41C0_777B08087D3E",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Meeting Area 1",
 "gap": 5,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_6FE9B3C0_7EFF_C464_41AD_0C85819CAC1D, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_6EE1DB6F_7EFC_443C_41B8_BACF19F5205B, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button text 5"
 },
 "id": "Button_3362C262_3C5A_56B1_41B5_F9FA39165B40",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Meeting Area 2",
 "gap": 5,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_6EB05887_7EFC_44EC_41DF_6F5D9CDE67B6, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_6F7BA33C_7EFC_441C_41DB_B2AD5132287F, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button text 6"
 },
 "id": "Button_3362D262_3C5A_56B1_4191_B1C5BF898E23",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Bar",
 "gap": 5,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_6E1D1A84_7EFC_44EC_41D2_A7D7A6578CE1, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_6F6D4344_7EFD_C463_41DC_2E289C95FE19, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button text 7"
 },
 "id": "Button_3362E262_3C5A_56B1_4193_6D25233B5DEB",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Chill Out",
 "gap": 5,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_6FBA5300_7EFD_C5E4_41CF_75BE5933BA16, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_6F3D598C_7EFC_44FC_41C4_DE9C841D39F3, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button text 8"
 },
 "id": "Button_3362F262_3C5A_56B1_41C4_F27BF5AABBD1",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Terrace",
 "gap": 5,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_6FFF10DC_7EFC_4463_41C6_AB36683E158C, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_6F643CB8_7EFC_DC24_41D9_938D437BF2FE, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button text 9"
 },
 "id": "Button_33620262_3C5A_56B1_41A7_A0BF8F97E1B6",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Garden",
 "gap": 5,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_6C4FA978_7EFC_C424_41DA_519605965466, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_6F36D593_7EFC_4CE4_41C0_C765037E8ABF, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "visible": false,
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button text 10"
 },
 "id": "Button_33621262_3C5A_56B1_41CC_FA33043E0CA1",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "pressedBackgroundColorRatios": [
  0
 ],
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "pressedBackgroundColor": [
  "#000000"
 ],
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Lorem Ipsum",
 "gap": 5,
 "width": "100%",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_6C9A8F04_7EFC_7DEC_4197_07A12DF6DE72, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_6F0C2178_7EF3_C424_41DB_BFCD7CE82F8B, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "visible": false,
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button <BACK"
 },
 "iconURL": "skin/Button_33624262_3C5A_56B1_41BF_C43D33D5C5CB.png",
 "id": "Button_33624262_3C5A_56B1_41BF_C43D33D5C5CB",
 "backgroundOpacity": 0,
 "iconHeight": 30,
 "paddingBottom": 0,
 "iconWidth": 30,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "rollOverIconURL": "skin/Button_33624262_3C5A_56B1_41BF_C43D33D5C5CB_rollover.png",
 "paddingLeft": 5,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "rollOverFontFamily": "Oswald",
 "borderColor": "#000000",
 "rollOverFontSize": 18,
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "pressedBackgroundOpacity": 1,
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 50,
 "fontSize": 18,
 "label": "BACK",
 "gap": 5,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33622262_3C5A_56B1_41C8_BDE90F7E206F, false, 0, this.effect_27C1F008_310D_FFFB_41A2_B5C1794EE5C9, 'hideEffect', false); this.setComponentVisibility(this.Container_3361F262_3C5A_56B1_41C5_4A81105CCFDE, true, 0, this.effect_268FAF4D_310E_0075_4179_B2B3CFC7C47E, 'showEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "id": "Container_33625262_3C5A_56B1_41C1_729E1E1AB2F5",
 "backgroundOpacity": 0.5,
 "width": "100%",
 "paddingBottom": 0,
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "paddingRight": 0,
 "overflow": "scroll",
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "top",
 "minHeight": 1,
 "propagateClick": true,
 "backgroundColorRatios": [
  0,
  1
 ],
 "height": 1,
 "scrollBarColor": "#000000",
 "minWidth": 1,
 "scrollBarVisible": "rollOver",
 "gap": 10,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "layout": "absolute",
 "scrollBarMargin": 2,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "contentOpaque": false,
 "paddingTop": 0,
 "class": "Container",
 "shadow": false,
 "scrollBarOpacity": 0.5,
 "data": {
  "name": "line"
 }
},
{
 "id": "Container_33626262_3C5A_56B1_41C6_5ED455FAA38C",
 "backgroundOpacity": 0,
 "width": "100%",
 "paddingBottom": 0,
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "paddingRight": 0,
 "overflow": "scroll",
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "top",
 "minHeight": 1,
 "propagateClick": true,
 "scrollBarColor": "#000000",
 "minWidth": 1,
 "height": 8,
 "scrollBarVisible": "rollOver",
 "gap": 10,
 "horizontalAlign": "left",
 "layout": "absolute",
 "scrollBarMargin": 2,
 "scrollBarOpacity": 0.5,
 "contentOpaque": false,
 "paddingTop": 0,
 "class": "Container",
 "shadow": false,
 "data": {
  "name": "line separator"
 }
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "rollOverShadow": false,
 "data": {
  "name": "Button text 1"
 },
 "id": "Button_33627262_3C5A_56B1_4189_1D62AD914B8A",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverShadowBlurRadius": 18,
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Lorem Ipsum",
 "gap": 5,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_6C591FB1_7EF4_5C24_41DE_1D62A40BF396, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_6CDF7CD1_7EF4_BC65_41BB_4C3B13DE93F2, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 15,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button text 2"
 },
 "id": "Button_33639262_3C5A_56B1_41C3_381F89A90A4A",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Lorem Ipsum",
 "gap": 23,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_6DC2F695_7F0D_CCEC_41DE_1717A5BCC13E, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_8963A4FE_9497_382C_41C3_E57563184DB9, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button text 3"
 },
 "id": "Button_3363A262_3C5A_56B1_41BA_34C3B84B0E2C",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "pressedLabel": "Lorem Ipsum",
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Lorem Ipsum",
 "gap": 5,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_88C6C95F_9491_086C_4199_A68102469DE1, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_8961C26A_9497_F854_4178_2793F4F53035, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button text 4"
 },
 "id": "Button_3363B262_3C5A_56B1_41C6_1BB8426A93A4",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Lorem Ipsum",
 "gap": 5,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_898428F2_9493_0835_41DD_CCF2E926B3B1, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_8A954146_9497_385C_41BA_68B31A1C0575, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button text 5"
 },
 "id": "Button_3363C262_3C5A_56B1_41C7_3B10242C02B9",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Lorem Ipsum",
 "gap": 5,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_898D54CF_9493_386B_41C9_EE8C51220E79, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_897E419E_9497_78EC_41C6_F0A57FA56749, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button text 6"
 },
 "id": "Button_33614262_3C5A_56B1_4191_A13856A378A0",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Lorem ipsum",
 "gap": 5,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_8A231913_9493_09FB_41D0_61CBD047CA49, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_8B8DA8FA_9497_0834_41D5_EEF8CA41DCE2, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button text 7"
 },
 "id": "Button_33615262_3C5A_56B1_41B9_D9287A3E1032",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Lorem Ipsum",
 "gap": 5,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_8AB97F8A_9493_08D5_41E0_203E1AE10860, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_8822E8AA_9497_08D5_4174_26CC5E1E4686, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button text 8"
 },
 "id": "Button_33616262_3C5A_56B1_41CA_3BE0B4C7E0F7",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Lorem Ipsum",
 "gap": 5,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_8BAF5302_9493_39D5_41C8_B519ABDBC4E9, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_899FD635_9491_183F_41D0_7002C81DFC77, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button text 9"
 },
 "id": "Button_33617262_3C5A_56B1_4171_4A636984F955",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Lorem Ipsum",
 "gap": 5,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_89C6CE9B_9493_08F4_41D0_6FC7289F89C4, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_8AEC3735_9491_383F_41E0_CF7CBACF3F83, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button text 10"
 },
 "id": "Button_33629262_3C5A_56B1_41CD_60B8161E7849",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "pressedBackgroundColorRatios": [
  0
 ],
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "pressedBackgroundColor": [
  "#000000"
 ],
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Lorem Ipsum",
 "gap": 5,
 "width": "100%",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_896FA3EA_9493_3854_41BE_C6AF134EA53D, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_88058052_9491_F874_41C8_DB3349E1BEE1, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button <BACK"
 },
 "iconURL": "skin/Button_3362B262_3C5A_56B1_41A5_9D8199E6AD7B.png",
 "id": "Button_3362B262_3C5A_56B1_41A5_9D8199E6AD7B",
 "backgroundOpacity": 0,
 "iconHeight": 30,
 "paddingBottom": 0,
 "iconWidth": 30,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "rollOverIconURL": "skin/Button_3362B262_3C5A_56B1_41A5_9D8199E6AD7B_rollover.png",
 "paddingLeft": 5,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "rollOverFontFamily": "Oswald",
 "borderColor": "#000000",
 "rollOverFontSize": 18,
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "pressedBackgroundOpacity": 1,
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 50,
 "fontSize": 18,
 "label": "BACK",
 "gap": 5,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_3362A262_3C5A_56B1_41B6_3A914B627AAD, false, 0, this.effect_27C1F008_310D_FFFB_41A2_B5C1794EE5C9, 'hideEffect', false); this.setComponentVisibility(this.Container_3361F262_3C5A_56B1_41C5_4A81105CCFDE, true, 0, this.effect_268FAF4D_310E_0075_4179_B2B3CFC7C47E, 'showEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "id": "Container_3362C262_3C5A_56B1_41C5_FB954D74E89E",
 "backgroundOpacity": 0.5,
 "width": "100%",
 "paddingBottom": 0,
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "paddingRight": 0,
 "overflow": "scroll",
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "top",
 "minHeight": 1,
 "propagateClick": true,
 "backgroundColorRatios": [
  0,
  1
 ],
 "height": 1,
 "scrollBarColor": "#000000",
 "minWidth": 1,
 "scrollBarVisible": "rollOver",
 "gap": 10,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "layout": "absolute",
 "scrollBarMargin": 2,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "contentOpaque": false,
 "paddingTop": 0,
 "class": "Container",
 "shadow": false,
 "scrollBarOpacity": 0.5,
 "data": {
  "name": "line"
 }
},
{
 "id": "Container_3362D262_3C5A_56B1_41B9_6B8C88272584",
 "backgroundOpacity": 0,
 "width": "100%",
 "paddingBottom": 0,
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "paddingRight": 0,
 "overflow": "scroll",
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "top",
 "minHeight": 1,
 "propagateClick": true,
 "scrollBarColor": "#000000",
 "minWidth": 1,
 "height": 8,
 "scrollBarVisible": "rollOver",
 "gap": 10,
 "horizontalAlign": "left",
 "layout": "absolute",
 "scrollBarMargin": 2,
 "scrollBarOpacity": 0.5,
 "contentOpaque": false,
 "paddingTop": 0,
 "class": "Container",
 "shadow": false,
 "data": {
  "name": "line separator"
 }
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "rollOverShadow": false,
 "data": {
  "name": "Button text 1"
 },
 "id": "Button_3362E262_3C5A_56B1_41C9_7A599C67C99E",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverShadowBlurRadius": 18,
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Lorem Ipsum",
 "gap": 5,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_8A78E7D3_9491_187B_41CE_68D80759D3B4, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_8AF862CB_9491_386B_41D8_7AAC1CAD5207, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 15,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button text 2"
 },
 "id": "Button_3362F262_3C5A_56B1_41C6_D7762945EFF7",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Lorem Ipsum",
 "gap": 23,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_8B839F4E_9491_086D_41C7_7BE21F22B2B4, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_8AE5EAF6_9491_083D_41DB_CA2F71BBCDC1, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button text 3"
 },
 "id": "Button_33620262_3C5A_56B1_41CB_38F10EE79E52",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "pressedLabel": "Lorem Ipsum",
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Lorem Ipsum",
 "gap": 5,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_B5F508CE_9491_086D_41E1_D7C227D4EE39, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_B481A4D6_9491_387D_41CF_8034E66B72D2, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button text 4"
 },
 "id": "Button_33622262_3C5A_56B1_41C6_8F1175D7B62B",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Lorem Ipsum",
 "gap": 5,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_8AA69BBF_9491_082C_419F_18F08AED488F, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_8A79E75A_949F_1874_41DB_B8859D03684A, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button text 5"
 },
 "id": "Button_33623262_3C5A_56B1_41C0_98B67283D5C3",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Lorem Ipsum",
 "gap": 5,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_8A1C3F2A_949F_09D5_41E0_2D8A6911EDE7, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_8B6C9DB3_949F_083B_41CD_C9D467FE2549, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button text 6"
 },
 "id": "Button_33624262_3C5A_56B1_41B7_5CF473328BFC",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Lorem ipsum",
 "gap": 5,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_8B6A412F_949F_382C_41D0_B8EAABFD42EC, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_8A2EDCC6_949F_085D_41C7_FD6618A3A0DE, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button text 7"
 },
 "id": "Button_33625262_3C5A_56B1_41C4_48B0D726687A",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Lorem Ipsum",
 "gap": 5,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_8B815542_9491_1855_41DA_0BE52A4755F9, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_8BFC2468_9491_1854_41BF_A5CC5585CF55, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button text 8"
 },
 "id": "Button_33627262_3C5A_56B1_4192_2649B32C7B8F",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Lorem Ipsum",
 "gap": 5,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_B5454E96_9491_08FD_41E1_00E88377BCE3, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_B48232C7_9491_185B_41DA_589BEAD8EFE7, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button text 9"
 },
 "id": "Button_33638262_3C5A_56B1_41CA_8C1D098F48BB",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Lorem Ipsum",
 "gap": 5,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_B4FDAC36_9491_083D_41E1_7356505AC888, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_B482C092_9491_18F5_41DA_C54078523BC0, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button text 10"
 },
 "id": "Button_33610262_3C5A_56B1_41C8_A2FAAC4C6A94",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "pressedBackgroundColorRatios": [
  0
 ],
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "pressedBackgroundColor": [
  "#000000"
 ],
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Lorem Ipsum",
 "gap": 5,
 "width": "100%",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_B408C7EA_9491_7855_41DD_127E3B34D959, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_8B6AABCE_9491_086D_41E0_5DCDB3CA3E52, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button <BACK"
 },
 "iconURL": "skin/Button_33612262_3C5A_56B1_41C3_04C4FD1E1DF7.png",
 "id": "Button_33612262_3C5A_56B1_41C3_04C4FD1E1DF7",
 "backgroundOpacity": 0,
 "iconHeight": 30,
 "paddingBottom": 0,
 "iconWidth": 30,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "rollOverIconURL": "skin/Button_33612262_3C5A_56B1_41C3_04C4FD1E1DF7_rollover.png",
 "paddingLeft": 5,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "rollOverFontFamily": "Oswald",
 "borderColor": "#000000",
 "rollOverFontSize": 18,
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "pressedBackgroundOpacity": 1,
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 50,
 "fontSize": 18,
 "label": "BACK",
 "gap": 5,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33611262_3C5A_56B1_4189_FDCF44FC2E63, false, 0, this.effect_27C1F008_310D_FFFB_41A2_B5C1794EE5C9, 'hideEffect', false); this.setComponentVisibility(this.Container_3361F262_3C5A_56B1_41C5_4A81105CCFDE, true, 0, this.effect_268FAF4D_310E_0075_4179_B2B3CFC7C47E, 'showEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "id": "Container_33613262_3C5A_56B1_41CD_9A575F014C72",
 "backgroundOpacity": 0.5,
 "width": "100%",
 "paddingBottom": 0,
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "paddingRight": 0,
 "overflow": "scroll",
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "top",
 "minHeight": 1,
 "propagateClick": true,
 "backgroundColorRatios": [
  0,
  1
 ],
 "height": 1,
 "scrollBarColor": "#000000",
 "minWidth": 1,
 "scrollBarVisible": "rollOver",
 "gap": 10,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "layout": "absolute",
 "scrollBarMargin": 2,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "contentOpaque": false,
 "paddingTop": 0,
 "class": "Container",
 "shadow": false,
 "scrollBarOpacity": 0.5,
 "data": {
  "name": "line"
 }
},
{
 "id": "Container_33614262_3C5A_56B1_41CE_03EF17926AE6",
 "backgroundOpacity": 0,
 "width": "100%",
 "paddingBottom": 0,
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "paddingRight": 0,
 "overflow": "scroll",
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "top",
 "minHeight": 1,
 "propagateClick": true,
 "scrollBarColor": "#000000",
 "minWidth": 1,
 "height": 8,
 "scrollBarVisible": "rollOver",
 "gap": 10,
 "horizontalAlign": "left",
 "layout": "absolute",
 "scrollBarMargin": 2,
 "scrollBarOpacity": 0.5,
 "contentOpaque": false,
 "paddingTop": 0,
 "class": "Container",
 "shadow": false,
 "data": {
  "name": "line separator"
 }
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "rollOverShadow": false,
 "data": {
  "name": "Button text 1"
 },
 "id": "Button_33615262_3C5A_56B1_41CB_1C59BAF6F07D",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverShadowBlurRadius": 18,
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Lorem Ipsum",
 "gap": 5,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_B449F77A_9493_1835_41D1_60C897D410BD, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_B79FD722_9493_39D4_41D5_0A9CE563DBEC, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 15,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button text 2"
 },
 "id": "Button_33616262_3C5A_56B1_41C2_C2A772EE7986",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Lorem Ipsum",
 "gap": 23,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_B5F6E88B_9493_08D4_4198_D7D5C1DEAE32, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_B59045F2_9493_1835_41DE_3E60A7B32805, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button text 3"
 },
 "id": "Button_33617262_3C5A_56B1_41C1_539608448BD1",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "pressedLabel": "Lorem Ipsum",
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Lorem Ipsum",
 "gap": 5,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_8B4DCEF3_9493_083B_4189_D2BBEAABCE39, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_B5506FF6_9493_083D_4175_2565FEC00830, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button text 4"
 },
 "id": "Button_33628262_3C5A_56B1_41BB_F48E987AED7E",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Lorem Ipsum",
 "gap": 5,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_B5BD2D9B_9493_08F4_41C4_412B2FF594B4, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_B568C9B2_9491_0835_41E0_7C027FD6DCB1, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button text 5"
 },
 "id": "Button_33629262_3C5A_56B1_41CB_6DA7AB3B5FFE",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Lorem Ipsum",
 "gap": 5,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_B64D30CB_9491_386B_41DA_342B819E43AC, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_B6EA9E07_9491_0BDC_41D3_3F6AD3783ABE, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button text 6"
 },
 "id": "Button_3362C262_3C5A_56B1_41B4_0C5E28E8F065",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Lorem ipsum",
 "gap": 5,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_B58F2C4F_9491_086B_41C6_A8369D9E7FB0, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_B539B4C7_9491_185C_419E_962527A957FB, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button text 7"
 },
 "id": "Button_3362D262_3C5A_56B1_41BB_4D6D49A670B0",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Lorem Ipsum",
 "gap": 5,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_B59FFEE6_9491_085D_41D5_8F74C477CA80, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_B7CA2CC3_9491_085B_41C6_518E9C84FB66, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button text 8"
 },
 "id": "Button_3362E262_3C5A_56B1_41CB_5A0D10511955",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Lorem Ipsum",
 "gap": 5,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_B67B571B_9491_79F4_41E0_0469A8275BE5, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_B625A32F_9491_382B_41B3_2E55B1C3018E, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button text 9"
 },
 "id": "Button_3362F262_3C5A_56B1_418A_5CA3EFA84519",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Lorem Ipsum",
 "gap": 5,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_B77CFA6F_9491_082B_41E0_D85FC35AABCA, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_B59EA966_9497_085D_41D4_CC23D3789789, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button text 10"
 },
 "id": "Button_33620262_3C5A_56B1_41C9_116F55CF31EB",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "pressedBackgroundColorRatios": [
  0
 ],
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "pressedBackgroundColor": [
  "#000000"
 ],
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Lorem Ipsum",
 "gap": 5,
 "width": "100%",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_B44B5EBB_9497_082B_41D8_6A78A8A73A6D, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_B6899F1B_9497_09EB_41D0_1592754F094F, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button <BACK"
 },
 "iconURL": "skin/Button_33622262_3C5A_56B1_41CD_9932E3D9A56D.png",
 "id": "Button_33622262_3C5A_56B1_41CD_9932E3D9A56D",
 "backgroundOpacity": 0,
 "iconHeight": 30,
 "paddingBottom": 0,
 "iconWidth": 30,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "rollOverIconURL": "skin/Button_33622262_3C5A_56B1_41CD_9932E3D9A56D_rollover.png",
 "paddingLeft": 5,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "rollOverFontFamily": "Oswald",
 "borderColor": "#000000",
 "rollOverFontSize": 18,
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "pressedBackgroundOpacity": 1,
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 50,
 "fontSize": 18,
 "label": "BACK",
 "gap": 5,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33621262_3C5A_56B1_41CD_64B1978F83A8, false, 0, this.effect_27C1F008_310D_FFFB_41A2_B5C1794EE5C9, 'hideEffect', false); this.setComponentVisibility(this.Container_3361F262_3C5A_56B1_41C5_4A81105CCFDE, true, 0, this.effect_268FAF4D_310E_0075_4179_B2B3CFC7C47E, 'showEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "id": "Container_33623262_3C5A_56B1_41CA_9697DE523CE9",
 "backgroundOpacity": 0.5,
 "width": "100%",
 "paddingBottom": 0,
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "paddingRight": 0,
 "overflow": "scroll",
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "top",
 "minHeight": 1,
 "propagateClick": true,
 "backgroundColorRatios": [
  0,
  1
 ],
 "height": 1,
 "scrollBarColor": "#000000",
 "minWidth": 1,
 "scrollBarVisible": "rollOver",
 "gap": 10,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "layout": "absolute",
 "scrollBarMargin": 2,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "contentOpaque": false,
 "paddingTop": 0,
 "class": "Container",
 "shadow": false,
 "scrollBarOpacity": 0.5,
 "data": {
  "name": "line"
 }
},
{
 "id": "Container_33624262_3C5A_56B1_41CA_3BB339D31D3B",
 "backgroundOpacity": 0,
 "width": "100%",
 "paddingBottom": 0,
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "paddingRight": 0,
 "overflow": "scroll",
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "top",
 "minHeight": 1,
 "propagateClick": true,
 "scrollBarColor": "#000000",
 "minWidth": 1,
 "height": 8,
 "scrollBarVisible": "rollOver",
 "gap": 10,
 "horizontalAlign": "left",
 "layout": "absolute",
 "scrollBarMargin": 2,
 "scrollBarOpacity": 0.5,
 "contentOpaque": false,
 "paddingTop": 0,
 "class": "Container",
 "shadow": false,
 "data": {
  "name": "line separator"
 }
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "rollOverShadow": false,
 "data": {
  "name": "Button text 1"
 },
 "id": "Button_33625262_3C5A_56B1_41C5_E0B5FFEB1A3E",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverShadowBlurRadius": 18,
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Lorem Ipsum",
 "gap": 5,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_B1803CFF_9497_082C_41D4_CAC52C83643D, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_B0DCD7C6_9497_185A_41D8_A531C3BCF55A, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 15,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button text 2"
 },
 "id": "Button_33626262_3C5A_56B1_41B1_F252B518C458",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Lorem Ipsum",
 "gap": 23,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_B09A4863_9491_0854_41D5_538F6C41E041, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_B70347B8_9491_1834_41C3_6D356CC569AB, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button text 3"
 },
 "id": "Button_33627262_3C5A_56B1_41CA_FE37D481C7A8",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "pressedLabel": "Lorem Ipsum",
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Lorem Ipsum",
 "gap": 5,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_B0BB10AF_9491_182C_41B8_D3118E6F2E91, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_B66FC25B_9491_186B_41DD_042FBA348796, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button text 4"
 },
 "id": "Button_33639262_3C5A_56B1_41C0_6D3B81E1EC90",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Lorem Ipsum",
 "gap": 5,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_B60AE61B_9491_3BF4_41DF_19C7BF97DFF0, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_B681F4A4_9491_78DD_41E2_5B76E3856C13, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button text 5"
 },
 "id": "Button_3363A262_3C5A_56B1_41CC_AEA82718E7CC",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Lorem Ipsum",
 "gap": 5,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_B6258D2F_9491_082B_41DE_9AF337AA3DF5, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_B798BAF7_9491_083B_41E0_72A7199D0D31, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button text 6"
 },
 "id": "Button_3363B262_3C5A_56B1_41C2_5DED2F50A12B",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Lorem ipsum",
 "gap": 5,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_B1CE741F_9493_3FEB_41CC_345874C16FAD, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_B0C95277_9493_783C_41D6_8FAD5310A7B0, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button text 7"
 },
 "id": "Button_3363C262_3C5A_56B1_41C6_CFA387ADC708",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Lorem Ipsum",
 "gap": 5,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_B6DC70EB_9493_3854_41DE_A2CA859C752F, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_B0859FF2_9493_0835_41DA_F4FB89B321BF, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button text 8"
 },
 "id": "Button_3363E262_3C5A_56B1_41B4_6156C5EB50EB",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Lorem Ipsum",
 "gap": 5,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_B0F48524_9493_19DC_41CD_D6D8B0EC3851, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_B65E46AF_9493_182B_41DF_8471ED8FC98E, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button text 9"
 },
 "id": "Button_3363F262_3C5A_56B1_41BB_31A015D30906",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Lorem Ipsum",
 "gap": 5,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_B626EB76_9493_083A_41E0_3863BFDE65E0, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_B7830787_9493_38DB_41DB_A8E9E94D0517, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button text 10"
 },
 "id": "Button_33630262_3C5A_56B1_41C1_5E124756E6CE",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "pressedBackgroundColorRatios": [
  0
 ],
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "pressedBackgroundColor": [
  "#000000"
 ],
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Lorem Ipsum",
 "gap": 5,
 "width": "100%",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_B6F65D40_9493_0854_41D3_91100B2C991E, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_B02F7E6B_9491_082B_41CC_A3B8AE1814DE, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button <BACK"
 },
 "iconURL": "skin/Button_33632262_3C5A_56B1_41C0_66BE69B8B006.png",
 "id": "Button_33632262_3C5A_56B1_41C0_66BE69B8B006",
 "backgroundOpacity": 0,
 "iconHeight": 30,
 "paddingBottom": 0,
 "iconWidth": 30,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "rollOverIconURL": "skin/Button_33632262_3C5A_56B1_41C0_66BE69B8B006_rollover.png",
 "paddingLeft": 5,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "rollOverFontFamily": "Oswald",
 "borderColor": "#000000",
 "rollOverFontSize": 18,
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "pressedBackgroundOpacity": 1,
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 50,
 "fontSize": 18,
 "label": "BACK",
 "gap": 5,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33631262_3C5A_56B1_41C7_D2AA0B73207A, false, 0, this.effect_27C1F008_310D_FFFB_41A2_B5C1794EE5C9, 'hideEffect', false); this.setComponentVisibility(this.Container_3361F262_3C5A_56B1_41C5_4A81105CCFDE, true, 0, this.effect_268FAF4D_310E_0075_4179_B2B3CFC7C47E, 'showEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "id": "Container_33633262_3C5A_56B1_41BD_57D398728C0F",
 "backgroundOpacity": 0.5,
 "width": "100%",
 "paddingBottom": 0,
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "paddingRight": 0,
 "overflow": "scroll",
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "top",
 "minHeight": 1,
 "propagateClick": true,
 "backgroundColorRatios": [
  0,
  1
 ],
 "height": 1,
 "scrollBarColor": "#000000",
 "minWidth": 1,
 "scrollBarVisible": "rollOver",
 "gap": 10,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "layout": "absolute",
 "scrollBarMargin": 2,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "contentOpaque": false,
 "paddingTop": 0,
 "class": "Container",
 "shadow": false,
 "scrollBarOpacity": 0.5,
 "data": {
  "name": "line"
 }
},
{
 "id": "Container_33634262_3C5A_56B1_4198_40D991FABF74",
 "backgroundOpacity": 0,
 "width": "100%",
 "paddingBottom": 0,
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "paddingRight": 0,
 "overflow": "scroll",
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "top",
 "minHeight": 1,
 "propagateClick": true,
 "scrollBarColor": "#000000",
 "minWidth": 1,
 "height": 8,
 "scrollBarVisible": "rollOver",
 "gap": 10,
 "horizontalAlign": "left",
 "layout": "absolute",
 "scrollBarMargin": 2,
 "scrollBarOpacity": 0.5,
 "contentOpaque": false,
 "paddingTop": 0,
 "class": "Container",
 "shadow": false,
 "data": {
  "name": "line separator"
 }
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "rollOverShadow": false,
 "data": {
  "name": "Button text 1"
 },
 "id": "Button_33635262_3C5A_56B1_41C9_7859C94DE0E1",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverShadowBlurRadius": 18,
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Lorem Ipsum",
 "gap": 5,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_B067415B_9491_F874_41D1_8A279D72E996, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_B1E90B83_9491_08D4_41D3_68B861E7D819, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 15,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button text 2"
 },
 "id": "Button_33637262_3C5A_56B1_4193_F4D2000B143C",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Lorem Ipsum",
 "gap": 23,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_B1D80C9F_9491_08EB_41DD_FC28B6347ECB, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_B04E5807_9491_17DB_41DC_E77570FB08FA, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button text 3"
 },
 "id": "Button_33648262_3C5A_56B1_41C8_4BD9ED1109DC",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "pressedLabel": "Lorem Ipsum",
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Lorem Ipsum",
 "gap": 5,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_B34BF78D_94B1_F8EC_41CF_9FD95971A634, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_B3C94E6D_94B1_082F_41D1_5D861E9658E5, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button text 4"
 },
 "id": "Button_33620262_3C5A_56B1_41C1_8867A84F9B91",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Lorem Ipsum",
 "gap": 5,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_B34A3F38_94B1_0834_41DF_0359CC70247E, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_B3CF3F9D_94B1_08EC_41D9_E24CD7733252, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button text 5"
 },
 "id": "Button_33621262_3C5A_56B1_41B5_1A2DB2C8BF6D",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Lorem Ipsum",
 "gap": 5,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_B328B944_94B1_085D_41D2_100952628A44, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_B3FEF8A1_94B1_08D4_41E1_B824963794F5, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button text 6"
 },
 "id": "Button_33622262_3C5A_56B1_41A6_D6CE374A834E",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Lorem ipsum",
 "gap": 5,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_B265A3B0_94B3_3834_41D1_12F31D8BFE52, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_B27E5D6D_94B3_082C_41E1_33D169919C25, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button text 7"
 },
 "id": "Button_33623262_3C5A_56B1_41A7_2B169C16A687",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Lorem Ipsum",
 "gap": 5,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_B176C187_94B3_18DC_41DD_86A1B3A6D16A, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_B22B4AA8_94B3_08D5_41E0_E23ACF2CDC21, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button text 8"
 },
 "id": "Button_33624262_3C5A_56B1_41AA_A0FB84ED8BC7",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Lorem Ipsum",
 "gap": 5,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_BCBF1381_94B1_18D4_41DA_F5BC32E00C21, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_B21F8580_94B3_18D5_41C5_19BFB320DA74, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button text 9"
 },
 "id": "Button_33625262_3C5A_56B1_418D_4EFA25D513F7",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "width": "100%",
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Lorem Ipsum",
 "gap": 5,
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_B3554030_94B1_3834_41C9_475DE0CD0469, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_B3F4D89D_94B1_08EC_41A7_AA127AB48C60, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "textDecoration": "none",
 "fontFamily": "Oswald",
 "data": {
  "name": "Button text 10"
 },
 "id": "Button_33627262_3C5A_56B1_41CD_91DEF4AD2A32",
 "backgroundOpacity": 0,
 "iconHeight": 32,
 "paddingBottom": 0,
 "iconWidth": 32,
 "shadowColor": "#000000",
 "pressedBackgroundColorRatios": [
  0
 ],
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverBackgroundOpacity": 0.8,
 "paddingLeft": 10,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": true,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorRatios": [
  0,
  1
 ],
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "rollOverBackgroundColor": [
  "#5CA1DE"
 ],
 "pressedBackgroundColor": [
  "#000000"
 ],
 "iconBeforeLabel": true,
 "minWidth": 1,
 "mode": "push",
 "height": 36,
 "fontSize": 18,
 "label": "Lorem Ipsum",
 "gap": 5,
 "width": "100%",
 "horizontalAlign": "left",
 "backgroundColorDirection": "vertical",
 "click": "this.setComponentVisibility(this.Container_33607262_3C5A_56B1_41C5_F10D1CC9F766, true, 0, this.effect_B1670F28_94B1_09D5_41A1_2C5A4ED7D4DC, 'showEffect', false); this.setComponentVisibility(this.Container_3361A262_3C5A_56B1_41B4_6839ABA92A06, false, 0, this.effect_B24695C0_94B1_F855_41D9_964355EF2B59, 'hideEffect', false)",
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "paddingTop": 0,
 "class": "Button",
 "fontStyle": "italic",
 "shadow": false,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "maxHeight": 101,
 "maxWidth": 101,
 "id": "IconButton_33623262_3C5A_56B1_41B9_BF92BF5AFCC8",
 "backgroundOpacity": 0,
 "width": 44,
 "paddingBottom": 0,
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverIconURL": "skin/IconButton_33623262_3C5A_56B1_41B9_BF92BF5AFCC8_rollover.png",
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": false,
 "minWidth": 1,
 "mode": "push",
 "height": 44,
 "horizontalAlign": "center",
 "transparencyActive": true,
 "paddingTop": 0,
 "class": "IconButton",
 "shadow": false,
 "iconURL": "skin/IconButton_33623262_3C5A_56B1_41B9_BF92BF5AFCC8.png",
 "cursor": "hand",
 "data": {
  "name": "IconButton Info"
 }
},
{
 "maxHeight": 101,
 "maxWidth": 101,
 "id": "IconButton_33624262_3C5A_56B1_41C3_D1F50F95B236",
 "backgroundOpacity": 0,
 "width": 44,
 "paddingBottom": 0,
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverIconURL": "skin/IconButton_33624262_3C5A_56B1_41C3_D1F50F95B236_rollover.png",
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": false,
 "minWidth": 1,
 "mode": "push",
 "height": 44,
 "horizontalAlign": "center",
 "transparencyActive": false,
 "paddingTop": 0,
 "class": "IconButton",
 "shadow": false,
 "iconURL": "skin/IconButton_33624262_3C5A_56B1_41C3_D1F50F95B236.png",
 "cursor": "hand",
 "data": {
  "name": "IconButton Thumblist"
 }
},
{
 "maxHeight": 101,
 "maxWidth": 101,
 "id": "IconButton_33625262_3C5A_56B1_41C6_8D8D3E112DE6",
 "backgroundOpacity": 0,
 "width": 44,
 "paddingBottom": 0,
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverIconURL": "skin/IconButton_33625262_3C5A_56B1_41C6_8D8D3E112DE6_rollover.png",
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": false,
 "minWidth": 1,
 "mode": "push",
 "height": 44,
 "horizontalAlign": "center",
 "transparencyActive": false,
 "paddingTop": 0,
 "class": "IconButton",
 "shadow": false,
 "iconURL": "skin/IconButton_33625262_3C5A_56B1_41C6_8D8D3E112DE6.png",
 "cursor": "hand",
 "data": {
  "name": "IconButton Location"
 }
},
{
 "maxHeight": 101,
 "maxWidth": 101,
 "id": "IconButton_33626262_3C5A_56B1_41A6_CE3F9D6421CB",
 "backgroundOpacity": 0,
 "width": 44,
 "paddingBottom": 0,
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverIconURL": "skin/IconButton_33626262_3C5A_56B1_41A6_CE3F9D6421CB_rollover.png",
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": false,
 "minWidth": 1,
 "mode": "push",
 "height": 44,
 "horizontalAlign": "center",
 "transparencyActive": false,
 "paddingTop": 0,
 "class": "IconButton",
 "shadow": false,
 "iconURL": "skin/IconButton_33626262_3C5A_56B1_41A6_CE3F9D6421CB.png",
 "cursor": "hand",
 "data": {
  "name": "IconButton Photoalbum"
 }
},
{
 "maxHeight": 101,
 "maxWidth": 101,
 "id": "IconButton_33638262_3C5A_56B1_41B2_5C2849F1029B",
 "backgroundOpacity": 0,
 "width": 44,
 "paddingBottom": 0,
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverIconURL": "skin/IconButton_33638262_3C5A_56B1_41B2_5C2849F1029B_rollover.png",
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": false,
 "minWidth": 1,
 "mode": "push",
 "height": 44,
 "horizontalAlign": "center",
 "transparencyActive": true,
 "paddingTop": 0,
 "class": "IconButton",
 "shadow": false,
 "iconURL": "skin/IconButton_33638262_3C5A_56B1_41B2_5C2849F1029B.png",
 "cursor": "hand",
 "data": {
  "name": "IconButton Floorplan"
 }
},
{
 "maxHeight": 101,
 "maxWidth": 101,
 "id": "IconButton_33639262_3C5A_56B1_41BA_3D664F52BFBE",
 "backgroundOpacity": 0,
 "width": 44,
 "paddingBottom": 0,
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverIconURL": "skin/IconButton_33639262_3C5A_56B1_41BA_3D664F52BFBE_rollover.png",
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": false,
 "minWidth": 1,
 "mode": "push",
 "height": 44,
 "horizontalAlign": "center",
 "pressedIconURL": "skin/IconButton_33639262_3C5A_56B1_41BA_3D664F52BFBE_pressed.png",
 "transparencyActive": false,
 "pressedRollOverIconURL": "skin/IconButton_33639262_3C5A_56B1_41BA_3D664F52BFBE_pressed_rollover.png",
 "paddingTop": 0,
 "class": "IconButton",
 "shadow": false,
 "iconURL": "skin/IconButton_33639262_3C5A_56B1_41BA_3D664F52BFBE.png",
 "cursor": "hand",
 "data": {
  "name": "IconButton Realtor"
 }
},
{
 "maxHeight": 101,
 "maxWidth": 101,
 "id": "IconButton_3363A262_3C5A_56B1_41C1_8AAB8A1F77C2",
 "backgroundOpacity": 0,
 "width": 44,
 "paddingBottom": 0,
 "borderRadius": 0,
 "paddingRight": 0,
 "rollOverIconURL": "skin/IconButton_3363A262_3C5A_56B1_41C1_8AAB8A1F77C2_rollover.png",
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": false,
 "minWidth": 1,
 "mode": "push",
 "height": 44,
 "horizontalAlign": "center",
 "transparencyActive": false,
 "paddingTop": 0,
 "class": "IconButton",
 "shadow": false,
 "iconURL": "skin/IconButton_3363A262_3C5A_56B1_41C1_8AAB8A1F77C2.png",
 "cursor": "hand",
 "data": {
  "name": "IconButton Video"
 }
},
{
 "maxHeight": 101,
 "maxWidth": 101,
 "id": "IconButton_3363B262_3C5A_56B1_41CB_25E1D910C4B8",
 "backgroundOpacity": 0,
 "width": 50,
 "paddingBottom": 0,
 "borderRadius": 0,
 "paddingRight": 0,
 "paddingLeft": 0,
 "borderSize": 0,
 "verticalAlign": "middle",
 "minHeight": 1,
 "propagateClick": false,
 "minWidth": 1,
 "mode": "push",
 "height": 50,
 "horizontalAlign": "center",
 "pressedIconURL": "skin/IconButton_3363B262_3C5A_56B1_41CB_25E1D910C4B8_pressed.png",
 "transparencyActive": false,
 "pressedRollOverIconURL": "skin/IconButton_3363B262_3C5A_56B1_41CB_25E1D910C4B8_pressed_rollover.png",
 "paddingTop": 0,
 "class": "IconButton",
 "visible": false,
 "shadow": false,
 "iconURL": "skin/IconButton_3363B262_3C5A_56B1_41CB_25E1D910C4B8.png",
 "cursor": "hand",
 "data": {
  "name": "IconButton --"
 }
}],
 "scrollBarColor": "#000000",
 "desktopMipmappingEnabled": false,
 "mobileMipmappingEnabled": false,
 "minWidth": 20,
 "scrollBarVisible": "rollOver",
 "gap": 10,
 "horizontalAlign": "left",
 "layout": "absolute",
 "scrollBarMargin": 2,
 "scrollBarOpacity": 0.5,
 "mouseWheelEnabled": true,
 "scripts": {
  "pauseGlobalAudios": function(caller, exclude){  if (window.pauseGlobalAudiosState == undefined) window.pauseGlobalAudiosState = {}; if (window.pauseGlobalAudiosList == undefined) window.pauseGlobalAudiosList = []; if (caller in window.pauseGlobalAudiosState) { return; } var audios = this.getByClassName('Audio').concat(this.getByClassName('VideoPanoramaOverlay')); if (window.currentGlobalAudios != undefined) audios = audios.concat(Object.values(window.currentGlobalAudios)); var audiosPaused = []; var values = Object.values(window.pauseGlobalAudiosState); for (var i = 0, count = values.length; i<count; ++i) { var objAudios = values[i]; for (var j = 0; j<objAudios.length; ++j) { var a = objAudios[j]; if(audiosPaused.indexOf(a) == -1) audiosPaused.push(a); } } window.pauseGlobalAudiosState[caller] = audiosPaused; for (var i = 0, count = audios.length; i < count; ++i) { var a = audios[i]; if (a.get('state') == 'playing' && (exclude == undefined || exclude.indexOf(a) == -1)) { a.pause(); audiosPaused.push(a); } } },
  "shareTwitter": function(url){  window.open('https://twitter.com/intent/tweet?source=webclient&url=' + url, '_blank'); },
  "showPopupMedia": function(w, media, playList, popupMaxWidth, popupMaxHeight, autoCloseWhenFinished, stopAudios){  var self = this; var closeFunction = function(){ playList.set('selectedIndex', -1); self.MainViewer.set('toolTipEnabled', true); if(stopAudios) { self.resumeGlobalAudios(); } this.resumePlayers(playersPaused, !stopAudios); if(isVideo) { this.unbind('resize', resizeFunction, this); } w.unbind('close', closeFunction, this); }; var endFunction = function(){ w.hide(); }; var resizeFunction = function(){ var getWinValue = function(property){ return w.get(property) || 0; }; var parentWidth = self.get('actualWidth'); var parentHeight = self.get('actualHeight'); var mediaWidth = self.getMediaWidth(media); var mediaHeight = self.getMediaHeight(media); var popupMaxWidthNumber = parseFloat(popupMaxWidth) / 100; var popupMaxHeightNumber = parseFloat(popupMaxHeight) / 100; var windowWidth = popupMaxWidthNumber * parentWidth; var windowHeight = popupMaxHeightNumber * parentHeight; var footerHeight = getWinValue('footerHeight'); var headerHeight = getWinValue('headerHeight'); if(!headerHeight) { var closeButtonHeight = getWinValue('closeButtonIconHeight') + getWinValue('closeButtonPaddingTop') + getWinValue('closeButtonPaddingBottom'); var titleHeight = self.getPixels(getWinValue('titleFontSize')) + getWinValue('titlePaddingTop') + getWinValue('titlePaddingBottom'); headerHeight = closeButtonHeight > titleHeight ? closeButtonHeight : titleHeight; headerHeight += getWinValue('headerPaddingTop') + getWinValue('headerPaddingBottom'); } var contentWindowWidth = windowWidth - getWinValue('bodyPaddingLeft') - getWinValue('bodyPaddingRight') - getWinValue('paddingLeft') - getWinValue('paddingRight'); var contentWindowHeight = windowHeight - headerHeight - footerHeight - getWinValue('bodyPaddingTop') - getWinValue('bodyPaddingBottom') - getWinValue('paddingTop') - getWinValue('paddingBottom'); var parentAspectRatio = contentWindowWidth / contentWindowHeight; var mediaAspectRatio = mediaWidth / mediaHeight; if(parentAspectRatio > mediaAspectRatio) { windowWidth = contentWindowHeight * mediaAspectRatio + getWinValue('bodyPaddingLeft') + getWinValue('bodyPaddingRight') + getWinValue('paddingLeft') + getWinValue('paddingRight'); } else { windowHeight = contentWindowWidth / mediaAspectRatio + headerHeight + footerHeight + getWinValue('bodyPaddingTop') + getWinValue('bodyPaddingBottom') + getWinValue('paddingTop') + getWinValue('paddingBottom'); } if(windowWidth > parentWidth * popupMaxWidthNumber) { windowWidth = parentWidth * popupMaxWidthNumber; } if(windowHeight > parentHeight * popupMaxHeightNumber) { windowHeight = parentHeight * popupMaxHeightNumber; } w.set('width', windowWidth); w.set('height', windowHeight); w.set('x', (parentWidth - getWinValue('actualWidth')) * 0.5); w.set('y', (parentHeight - getWinValue('actualHeight')) * 0.5); }; if(autoCloseWhenFinished){ this.executeFunctionWhenChange(playList, 0, endFunction); } var mediaClass = media.get('class'); var isVideo = mediaClass == 'Video' || mediaClass == 'Video360'; playList.set('selectedIndex', 0); if(isVideo){ this.bind('resize', resizeFunction, this); resizeFunction(); playList.get('items')[0].get('player').play(); } else { w.set('width', popupMaxWidth); w.set('height', popupMaxHeight); } this.MainViewer.set('toolTipEnabled', false); if(stopAudios) { this.pauseGlobalAudios(); } var playersPaused = this.pauseCurrentPlayers(!stopAudios); w.bind('close', closeFunction, this); w.show(this, true); },
  "triggerOverlay": function(overlay, eventName){  if(overlay.get('areas') != undefined) { var areas = overlay.get('areas'); for(var i = 0; i<areas.length; ++i) { areas[i].trigger(eventName); } } else { overlay.trigger(eventName); } },
  "getMediaHeight": function(media){  switch(media.get('class')){ case 'Video360': var res = media.get('video'); if(res instanceof Array){ var maxH=0; for(var i=0; i<res.length; i++){ var r = res[i]; if(r.get('height') > maxH) maxH = r.get('height'); } return maxH; }else{ return r.get('height') } default: return media.get('height'); } },
  "playAudioList": function(audios){  if(audios.length == 0) return; var currentAudioCount = -1; var currentAudio; var playGlobalAudioFunction = this.playGlobalAudio; var playNext = function(){ if(++currentAudioCount >= audios.length) currentAudioCount = 0; currentAudio = audios[currentAudioCount]; playGlobalAudioFunction(currentAudio, playNext); }; playNext(); },
  "getPlayListWithMedia": function(media, onlySelected){  var playLists = this.getByClassName('PlayList'); for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(onlySelected && playList.get('selectedIndex') == -1) continue; if(this.getPlayListItemByMedia(playList, media) != undefined) return playList; } return undefined; },
  "updateMediaLabelFromPlayList": function(playList, htmlText, playListItemStopToDispose){  var changeFunction = function(){ var index = playList.get('selectedIndex'); if(index >= 0){ var beginFunction = function(){ playListItem.unbind('begin', beginFunction); setMediaLabel(index); }; var setMediaLabel = function(index){ var media = playListItem.get('media'); var text = media.get('data'); if(!text) text = media.get('label'); setHtml(text); }; var setHtml = function(text){ if(text !== undefined) { htmlText.set('html', '<div style=\"text-align:left\"><SPAN STYLE=\"color:#FFFFFF;font-size:12px;font-family:Verdana\"><span color=\"white\" font-family=\"Verdana\" font-size=\"12px\">' + text + '</SPAN></div>'); } else { htmlText.set('html', ''); } }; var playListItem = playList.get('items')[index]; if(htmlText.get('html')){ setHtml('Loading...'); playListItem.bind('begin', beginFunction); } else{ setMediaLabel(index); } } }; var disposeFunction = function(){ htmlText.set('html', undefined); playList.unbind('change', changeFunction, this); playListItemStopToDispose.unbind('stop', disposeFunction, this); }; if(playListItemStopToDispose){ playListItemStopToDispose.bind('stop', disposeFunction, this); } playList.bind('change', changeFunction, this); changeFunction(); },
  "setMapLocation": function(panoramaPlayListItem, mapPlayer){  var resetFunction = function(){ panoramaPlayListItem.unbind('stop', resetFunction, this); player.set('mapPlayer', null); }; panoramaPlayListItem.bind('stop', resetFunction, this); var player = panoramaPlayListItem.get('player'); player.set('mapPlayer', mapPlayer); },
  "visibleComponentsIfPlayerFlagEnabled": function(components, playerFlag){  var enabled = this.get(playerFlag); for(var i in components){ components[i].set('visible', enabled); } },
  "historyGoBack": function(playList){  var history = this.get('data')['history'][playList.get('id')]; if(history != undefined) { history.back(); } },
  "keepComponentVisibility": function(component, keep){  var key = 'keepVisibility_' + component.get('id'); var value = this.getKey(key); if(value == undefined && keep) { this.registerKey(key, keep); } else if(value != undefined && !keep) { this.unregisterKey(key); } },
  "getGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios != undefined && audio.get('id') in audios){ audio = audios[audio.get('id')]; } return audio; },
  "setMediaBehaviour": function(playList, index, mediaDispatcher){  var self = this; var stateChangeFunction = function(event){ if(event.data.state == 'stopped'){ dispose.call(this, true); } }; var onBeginFunction = function() { item.unbind('begin', onBeginFunction, self); var media = item.get('media'); if(media.get('class') != 'Panorama' || (media.get('camera') != undefined && media.get('camera').get('initialSequence') != undefined)){ player.bind('stateChange', stateChangeFunction, self); } }; var changeFunction = function(){ var index = playListDispatcher.get('selectedIndex'); if(index != -1){ indexDispatcher = index; dispose.call(this, false); } }; var disposeCallback = function(){ dispose.call(this, false); }; var dispose = function(forceDispose){ if(!playListDispatcher) return; var media = item.get('media'); if((media.get('class') == 'Video360' || media.get('class') == 'Video') && media.get('loop') == true && !forceDispose) return; playList.set('selectedIndex', -1); if(panoramaSequence && panoramaSequenceIndex != -1){ if(panoramaSequence) { if(panoramaSequenceIndex > 0 && panoramaSequence.get('movements')[panoramaSequenceIndex-1].get('class') == 'TargetPanoramaCameraMovement'){ var initialPosition = camera.get('initialPosition'); var oldYaw = initialPosition.get('yaw'); var oldPitch = initialPosition.get('pitch'); var oldHfov = initialPosition.get('hfov'); var previousMovement = panoramaSequence.get('movements')[panoramaSequenceIndex-1]; initialPosition.set('yaw', previousMovement.get('targetYaw')); initialPosition.set('pitch', previousMovement.get('targetPitch')); initialPosition.set('hfov', previousMovement.get('targetHfov')); var restoreInitialPositionFunction = function(event){ initialPosition.set('yaw', oldYaw); initialPosition.set('pitch', oldPitch); initialPosition.set('hfov', oldHfov); itemDispatcher.unbind('end', restoreInitialPositionFunction, this); }; itemDispatcher.bind('end', restoreInitialPositionFunction, this); } panoramaSequence.set('movementIndex', panoramaSequenceIndex); } } if(player){ item.unbind('begin', onBeginFunction, this); player.unbind('stateChange', stateChangeFunction, this); for(var i = 0; i<buttons.length; ++i) { buttons[i].unbind('click', disposeCallback, this); } } if(sameViewerArea){ var currentMedia = this.getMediaFromPlayer(player); if(currentMedia == undefined || currentMedia == item.get('media')){ playListDispatcher.set('selectedIndex', indexDispatcher); } if(playList != playListDispatcher) playListDispatcher.unbind('change', changeFunction, this); } else{ viewerArea.set('visible', viewerVisibility); } playListDispatcher = undefined; }; var mediaDispatcherByParam = mediaDispatcher != undefined; if(!mediaDispatcher){ var currentIndex = playList.get('selectedIndex'); var currentPlayer = (currentIndex != -1) ? playList.get('items')[playList.get('selectedIndex')].get('player') : this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer) { mediaDispatcher = this.getMediaFromPlayer(currentPlayer); } } var playListDispatcher = mediaDispatcher ? this.getPlayListWithMedia(mediaDispatcher, true) : undefined; if(!playListDispatcher){ playList.set('selectedIndex', index); return; } var indexDispatcher = playListDispatcher.get('selectedIndex'); if(playList.get('selectedIndex') == index || indexDispatcher == -1){ return; } var item = playList.get('items')[index]; var itemDispatcher = playListDispatcher.get('items')[indexDispatcher]; var player = item.get('player'); var viewerArea = player.get('viewerArea'); var viewerVisibility = viewerArea.get('visible'); var sameViewerArea = viewerArea == itemDispatcher.get('player').get('viewerArea'); if(sameViewerArea){ if(playList != playListDispatcher){ playListDispatcher.set('selectedIndex', -1); playListDispatcher.bind('change', changeFunction, this); } } else{ viewerArea.set('visible', true); } var panoramaSequenceIndex = -1; var panoramaSequence = undefined; var camera = itemDispatcher.get('camera'); if(camera){ panoramaSequence = camera.get('initialSequence'); if(panoramaSequence) { panoramaSequenceIndex = panoramaSequence.get('movementIndex'); } } playList.set('selectedIndex', index); var buttons = []; var addButtons = function(property){ var value = player.get(property); if(value == undefined) return; if(Array.isArray(value)) buttons = buttons.concat(value); else buttons.push(value); }; addButtons('buttonStop'); for(var i = 0; i<buttons.length; ++i) { buttons[i].bind('click', disposeCallback, this); } if(player != itemDispatcher.get('player') || !mediaDispatcherByParam){ item.bind('begin', onBeginFunction, self); } this.executeFunctionWhenChange(playList, index, disposeCallback); },
  "startPanoramaWithCamera": function(media, camera){  if(window.currentPanoramasWithCameraChanged != undefined && window.currentPanoramasWithCameraChanged.indexOf(media) != -1){ return; } var playLists = this.getByClassName('PlayList'); if(playLists.length == 0) return; var restoreItems = []; for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ var item = items[j]; if(item.get('media') == media && (item.get('class') == 'PanoramaPlayListItem' || item.get('class') == 'Video360PlayListItem')){ restoreItems.push({camera: item.get('camera'), item: item}); item.set('camera', camera); } } } if(restoreItems.length > 0) { if(window.currentPanoramasWithCameraChanged == undefined) { window.currentPanoramasWithCameraChanged = [media]; } else { window.currentPanoramasWithCameraChanged.push(media); } var restoreCameraOnStop = function(){ var index = window.currentPanoramasWithCameraChanged.indexOf(media); if(index != -1) { window.currentPanoramasWithCameraChanged.splice(index, 1); } for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.set('camera', restoreItems[i].camera); restoreItems[i].item.unbind('stop', restoreCameraOnStop, this); } }; for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.bind('stop', restoreCameraOnStop, this); } } },
  "getOverlays": function(media){  switch(media.get('class')){ case 'Panorama': var overlays = media.get('overlays').concat() || []; var frames = media.get('frames'); for(var j = 0; j<frames.length; ++j){ overlays = overlays.concat(frames[j].get('overlays') || []); } return overlays; case 'Video360': case 'Map': return media.get('overlays') || []; default: return []; } },
  "setComponentVisibility": function(component, visible, applyAt, effect, propertyEffect, ignoreClearTimeout){  var keepVisibility = this.getKey('keepVisibility_' + component.get('id')); if(keepVisibility) return; this.unregisterKey('visibility_'+component.get('id')); var changeVisibility = function(){ if(effect && propertyEffect){ component.set(propertyEffect, effect); } component.set('visible', visible); if(component.get('class') == 'ViewerArea'){ try{ if(visible) component.restart(); else if(component.get('playbackState') == 'playing') component.pause(); } catch(e){}; } }; var effectTimeoutName = 'effectTimeout_'+component.get('id'); if(!ignoreClearTimeout && window.hasOwnProperty(effectTimeoutName)){ var effectTimeout = window[effectTimeoutName]; if(effectTimeout instanceof Array){ for(var i=0; i<effectTimeout.length; i++){ clearTimeout(effectTimeout[i]) } }else{ clearTimeout(effectTimeout); } delete window[effectTimeoutName]; } else if(visible == component.get('visible') && !ignoreClearTimeout) return; if(applyAt && applyAt > 0){ var effectTimeout = setTimeout(function(){ if(window[effectTimeoutName] instanceof Array) { var arrayTimeoutVal = window[effectTimeoutName]; var index = arrayTimeoutVal.indexOf(effectTimeout); arrayTimeoutVal.splice(index, 1); if(arrayTimeoutVal.length == 0){ delete window[effectTimeoutName]; } }else{ delete window[effectTimeoutName]; } changeVisibility(); }, applyAt); if(window.hasOwnProperty(effectTimeoutName)){ window[effectTimeoutName] = [window[effectTimeoutName], effectTimeout]; }else{ window[effectTimeoutName] = effectTimeout; } } else{ changeVisibility(); } },
  "playGlobalAudio": function(audio, endCallback){  var endFunction = function(){ audio.unbind('end', endFunction, this); this.stopGlobalAudio(audio); if(endCallback) endCallback(); }; audio = this.getGlobalAudio(audio); var audios = window.currentGlobalAudios; if(!audios){ audios = window.currentGlobalAudios = {}; } audios[audio.get('id')] = audio; if(audio.get('state') == 'playing'){ return audio; } if(!audio.get('loop')){ audio.bind('end', endFunction, this); } audio.play(); return audio; },
  "playGlobalAudioWhilePlay": function(playList, index, audio, endCallback){  var changeFunction = function(event){ if(event.data.previousSelectedIndex == index){ this.stopGlobalAudio(audio); if(isPanorama) { var media = playListItem.get('media'); var audios = media.get('audios'); audios.splice(audios.indexOf(audio), 1); media.set('audios', audios); } playList.unbind('change', changeFunction, this); if(endCallback) endCallback(); } }; var audios = window.currentGlobalAudios; if(audios && audio.get('id') in audios){ audio = audios[audio.get('id')]; if(audio.get('state') != 'playing'){ audio.play(); } return audio; } playList.bind('change', changeFunction, this); var playListItem = playList.get('items')[index]; var isPanorama = playListItem.get('class') == 'PanoramaPlayListItem'; if(isPanorama) { var media = playListItem.get('media'); var audios = (media.get('audios') || []).slice(); if(audio.get('class') == 'MediaAudio') { var panoramaAudio = this.rootPlayer.createInstance('PanoramaAudio'); panoramaAudio.set('autoplay', false); panoramaAudio.set('audio', audio.get('audio')); panoramaAudio.set('loop', audio.get('loop')); panoramaAudio.set('id', audio.get('id')); var stateChangeFunctions = audio.getBindings('stateChange'); for(var i = 0; i<stateChangeFunctions.length; ++i){ var f = stateChangeFunctions[i]; if(typeof f == 'string') f = new Function('event', f); panoramaAudio.bind('stateChange', f, this); } audio = panoramaAudio; } audios.push(audio); media.set('audios', audios); } return this.playGlobalAudio(audio, endCallback); },
  "getMediaByName": function(name){  var list = this.getByClassName('Media'); for(var i = 0, count = list.length; i<count; ++i){ var media = list[i]; if((media.get('class') == 'Audio' && media.get('data').label == name) || media.get('label') == name){ return media; } } return undefined; },
  "showPopupPanoramaOverlay": function(popupPanoramaOverlay, closeButtonProperties, imageHD, toggleImage, toggleImageHD, autoCloseMilliSeconds, audio, stopBackgroundAudio){  var self = this; this.MainViewer.set('toolTipEnabled', false); var cardboardEnabled = this.isCardboardViewMode(); if(!cardboardEnabled) { var zoomImage = this.zoomImagePopupPanorama; var showDuration = popupPanoramaOverlay.get('showDuration'); var hideDuration = popupPanoramaOverlay.get('hideDuration'); var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); var popupMaxWidthBackup = popupPanoramaOverlay.get('popupMaxWidth'); var popupMaxHeightBackup = popupPanoramaOverlay.get('popupMaxHeight'); var showEndFunction = function() { var loadedFunction = function(){ if(!self.isCardboardViewMode()) popupPanoramaOverlay.set('visible', false); }; popupPanoramaOverlay.unbind('showEnd', showEndFunction, self); popupPanoramaOverlay.set('showDuration', 1); popupPanoramaOverlay.set('hideDuration', 1); self.showPopupImage(imageHD, toggleImageHD, popupPanoramaOverlay.get('popupMaxWidth'), popupPanoramaOverlay.get('popupMaxHeight'), null, null, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedFunction, hideFunction); }; var hideFunction = function() { var restoreShowDurationFunction = function(){ popupPanoramaOverlay.unbind('showEnd', restoreShowDurationFunction, self); popupPanoramaOverlay.set('visible', false); popupPanoramaOverlay.set('showDuration', showDuration); popupPanoramaOverlay.set('popupMaxWidth', popupMaxWidthBackup); popupPanoramaOverlay.set('popupMaxHeight', popupMaxHeightBackup); }; self.resumePlayers(playersPaused, audio == null || !stopBackgroundAudio); var currentWidth = zoomImage.get('imageWidth'); var currentHeight = zoomImage.get('imageHeight'); popupPanoramaOverlay.bind('showEnd', restoreShowDurationFunction, self, true); popupPanoramaOverlay.set('showDuration', 1); popupPanoramaOverlay.set('hideDuration', hideDuration); popupPanoramaOverlay.set('popupMaxWidth', currentWidth); popupPanoramaOverlay.set('popupMaxHeight', currentHeight); if(popupPanoramaOverlay.get('visible')) restoreShowDurationFunction(); else popupPanoramaOverlay.set('visible', true); self.MainViewer.set('toolTipEnabled', true); }; if(!imageHD){ imageHD = popupPanoramaOverlay.get('image'); } if(!toggleImageHD && toggleImage){ toggleImageHD = toggleImage; } popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); } else { var hideEndFunction = function() { self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } popupPanoramaOverlay.unbind('hideEnd', hideEndFunction, self); self.MainViewer.set('toolTipEnabled', true); }; var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } popupPanoramaOverlay.bind('hideEnd', hideEndFunction, this, true); } popupPanoramaOverlay.set('visible', true); },
  "getActivePlayerWithViewer": function(viewerArea){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); players = players.concat(this.getByClassName('MapPlayer')); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('viewerArea') == viewerArea) { var playerClass = player.get('class'); if(playerClass == 'PanoramaPlayer' && (player.get('panorama') != undefined || player.get('video') != undefined)) return player; else if((playerClass == 'VideoPlayer' || playerClass == 'Video360Player') && player.get('video') != undefined) return player; else if(playerClass == 'PhotoAlbumPlayer' && player.get('photoAlbum') != undefined) return player; else if(playerClass == 'MapPlayer' && player.get('map') != undefined) return player; } } return undefined; },
  "setOverlayBehaviour": function(overlay, media, action){  var executeFunc = function() { switch(action){ case 'triggerClick': this.triggerOverlay(overlay, 'click'); break; case 'stop': case 'play': case 'pause': overlay[action](); break; case 'togglePlayPause': case 'togglePlayStop': if(overlay.get('state') == 'playing') overlay[action == 'togglePlayPause' ? 'pause' : 'stop'](); else overlay.play(); break; } if(window.overlaysDispatched == undefined) window.overlaysDispatched = {}; var id = overlay.get('id'); window.overlaysDispatched[id] = true; setTimeout(function(){ delete window.overlaysDispatched[id]; }, 2000); }; if(window.overlaysDispatched != undefined && overlay.get('id') in window.overlaysDispatched) return; var playList = this.getPlayListWithMedia(media, true); if(playList != undefined){ var item = this.getPlayListItemByMedia(playList, media); if(playList.get('items').indexOf(item) != playList.get('selectedIndex')){ var beginFunc = function(e){ item.unbind('begin', beginFunc, this); executeFunc.call(this); }; item.bind('begin', beginFunc, this); return; } } executeFunc.call(this); },
  "historyGoForward": function(playList){  var history = this.get('data')['history'][playList.get('id')]; if(history != undefined) { history.forward(); } },
  "setMainMediaByIndex": function(index){  var item = undefined; if(index >= 0 && index < this.mainPlayList.get('items').length){ this.mainPlayList.set('selectedIndex', index); item = this.mainPlayList.get('items')[index]; } return item; },
  "getPlayListItemByMedia": function(playList, media){  var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ var item = items[j]; if(item.get('media') == media) return item; } return undefined; },
  "getKey": function(key){  return window[key]; },
  "setPanoramaCameraWithSpot": function(playListItem, yaw, pitch){  var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); var initialPosition = newCamera.get('initialPosition'); initialPosition.set('yaw', yaw); initialPosition.set('pitch', pitch); this.startPanoramaWithCamera(panorama, newCamera); },
  "init": function(){  if(!Object.hasOwnProperty('values')) { Object.values = function(o){ return Object.keys(o).map(function(e) { return o[e]; }); }; } var history = this.get('data')['history']; var playListChangeFunc = function(e){ var playList = e.source; var index = playList.get('selectedIndex'); if(index < 0) return; var id = playList.get('id'); if(!history.hasOwnProperty(id)) history[id] = new HistoryData(playList); history[id].add(index); }; var playLists = this.getByClassName('PlayList'); for(var i = 0, count = playLists.length; i<count; ++i) { var playList = playLists[i]; playList.bind('change', playListChangeFunc, this); } },
  "stopGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; if(audio){ delete audios[audio.get('id')]; if(Object.keys(audios).length == 0){ window.currentGlobalAudios = undefined; } } } if(audio) audio.stop(); },
  "changePlayListWithSameSpot": function(playList, newIndex){  var currentIndex = playList.get('selectedIndex'); if (currentIndex >= 0 && newIndex >= 0 && currentIndex != newIndex) { var currentItem = playList.get('items')[currentIndex]; var newItem = playList.get('items')[newIndex]; var currentPlayer = currentItem.get('player'); var newPlayer = newItem.get('player'); if ((currentPlayer.get('class') == 'PanoramaPlayer' || currentPlayer.get('class') == 'Video360Player') && (newPlayer.get('class') == 'PanoramaPlayer' || newPlayer.get('class') == 'Video360Player')) { var newCamera = this.cloneCamera(newItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, currentItem.get('media')); this.startPanoramaWithCamera(newItem.get('media'), newCamera); } } },
  "getPanoramaOverlayByName": function(panorama, name){  var overlays = this.getOverlays(panorama); for(var i = 0, count = overlays.length; i<count; ++i){ var overlay = overlays[i]; var data = overlay.get('data'); if(data != undefined && data.label == name){ return overlay; } } return undefined; },
  "setEndToItemIndex": function(playList, fromIndex, toIndex){  var endFunction = function(){ if(playList.get('selectedIndex') == fromIndex) playList.set('selectedIndex', toIndex); }; this.executeFunctionWhenChange(playList, fromIndex, endFunction); },
  "pauseCurrentPlayers": function(onlyPauseCameraIfPanorama){  var players = this.getCurrentPlayers(); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('state') == 'playing') { if(onlyPauseCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.pauseCamera(); } else { player.pause(); } } else { players.splice(i, 1); } } return players; },
  "getCurrentPlayerWithMedia": function(media){  var playerClass = undefined; var mediaPropertyName = undefined; switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'panorama'; break; case 'Video360': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'video'; break; case 'PhotoAlbum': playerClass = 'PhotoAlbumPlayer'; mediaPropertyName = 'photoAlbum'; break; case 'Map': playerClass = 'MapPlayer'; mediaPropertyName = 'map'; break; case 'Video': playerClass = 'VideoPlayer'; mediaPropertyName = 'video'; break; }; if(playerClass != undefined) { var players = this.getByClassName(playerClass); for(var i = 0; i<players.length; ++i){ var player = players[i]; if(player.get(mediaPropertyName) == media) { return player; } } } else { return undefined; } },
  "showWindow": function(w, autoCloseMilliSeconds, containsAudio){  if(w.get('visible') == true){ return; } var closeFunction = function(){ clearAutoClose(); this.resumePlayers(playersPaused, !containsAudio); w.unbind('close', closeFunction, this); }; var clearAutoClose = function(){ w.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ w.hide(); }; w.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } var playersPaused = this.pauseCurrentPlayers(!containsAudio); w.bind('close', closeFunction, this); w.show(this, true); },
  "isCardboardViewMode": function(){  var players = this.getByClassName('PanoramaPlayer'); return players.length > 0 && players[0].get('viewMode') == 'cardboard'; },
  "getPixels": function(value){  var result = new RegExp('((\\+|\\-)?\\d+(\\.\\d*)?)(px|vw|vh|vmin|vmax)?', 'i').exec(value); if (result == undefined) { return 0; } var num = parseFloat(result[1]); var unit = result[4]; var vw = this.rootPlayer.get('actualWidth') / 100; var vh = this.rootPlayer.get('actualHeight') / 100; switch(unit) { case 'vw': return num * vw; case 'vh': return num * vh; case 'vmin': return num * Math.min(vw, vh); case 'vmax': return num * Math.max(vw, vh); default: return num; } },
  "shareWhatsapp": function(url){  window.open('https://api.whatsapp.com/send/?text=' + encodeURIComponent(url), '_blank'); },
  "setStartTimeVideo": function(video, time){  var items = this.getPlayListItems(video); var startTimeBackup = []; var restoreStartTimeFunc = function() { for(var i = 0; i<items.length; ++i){ var item = items[i]; item.set('startTime', startTimeBackup[i]); item.unbind('stop', restoreStartTimeFunc, this); } }; for(var i = 0; i<items.length; ++i) { var item = items[i]; var player = item.get('player'); if(player.get('video') == video && player.get('state') == 'playing') { player.seek(time); } else { startTimeBackup.push(item.get('startTime')); item.set('startTime', time); item.bind('stop', restoreStartTimeFunc, this); } } },
  "updateVideoCues": function(playList, index){  var playListItem = playList.get('items')[index]; var video = playListItem.get('media'); if(video.get('cues').length == 0) return; var player = playListItem.get('player'); var cues = []; var changeFunction = function(){ if(playList.get('selectedIndex') != index){ video.unbind('cueChange', cueChangeFunction, this); playList.unbind('change', changeFunction, this); } }; var cueChangeFunction = function(event){ var activeCues = event.data.activeCues; for(var i = 0, count = cues.length; i<count; ++i){ var cue = cues[i]; if(activeCues.indexOf(cue) == -1 && (cue.get('startTime') > player.get('currentTime') || cue.get('endTime') < player.get('currentTime')+0.5)){ cue.trigger('end'); } } cues = activeCues; }; video.bind('cueChange', cueChangeFunction, this); playList.bind('change', changeFunction, this); },
  "getComponentByName": function(name){  var list = this.getByClassName('UIComponent'); for(var i = 0, count = list.length; i<count; ++i){ var component = list[i]; var data = component.get('data'); if(data != undefined && data.name == name){ return component; } } return undefined; },
  "setCameraSameSpotAsMedia": function(camera, media){  var player = this.getCurrentPlayerWithMedia(media); if(player != undefined) { var position = camera.get('initialPosition'); position.set('yaw', player.get('yaw')); position.set('pitch', player.get('pitch')); position.set('hfov', player.get('hfov')); } },
  "registerKey": function(key, value){  window[key] = value; },
  "getPlayListItems": function(media, player){  var itemClass = (function() { switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': return 'PanoramaPlayListItem'; case 'Video360': return 'Video360PlayListItem'; case 'PhotoAlbum': return 'PhotoAlbumPlayListItem'; case 'Map': return 'MapPlayListItem'; case 'Video': return 'VideoPlayListItem'; } })(); if (itemClass != undefined) { var items = this.getByClassName(itemClass); for (var i = items.length-1; i>=0; --i) { var item = items[i]; if(item.get('media') != media || (player != undefined && item.get('player') != player)) { items.splice(i, 1); } } return items; } else { return []; } },
  "setPanoramaCameraWithCurrentSpot": function(playListItem){  var currentPlayer = this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer == undefined){ return; } var playerClass = currentPlayer.get('class'); if(playerClass != 'PanoramaPlayer' && playerClass != 'Video360Player'){ return; } var fromMedia = currentPlayer.get('panorama'); if(fromMedia == undefined) { fromMedia = currentPlayer.get('video'); } var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, fromMedia); this.startPanoramaWithCamera(panorama, newCamera); },
  "getCurrentPlayers": function(){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); return players; },
  "syncPlaylists": function(playLists){  var changeToMedia = function(media, playListDispatched){ for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(playList != playListDispatched){ var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ if(items[j].get('media') == media){ if(playList.get('selectedIndex') != j){ playList.set('selectedIndex', j); } break; } } } } }; var changeFunction = function(event){ var playListDispatched = event.source; var selectedIndex = playListDispatched.get('selectedIndex'); if(selectedIndex < 0) return; var media = playListDispatched.get('items')[selectedIndex].get('media'); changeToMedia(media, playListDispatched); }; var mapPlayerChangeFunction = function(event){ var panoramaMapLocation = event.source.get('panoramaMapLocation'); if(panoramaMapLocation){ var map = panoramaMapLocation.get('map'); changeToMedia(map); } }; for(var i = 0, count = playLists.length; i<count; ++i){ playLists[i].bind('change', changeFunction, this); } var mapPlayers = this.getByClassName('MapPlayer'); for(var i = 0, count = mapPlayers.length; i<count; ++i){ mapPlayers[i].bind('panoramaMapLocation_change', mapPlayerChangeFunction, this); } },
  "unregisterKey": function(key){  delete window[key]; },
  "loadFromCurrentMediaPlayList": function(playList, delta){  var currentIndex = playList.get('selectedIndex'); var totalItems = playList.get('items').length; var newIndex = (currentIndex + delta) % totalItems; while(newIndex < 0){ newIndex = totalItems + newIndex; }; if(currentIndex != newIndex){ playList.set('selectedIndex', newIndex); } },
  "existsKey": function(key){  return key in window; },
  "changeBackgroundWhilePlay": function(playList, index, color){  var stopFunction = function(event){ playListItem.unbind('stop', stopFunction, this); if((color == viewerArea.get('backgroundColor')) && (colorRatios == viewerArea.get('backgroundColorRatios'))){ viewerArea.set('backgroundColor', backgroundColorBackup); viewerArea.set('backgroundColorRatios', backgroundColorRatiosBackup); } }; var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var viewerArea = player.get('viewerArea'); var backgroundColorBackup = viewerArea.get('backgroundColor'); var backgroundColorRatiosBackup = viewerArea.get('backgroundColorRatios'); var colorRatios = [0]; if((color != backgroundColorBackup) || (colorRatios != backgroundColorRatiosBackup)){ viewerArea.set('backgroundColor', color); viewerArea.set('backgroundColorRatios', colorRatios); playListItem.bind('stop', stopFunction, this); } },
  "cloneCamera": function(camera){  var newCamera = this.rootPlayer.createInstance(camera.get('class')); newCamera.set('id', camera.get('id') + '_copy'); newCamera.set('idleSequence', camera.get('initialSequence')); return newCamera; },
  "loopAlbum": function(playList, index){  var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var loopFunction = function(){ player.play(); }; this.executeFunctionWhenChange(playList, index, loopFunction); },
  "executeFunctionWhenChange": function(playList, index, endFunction, changeFunction){  var endObject = undefined; var changePlayListFunction = function(event){ if(event.data.previousSelectedIndex == index){ if(changeFunction) changeFunction.call(this); if(endFunction && endObject) endObject.unbind('end', endFunction, this); playList.unbind('change', changePlayListFunction, this); } }; if(endFunction){ var playListItem = playList.get('items')[index]; if(playListItem.get('class') == 'PanoramaPlayListItem'){ var camera = playListItem.get('camera'); if(camera != undefined) endObject = camera.get('initialSequence'); if(endObject == undefined) endObject = camera.get('idleSequence'); } else{ endObject = playListItem.get('media'); } if(endObject){ endObject.bind('end', endFunction, this); } } playList.bind('change', changePlayListFunction, this); },
  "autotriggerAtStart": function(playList, callback, once){  var onChange = function(event){ callback(); if(once == true) playList.unbind('change', onChange, this); }; playList.bind('change', onChange, this); },
  "setStartTimeVideoSync": function(video, player){  this.setStartTimeVideo(video, player.get('currentTime')); },
  "getMediaWidth": function(media){  switch(media.get('class')){ case 'Video360': var res = media.get('video'); if(res instanceof Array){ var maxW=0; for(var i=0; i<res.length; i++){ var r = res[i]; if(r.get('width') > maxW) maxW = r.get('width'); } return maxW; }else{ return r.get('width') } default: return media.get('width'); } },
  "showComponentsWhileMouseOver": function(parentComponent, components, durationVisibleWhileOut){  var setVisibility = function(visible){ for(var i = 0, length = components.length; i<length; i++){ var component = components[i]; if(component.get('class') == 'HTMLText' && (component.get('html') == '' || component.get('html') == undefined)) { continue; } component.set('visible', visible); } }; if (this.rootPlayer.get('touchDevice') == true){ setVisibility(true); } else { var timeoutID = -1; var rollOverFunction = function(){ setVisibility(true); if(timeoutID >= 0) clearTimeout(timeoutID); parentComponent.unbind('rollOver', rollOverFunction, this); parentComponent.bind('rollOut', rollOutFunction, this); }; var rollOutFunction = function(){ var timeoutFunction = function(){ setVisibility(false); parentComponent.unbind('rollOver', rollOverFunction, this); }; parentComponent.unbind('rollOut', rollOutFunction, this); parentComponent.bind('rollOver', rollOverFunction, this); timeoutID = setTimeout(timeoutFunction, durationVisibleWhileOut); }; parentComponent.bind('rollOver', rollOverFunction, this); } },
  "shareFacebook": function(url){  window.open('https://www.facebook.com/sharer/sharer.php?u=' + url, '_blank'); },
  "initGA": function(){  var sendFunc = function(category, event, label) { ga('send', 'event', category, event, label); }; var media = this.getByClassName('Panorama'); media = media.concat(this.getByClassName('Video360')); media = media.concat(this.getByClassName('Map')); for(var i = 0, countI = media.length; i<countI; ++i){ var m = media[i]; var mediaLabel = m.get('label'); var overlays = this.getOverlays(m); for(var j = 0, countJ = overlays.length; j<countJ; ++j){ var overlay = overlays[j]; var overlayLabel = overlay.get('data') != undefined ? mediaLabel + ' - ' + overlay.get('data')['label'] : mediaLabel; switch(overlay.get('class')) { case 'HotspotPanoramaOverlay': case 'HotspotMapOverlay': var areas = overlay.get('areas'); for (var z = 0; z<areas.length; ++z) { areas[z].bind('click', sendFunc.bind(this, 'Hotspot', 'click', overlayLabel), this); } break; case 'CeilingCapPanoramaOverlay': case 'TripodCapPanoramaOverlay': overlay.bind('click', sendFunc.bind(this, 'Cap', 'click', overlayLabel), this); break; } } } var components = this.getByClassName('Button'); components = components.concat(this.getByClassName('IconButton')); for(var i = 0, countI = components.length; i<countI; ++i){ var c = components[i]; var componentLabel = c.get('data')['name']; c.bind('click', sendFunc.bind(this, 'Skin', 'click', componentLabel), this); } var items = this.getByClassName('PlayListItem'); var media2Item = {}; for(var i = 0, countI = items.length; i<countI; ++i) { var item = items[i]; var media = item.get('media'); if(!(media.get('id') in media2Item)) { item.bind('begin', sendFunc.bind(this, 'Media', 'play', media.get('label')), this); media2Item[media.get('id')] = item; } } },
  "pauseGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; } if(audio.get('state') == 'playing') audio.pause(); },
  "resumeGlobalAudios": function(caller){  if (window.pauseGlobalAudiosState == undefined || !(caller in window.pauseGlobalAudiosState)) return; var audiosPaused = window.pauseGlobalAudiosState[caller]; delete window.pauseGlobalAudiosState[caller]; var values = Object.values(window.pauseGlobalAudiosState); for (var i = 0, count = values.length; i<count; ++i) { var objAudios = values[i]; for (var j = audiosPaused.length-1; j>=0; --j) { var a = audiosPaused[j]; if(objAudios.indexOf(a) != -1) audiosPaused.splice(j, 1); } } for (var i = 0, count = audiosPaused.length; i<count; ++i) { var a = audiosPaused[i]; if (a.get('state') == 'paused') a.play(); } },
  "stopAndGoCamera": function(camera, ms){  var sequence = camera.get('initialSequence'); sequence.pause(); var timeoutFunction = function(){ sequence.play(); }; setTimeout(timeoutFunction, ms); },
  "pauseGlobalAudiosWhilePlayItem": function(playList, index, exclude){  var self = this; var item = playList.get('items')[index]; var media = item.get('media'); var player = item.get('player'); var caller = media.get('id'); var endFunc = function(){ if(playList.get('selectedIndex') != index) { if(hasState){ player.unbind('stateChange', stateChangeFunc, self); } self.resumeGlobalAudios(caller); } }; var stateChangeFunc = function(event){ var state = event.data.state; if(state == 'stopped'){ this.resumeGlobalAudios(caller); } else if(state == 'playing'){ this.pauseGlobalAudios(caller, exclude); } }; var mediaClass = media.get('class'); var hasState = mediaClass == 'Video360' || mediaClass == 'Video'; if(hasState){ player.bind('stateChange', stateChangeFunc, this); } this.pauseGlobalAudios(caller, exclude); this.executeFunctionWhenChange(playList, index, endFunc, endFunc); },
  "fixTogglePlayPauseButton": function(player){  var state = player.get('state'); var buttons = player.get('buttonPlayPause'); if(typeof buttons !== 'undefined' && player.get('state') == 'playing'){ if(!Array.isArray(buttons)) buttons = [buttons]; for(var i = 0; i<buttons.length; ++i) buttons[i].set('pressed', true); } },
  "setMainMediaByName": function(name){  var items = this.mainPlayList.get('items'); for(var i = 0; i<items.length; ++i){ var item = items[i]; if(item.get('media').get('label') == name) { this.mainPlayList.set('selectedIndex', i); return item; } } },
  "showPopupPanoramaVideoOverlay": function(popupPanoramaOverlay, closeButtonProperties, stopAudios){  var self = this; var showEndFunction = function() { popupPanoramaOverlay.unbind('showEnd', showEndFunction); closeButton.bind('click', hideFunction, this); setCloseButtonPosition(); closeButton.set('visible', true); }; var endFunction = function() { if(!popupPanoramaOverlay.get('loop')) hideFunction(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); popupPanoramaOverlay.set('visible', false); closeButton.set('visible', false); closeButton.unbind('click', hideFunction, self); popupPanoramaOverlay.unbind('end', endFunction, self); popupPanoramaOverlay.unbind('hideEnd', hideFunction, self, true); self.resumePlayers(playersPaused, true); if(stopAudios) { self.resumeGlobalAudios(); } }; var setCloseButtonPosition = function() { var right = 10; var top = 10; closeButton.set('right', right); closeButton.set('top', top); }; this.MainViewer.set('toolTipEnabled', false); var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(true); if(stopAudios) { this.pauseGlobalAudios(); } popupPanoramaOverlay.bind('end', endFunction, this, true); popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); popupPanoramaOverlay.bind('hideEnd', hideFunction, this, true); popupPanoramaOverlay.set('visible', true); },
  "showPopupImage": function(image, toggleImage, customWidth, customHeight, showEffect, hideEffect, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedCallback, hideCallback){  var self = this; var closed = false; var playerClickFunction = function() { zoomImage.unbind('loaded', loadedFunction, self); hideFunction(); }; var clearAutoClose = function(){ zoomImage.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var resizeFunction = function(){ setTimeout(setCloseButtonPosition, 0); }; var loadedFunction = function(){ self.unbind('click', playerClickFunction, self); veil.set('visible', true); setCloseButtonPosition(); closeButton.set('visible', true); zoomImage.unbind('loaded', loadedFunction, this); zoomImage.bind('userInteractionStart', userInteractionStartFunction, this); zoomImage.bind('userInteractionEnd', userInteractionEndFunction, this); zoomImage.bind('resize', resizeFunction, this); timeoutID = setTimeout(timeoutFunction, 200); }; var timeoutFunction = function(){ timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ hideFunction(); }; zoomImage.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } zoomImage.bind('backgroundClick', hideFunction, this); if(toggleImage) { zoomImage.bind('click', toggleFunction, this); zoomImage.set('imageCursor', 'hand'); } closeButton.bind('click', hideFunction, this); if(loadedCallback) loadedCallback(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); closed = true; if(timeoutID) clearTimeout(timeoutID); if (timeoutUserInteractionID) clearTimeout(timeoutUserInteractionID); if(autoCloseMilliSeconds) clearAutoClose(); if(hideCallback) hideCallback(); zoomImage.set('visible', false); if(hideEffect && hideEffect.get('duration') > 0){ hideEffect.bind('end', endEffectFunction, this); } else{ zoomImage.set('image', null); } closeButton.set('visible', false); veil.set('visible', false); self.unbind('click', playerClickFunction, self); zoomImage.unbind('backgroundClick', hideFunction, this); zoomImage.unbind('userInteractionStart', userInteractionStartFunction, this); zoomImage.unbind('userInteractionEnd', userInteractionEndFunction, this, true); zoomImage.unbind('resize', resizeFunction, this); if(toggleImage) { zoomImage.unbind('click', toggleFunction, this); zoomImage.set('cursor', 'default'); } closeButton.unbind('click', hideFunction, this); self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } }; var endEffectFunction = function() { zoomImage.set('image', null); hideEffect.unbind('end', endEffectFunction, this); }; var toggleFunction = function() { zoomImage.set('image', isToggleVisible() ? image : toggleImage); }; var isToggleVisible = function() { return zoomImage.get('image') == toggleImage; }; var setCloseButtonPosition = function() { var right = zoomImage.get('actualWidth') - zoomImage.get('imageLeft') - zoomImage.get('imageWidth') + 10; var top = zoomImage.get('imageTop') + 10; if(right < 10) right = 10; if(top < 10) top = 10; closeButton.set('right', right); closeButton.set('top', top); }; var userInteractionStartFunction = function() { if(timeoutUserInteractionID){ clearTimeout(timeoutUserInteractionID); timeoutUserInteractionID = undefined; } else{ closeButton.set('visible', false); } }; var userInteractionEndFunction = function() { if(!closed){ timeoutUserInteractionID = setTimeout(userInteractionTimeoutFunction, 300); } }; var userInteractionTimeoutFunction = function() { timeoutUserInteractionID = undefined; closeButton.set('visible', true); setCloseButtonPosition(); }; this.MainViewer.set('toolTipEnabled', false); var veil = this.veilPopupPanorama; var zoomImage = this.zoomImagePopupPanorama; var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } var timeoutID = undefined; var timeoutUserInteractionID = undefined; zoomImage.bind('loaded', loadedFunction, this); setTimeout(function(){ self.bind('click', playerClickFunction, self, false); }, 0); zoomImage.set('image', image); zoomImage.set('customWidth', customWidth); zoomImage.set('customHeight', customHeight); zoomImage.set('showEffect', showEffect); zoomImage.set('hideEffect', hideEffect); zoomImage.set('visible', true); return zoomImage; },
  "getMediaFromPlayer": function(player){  switch(player.get('class')){ case 'PanoramaPlayer': return player.get('panorama') || player.get('video'); case 'VideoPlayer': case 'Video360Player': return player.get('video'); case 'PhotoAlbumPlayer': return player.get('photoAlbum'); case 'MapPlayer': return player.get('map'); } },
  "openLink": function(url, name){  if(url == location.href) { return; } var isElectron = (window && window.process && window.process.versions && window.process.versions['electron']) || (navigator && navigator.userAgent && navigator.userAgent.indexOf('Electron') >= 0); if (name == '_blank' && isElectron) { if (url.startsWith('/')) { var r = window.location.href.split('/'); r.pop(); url = r.join('/') + url; } var extension = url.split('.').pop().toLowerCase(); if(extension != 'pdf' || url.startsWith('file://')) { var shell = window.require('electron').shell; shell.openExternal(url); } else { window.open(url, name); } } else if(isElectron && (name == '_top' || name == '_self')) { window.location = url; } else { var newWindow = window.open(url, name); newWindow.focus(); } },
  "resumePlayers": function(players, onlyResumeCameraIfPanorama){  for(var i = 0; i<players.length; ++i){ var player = players[i]; if(onlyResumeCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.resumeCamera(); } else{ player.play(); } } }
 },
 "contentOpaque": false,
 "defaultVRPointer": "laser",
 "paddingTop": 0,
 "class": "Player",
 "shadow": false,
 "height": "100%",
 "downloadEnabled": false
};

    
    function HistoryData(playList) {
        this.playList = playList;
        this.list = [];
        this.pointer = -1;
    }

    HistoryData.prototype.add = function(index){
        if(this.pointer < this.list.length && this.list[this.pointer] == index) {
            return;
        }
        ++this.pointer;
        this.list.splice(this.pointer, this.list.length - this.pointer, index);
    };

    HistoryData.prototype.back = function(){
        if(!this.canBack()) return;
        this.playList.set('selectedIndex', this.list[--this.pointer]);
    };

    HistoryData.prototype.forward = function(){
        if(!this.canForward()) return;
        this.playList.set('selectedIndex', this.list[++this.pointer]);
    };

    HistoryData.prototype.canBack = function(){
        return this.pointer > 0;
    };

    HistoryData.prototype.canForward = function(){
        return this.pointer >= 0 && this.pointer < this.list.length-1;
    };
    //

    if(script.data == undefined)
        script.data = {};
    script.data["history"] = {};    //playListID -> HistoryData

    TDV.PlayerAPI.defineScript(script);
})();
