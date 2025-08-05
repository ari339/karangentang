var wms_layers = [];


        var lyr_SatelitegoogleMap_0 = new ol.layer.Tile({
            'title': 'Satelite googleMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://www.google.com/maps/vt?lyrs=s@180&gl=cn&x={x}&y={y}&z={z}'
            })
        });
var format_PetakSawahDISbrKarangEntang_1 = new ol.format.GeoJSON();
var features_PetakSawahDISbrKarangEntang_1 = format_PetakSawahDISbrKarangEntang_1.readFeatures(json_PetakSawahDISbrKarangEntang_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PetakSawahDISbrKarangEntang_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PetakSawahDISbrKarangEntang_1.addFeatures(features_PetakSawahDISbrKarangEntang_1);
var lyr_PetakSawahDISbrKarangEntang_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PetakSawahDISbrKarangEntang_1, 
                style: style_PetakSawahDISbrKarangEntang_1,
                popuplayertitle: 'Petak Sawah D.I Sbr Karang Entang',
                interactive: true,
                title: '<img src="styles/legend/PetakSawahDISbrKarangEntang_1.png" /> Petak Sawah D.I Sbr Karang Entang'
            });
var format_SaluranDISbrKarangEntang_2 = new ol.format.GeoJSON();
var features_SaluranDISbrKarangEntang_2 = format_SaluranDISbrKarangEntang_2.readFeatures(json_SaluranDISbrKarangEntang_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SaluranDISbrKarangEntang_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SaluranDISbrKarangEntang_2.addFeatures(features_SaluranDISbrKarangEntang_2);
var lyr_SaluranDISbrKarangEntang_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SaluranDISbrKarangEntang_2, 
                style: style_SaluranDISbrKarangEntang_2,
                popuplayertitle: 'Saluran D.I Sbr Karang Entang',
                interactive: true,
                title: '<img src="styles/legend/SaluranDISbrKarangEntang_2.png" /> Saluran D.I Sbr Karang Entang'
            });

lyr_SatelitegoogleMap_0.setVisible(true);lyr_PetakSawahDISbrKarangEntang_1.setVisible(true);lyr_SaluranDISbrKarangEntang_2.setVisible(true);
var layersList = [lyr_SatelitegoogleMap_0,lyr_PetakSawahDISbrKarangEntang_1,lyr_SaluranDISbrKarangEntang_2];
lyr_PetakSawahDISbrKarangEntang_1.set('fieldAliases', {'Nm_Inf': 'Nm_Inf', 'Status': 'Status', 'Thn_Dat': 'Thn_Dat', 'Jenis_DI': 'Jenis_DI', 'Kewenangan': 'Kewenangan', 'Koord_X': 'Koord_X', 'Koord_Y': 'Koord_Y', 'LUAS': 'LUAS', });
lyr_SaluranDISbrKarangEntang_2.set('fieldAliases', {'nama': 'nama', 'Panjang': 'Panjang', });
lyr_PetakSawahDISbrKarangEntang_1.set('fieldImages', {'Nm_Inf': '', 'Status': '', 'Thn_Dat': '', 'Jenis_DI': '', 'Kewenangan': '', 'Koord_X': '', 'Koord_Y': '', 'LUAS': '', });
lyr_SaluranDISbrKarangEntang_2.set('fieldImages', {'nama': 'TextEdit', 'Panjang': '', });
lyr_PetakSawahDISbrKarangEntang_1.set('fieldLabels', {'Nm_Inf': 'inline label - always visible', 'Status': 'inline label - always visible', 'Thn_Dat': 'inline label - always visible', 'Jenis_DI': 'inline label - always visible', 'Kewenangan': 'inline label - always visible', 'Koord_X': 'inline label - always visible', 'Koord_Y': 'inline label - always visible', 'LUAS': 'inline label - always visible', });
lyr_SaluranDISbrKarangEntang_2.set('fieldLabels', {'nama': 'inline label - always visible', 'Panjang': 'inline label - always visible', });
lyr_SaluranDISbrKarangEntang_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});