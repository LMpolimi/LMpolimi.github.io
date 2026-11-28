var wms_layers = [];

var lyr_drainage_direction_0 = new ol.layer.Image({
        opacity: 1,
        
    title: 'drainage_direction<br />\
    <img src="styles/legend/drainage_direction_0_0.png" /> -8 - 0<br />\
    <img src="styles/legend/drainage_direction_0_1.png" /> 0 - 8<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/drainage_direction_0.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [1081084.997675, 5805530.311076, 1113468.091765, 5841816.240693]
        })
    });

        var lyr_OpenStreetMap_1 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var lyr_FIlled_DEM_clippatoEZ_2 = new ol.layer.Image({
        opacity: 1,
        
    title: 'FIlled_DEM_clippatoEZ<br />\
    <img src="styles/legend/FIlled_DEM_clippatoEZ_2_0.png" /> 324.244<br />\
    <img src="styles/legend/FIlled_DEM_clippatoEZ_2_1.png" /> 3986.08<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/FIlled_DEM_clippatoEZ_2.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [1081176.476488, 5807699.813174, 1113468.091765, 5841815.584900]
        })
    });
var format_Channels_3 = new ol.format.GeoJSON();
var features_Channels_3 = format_Channels_3.readFeatures(json_Channels_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Channels_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Channels_3.addFeatures(features_Channels_3);
var lyr_Channels_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Channels_3, 
                style: style_Channels_3,
                popuplayertitle: 'Channels',
                interactive: true,
                title: '<img src="styles/legend/Channels_3.png" /> Channels'
            });

lyr_drainage_direction_0.setVisible(true);lyr_OpenStreetMap_1.setVisible(true);lyr_FIlled_DEM_clippatoEZ_2.setVisible(true);lyr_Channels_3.setVisible(true);
var layersList = [lyr_drainage_direction_0,lyr_OpenStreetMap_1,lyr_FIlled_DEM_clippatoEZ_2,lyr_Channels_3];
lyr_Channels_3.set('fieldAliases', {'fid': 'fid', 'SEGMENT_ID': 'SEGMENT_ID', 'NODE_A': 'NODE_A', 'NODE_B': 'NODE_B', 'BASIN': 'BASIN', 'ORDER': 'ORDER', 'ORDER_CELL': 'ORDER_CELL', 'LENGTH': 'LENGTH', });
lyr_Channels_3.set('fieldImages', {'fid': 'TextEdit', 'SEGMENT_ID': 'TextEdit', 'NODE_A': 'TextEdit', 'NODE_B': 'TextEdit', 'BASIN': 'TextEdit', 'ORDER': 'TextEdit', 'ORDER_CELL': 'TextEdit', 'LENGTH': 'TextEdit', });
lyr_Channels_3.set('fieldLabels', {'fid': 'no label', 'SEGMENT_ID': 'no label', 'NODE_A': 'no label', 'NODE_B': 'no label', 'BASIN': 'no label', 'ORDER': 'no label', 'ORDER_CELL': 'no label', 'LENGTH': 'no label', });
lyr_Channels_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});