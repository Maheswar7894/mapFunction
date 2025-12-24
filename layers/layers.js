var wms_layers = [];

var format_IndiaSeismicZone_0 = new ol.format.GeoJSON();
var features_IndiaSeismicZone_0 = format_IndiaSeismicZone_0.readFeatures(json_IndiaSeismicZone_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IndiaSeismicZone_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IndiaSeismicZone_0.addFeatures(features_IndiaSeismicZone_0);
var lyr_IndiaSeismicZone_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IndiaSeismicZone_0, 
                style: style_IndiaSeismicZone_0,
                popuplayertitle: 'India Seismic Zone',
                interactive: true,
    title: 'India Seismic Zone<br />\
    <img src="styles/legend/IndiaSeismicZone_0_0.png" /> Zone II<br />\
    <img src="styles/legend/IndiaSeismicZone_0_1.png" /> Zone III<br />\
    <img src="styles/legend/IndiaSeismicZone_0_2.png" /> Zone IV<br />\
    <img src="styles/legend/IndiaSeismicZone_0_3.png" /> Zone V<br />\
    <img src="styles/legend/IndiaSeismicZone_0_4.png" /> Zone VI<br />\
    <img src="styles/legend/IndiaSeismicZone_0_5.png" /> <br />' });
var format_District_1 = new ol.format.GeoJSON();
var features_District_1 = format_District_1.readFeatures(json_District_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_District_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_District_1.addFeatures(features_District_1);
var lyr_District_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_District_1, 
                style: style_District_1,
                popuplayertitle: 'District ',
                interactive: true,
                title: '<img src="styles/legend/District_1.png" /> District '
            });
var format_State_2 = new ol.format.GeoJSON();
var features_State_2 = format_State_2.readFeatures(json_State_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_State_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_State_2.addFeatures(features_State_2);
var lyr_State_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_State_2, 
                style: style_State_2,
                popuplayertitle: 'State ',
                interactive: true,
                title: '<img src="styles/legend/State_2.png" /> State '
            });

lyr_IndiaSeismicZone_0.setVisible(true);lyr_District_1.setVisible(true);lyr_State_2.setVisible(true);
var layersList = [lyr_IndiaSeismicZone_0,lyr_District_1,lyr_State_2];
lyr_IndiaSeismicZone_0.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'Zone': 'Zone', });
lyr_District_1.set('fieldAliases', {'dist_lgd': 'dist_lgd', 'state_lgd': 'state_lgd', 'District': 'District', 'State': 'State', 'Area': 'Area', 'Density': 'Density', });
lyr_State_2.set('fieldAliases', {'stname': 'stname', 'first_stat': 'first_stat', 'shape_leng': 'shape_leng', 'shape_area': 'shape_area', 'st_area_sh': 'st_area_sh', 'st_length_': 'st_length_', 'AREA': 'AREA', });
lyr_IndiaSeismicZone_0.set('fieldImages', {'OBJECTID': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'Zone': 'TextEdit', });
lyr_District_1.set('fieldImages', {'dist_lgd': 'TextEdit', 'state_lgd': 'TextEdit', 'District': 'TextEdit', 'State': 'TextEdit', 'Area': 'TextEdit', 'Density': 'TextEdit', });
lyr_State_2.set('fieldImages', {'stname': 'TextEdit', 'first_stat': 'TextEdit', 'shape_leng': 'TextEdit', 'shape_area': 'TextEdit', 'st_area_sh': 'TextEdit', 'st_length_': 'TextEdit', 'AREA': 'TextEdit', });
lyr_IndiaSeismicZone_0.set('fieldLabels', {'OBJECTID': 'hidden field', 'Shape_Leng': 'hidden field', 'Shape_Area': 'hidden field', 'Zone': 'no label', });
lyr_District_1.set('fieldLabels', {'dist_lgd': 'hidden field', 'state_lgd': 'hidden field', 'District': 'no label', 'State': 'hidden field', 'Area': 'hidden field', 'Density': 'hidden field', });
lyr_State_2.set('fieldLabels', {'stname': 'no label', 'first_stat': 'hidden field', 'shape_leng': 'hidden field', 'shape_area': 'hidden field', 'st_area_sh': 'hidden field', 'st_length_': 'hidden field', 'AREA': 'hidden field', });
lyr_State_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});