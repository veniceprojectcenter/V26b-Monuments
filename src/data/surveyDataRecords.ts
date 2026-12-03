// Generated Survey123 Venice Multi-Region Dataset
// Source files:
// - artworks_4421841a.json (790 records)
// - image_manifest_b2d0193c.json (908 attachment entries)

export interface RawSurveyArtwork {
  arcgisGlobalId: string;
  arcgisObjectId: number | null;
  category: string;
  latitude: number;
  longitude: number;
  properties: {
    globalid: string;
    what_type_of_artwork_are_you_lo: "Statues" | "Reliefs" | "Monuments";
    artist: string | null;
    artworks_date: string | null;
    general_notes: string | null;
    _3d_model_captured: string | null;
    CreationDate: string;
    Creator: string;
    EditDate: string;
    Editor: string;
    region: string | null;
    monument_code?: string | null;
  };
  id: string;
  images: string[];
  primaryImage: string;
}

export interface RawImageManifestEntry {
  arcgisGlobalId: string;
  attachmentId: number | null;
  originalFilename: string;
  imagePath: string;
}

export interface RawLensTestCase {
  testImage: string;
  expectedArtworkId: string;
  category: string;
  region: string;
  latitude: number;
  longitude: number;
  generalNotes: string | null;
}

export const EXISTING_ARCHIVE_IMAGE_URL_MAP: Record<string, string> = {
  "images/artwork_001_01.jpg": "/assets/aistudio/artwork_001_01_f1895906.jpg",
  "images/artwork_002_01.jpg": "/assets/aistudio/artwork_002_01_0624462c.jpg",
  "images/artwork_003_01.jpg": "/assets/aistudio/artwork_003_01_dc42561b.jpg",
  "images/artwork_004_01.jpg": "/assets/aistudio/artwork_004_01_36d89b8f.jpg",
  "images/artwork_004_02.jpg": "/assets/aistudio/artwork_004_02_d070f2dc.jpg",
  "images/artwork_005_01.jpg": "/assets/aistudio/artwork_005_01_2c229bc2.jpg",
  "images/artwork_006_01.jpg": "/assets/aistudio/artwork_006_01_78214ceb.jpg",
  "images/artwork_007_01.jpg": "/assets/aistudio/artwork_007_01_2159ba6f.jpg",
  "images/artwork_008_01.jpg": "/assets/aistudio/artwork_008_01_ab653eb2.jpg",
  "images/artwork_008_02.jpg": "/assets/aistudio/artwork_008_02_a01195e9.jpg",
  "images/artwork_008_03.jpg": "/assets/aistudio/artwork_008_03_7529aa01.jpg",
  "images/artwork_008_04.jpg": "/assets/aistudio/artwork_008_04_4a02e4e6.jpg",
  "images/artwork_009_01.jpg": "/assets/aistudio/artwork_009_01_99637032.jpg",
  "images/artwork_010_01.jpg": "/assets/aistudio/artwork_010_01_466b41e0.jpg",
  "images/artwork_011_01.jpg": "/assets/aistudio/artwork_011_01_e19fb20d.jpg",
  "images/artwork_012_01.jpg": "/assets/aistudio/artwork_012_01_940091bc.jpg",
  "images/artwork_013_01.jpg": "/assets/aistudio/artwork_013_01_5d0271f4.jpg",
  "images/artwork_014_01.jpg": "/assets/aistudio/artwork_014_01_984da1cc.jpg",
  "images/artwork_015_01.jpg": "/assets/aistudio/artwork_015_01_f6b4919d.jpg",
  "images/artwork_016_01.jpg": "/assets/aistudio/artwork_016_01_711625ee.jpg",
  "images/artwork_017_01.jpg": "/assets/aistudio/artwork_017_01_35a07a14.jpg",
  "images/artwork_018_01.jpg": "/assets/aistudio/artwork_018_01_d405908a.jpg",
  "images/artwork_019_01.jpg": "/assets/aistudio/artwork_019_01_bf24f56d.jpg",
  "images/artwork_020_01.jpg": "/assets/aistudio/artwork_020_01_45199cf1.jpg",
  "images/artwork_021_01.jpg": "/assets/aistudio/artwork_021_01_98904556.jpg",
  "images/artwork_022_01.jpg": "/assets/aistudio/artwork_022_01_87468ce6.jpg",
  "images/artwork_023_01.jpg": "/assets/aistudio/artwork_023_01_dc5b7b35.jpg",
  "images/artwork_024_01.jpg": "/assets/aistudio/artwork_024_01_520e5fa3.jpg",
  "images/artwork_025_01.jpg": "/assets/aistudio/artwork_025_01_34d2175b.jpg",
  "images/artwork_026_01.jpg": "/assets/aistudio/artwork_026_01_f1887899.jpg",
  "images/artwork_027_01.jpg": "/assets/aistudio/artwork_027_01_6d552fc7.jpg",
  "images/artwork_028_01.jpg": "/assets/aistudio/artwork_028_01_b7b48584.jpg",
  "images/artwork_028_02.jpg": "/assets/aistudio/artwork_028_02_403968cc.jpg",
  "images/artwork_028_03.jpg": "/assets/aistudio/artwork_028_03_b35b6f93.jpg",
  "images/artwork_029_01.jpg": "/assets/aistudio/artwork_029_01_2b988106.jpg",
  "images/artwork_030_01.jpg": "/assets/aistudio/artwork_030_01_7a86e80a.jpg",
  "images/artwork_031_01.jpg": "/assets/aistudio/artwork_031_01_5483c852.jpg",
  "images/artwork_031_02.jpg": "/assets/aistudio/artwork_031_02_f7b0a0d8.jpg",
  "images/artwork_031_03.jpg": "/assets/aistudio/artwork_031_03_a674bb98.jpg",
  "images/artwork_031_04.jpg": "/assets/aistudio/artwork_031_04_e436c95f.jpg",
  "images/artwork_032_01.jpg": "/assets/aistudio/artwork_032_01_99a12369.jpg",
  "images/artwork_032_02.jpg": "/assets/aistudio/artwork_032_02_d5179125.jpg",
  "images/artwork_033_01.jpg": "/assets/aistudio/artwork_033_01_a5ae23a7.jpg",
  "images/artwork_034_01.jpg": "/assets/aistudio/artwork_034_01_7fbf0c3a.jpg",
  "images/artwork_034_02.jpg": "/assets/aistudio/artwork_034_02_76512e64.jpg",
  "images/artwork_034_03.jpg": "/assets/aistudio/artwork_034_03_25d62192.jpg",
  "images/artwork_034_04.jpg": "/assets/aistudio/artwork_034_04_6b324fde.jpg",
  "images/artwork_034_05.jpg": "/assets/aistudio/artwork_034_05_80e0879d.jpg",
  "images/artwork_034_06.jpg": "/assets/aistudio/artwork_034_06_f5707d85.jpg",
  "images/artwork_034_07.jpg": "/assets/aistudio/artwork_034_07_aa5e55f6.jpg",
  "images/artwork_034_08.jpg": "/assets/aistudio/artwork_034_08_701c3165.jpg",
  "images/artwork_034_09.jpg": "/assets/aistudio/artwork_034_09_e8ba0d7e.jpg",
  "images/artwork_035_01.jpg": "/assets/aistudio/artwork_035_01_f7d33785.jpg",
  "images/artwork_036_01.jpg": "/assets/aistudio/artwork_036_01_1841145c.jpg",
  "images/artwork_037_01.jpg": "/assets/aistudio/artwork_037_01_22be0f5d.jpg",
  "images/artwork_038_01.jpg": "/assets/aistudio/artwork_038_01_fb1b0573.jpg",
  "images/artwork_039_01.jpg": "/assets/aistudio/artwork_039_01_a6d8e719.jpg",
  "images/artwork_040_01.jpg": "/assets/aistudio/artwork_040_01_19a3452c.jpg",
  "images/artwork_041_01.jpg": "/assets/aistudio/artwork_041_01_abe3320c.jpg",
  "images/artwork_042_01.jpg": "/assets/aistudio/artwork_042_01_d89a374f.jpg",
  "images/artwork_043_01.jpg": "/assets/aistudio/artwork_043_01_a2779ab0.jpg",
  "images/artwork_044_01.jpg": "/assets/aistudio/artwork_044_01_eb579874.jpg",
  "images/artwork_045_01.jpg": "/assets/aistudio/artwork_045_01_5c9e8a71.jpg",
  "images/artwork_046_01.jpg": "/assets/aistudio/artwork_046_01_4ee67844.jpg",
  "images/artwork_047_01.jpg": "/assets/aistudio/artwork_047_01_22e62021.jpg",
  "images/artwork_048_01.jpg": "/assets/aistudio/artwork_048_01_dfcb303b.jpg",
  "images/artwork_049_01.jpg": "/assets/aistudio/artwork_049_01_9899ee24.jpg",
  "images/artwork_050_01.jpg": "/assets/aistudio/artwork_050_01_07159b54.jpg",
  "images/artwork_051_01.jpg": "/assets/aistudio/artwork_051_01_eac39aad.jpg",
  "images/artwork_052_01.jpg": "/assets/aistudio/artwork_052_01_8662a560.jpg",
  "images/artwork_053_01.jpg": "/assets/aistudio/artwork_053_01_38b38689.jpg",
  "images/artwork_054_01.jpg": "/assets/aistudio/artwork_054_01_7c6655fa.jpg",
  "images/artwork_055_01.jpg": "/assets/aistudio/artwork_055_01_289863cb.jpg",
  "images/artwork_056_01.jpg": "/assets/aistudio/artwork_056_01_882fc42b.jpg",
  "images/artwork_057_01.jpg": "/assets/aistudio/artwork_057_01_6a91b0fd.jpg",
  "images/artwork_058_01.jpg": "/assets/aistudio/artwork_058_01_6e5bcf08.jpg",
  "images/artwork_059_01.jpg": "/assets/aistudio/artwork_059_01_1c1688a8.jpg",
  "images/artwork_060_01.jpg": "/assets/aistudio/artwork_060_01_94cb27c4.jpg",
  "images/artwork_061_01.jpg": "/assets/aistudio/artwork_061_01_ea1f9559.jpg",
  "images/artwork_062_01.jpg": "/assets/aistudio/artwork_062_01_8dc121d1.jpg",
  "images/artwork_063_01.jpg": "/assets/aistudio/artwork_063_01_1b24daa4.jpg",
  "images/artwork_064_01.jpg": "/assets/aistudio/artwork_064_01_50ea0cc9.jpg",
  "images/artwork_065_01.jpg": "/assets/aistudio/artwork_065_01_d9dc2c5e.jpg",
  "images/artwork_066_01.jpg": "/assets/aistudio/artwork_066_01_5dd8c11a.jpg",
  "images/artwork_067_01.jpg": "/assets/aistudio/artwork_067_01_6f8e1cd1.jpg",
  "images/artwork_068_01.jpg": "/assets/aistudio/artwork_068_01_5a3a21fa.jpg",
  "images/artwork_069_01.jpg": "/assets/aistudio/artwork_069_01_1489862e.jpg",
  "images/artwork_070_01.jpg": "/assets/aistudio/artwork_070_01_8ab7c488.jpg",
  "images/artwork_071_01.jpg": "/assets/aistudio/artwork_071_01_13a9a1ca.jpg",
  "images/artwork_072_01.jpg": "/assets/aistudio/artwork_072_01_08c2533d.jpg",
  "images/artwork_072_02.jpg": "/assets/aistudio/artwork_072_02_23d3bea9.jpg",
  "images/artwork_072_03.jpg": "/assets/aistudio/artwork_072_03_8c58c235.jpg",
  "images/artwork_072_04.jpg": "/assets/aistudio/artwork_072_04_d560f31a.jpg",
  "images/artwork_073_01.jpg": "/assets/aistudio/artwork_073_01_8883b228.jpg",
  "images/artwork_074_01.jpg": "/assets/aistudio/artwork_074_01_ae35e7b9.jpg",
  "images/artwork_075_01.jpg": "/assets/aistudio/artwork_075_01_e02f4f1c.jpg",
  "images/artwork_076_01.jpg": "/assets/aistudio/artwork_076_01_aa4c7285.jpg",
  "images/artwork_077_01.jpg": "/assets/aistudio/artwork_077_01_c50f5586.jpg",
  "images/artwork_078_01.jpg": "/assets/aistudio/artwork_078_01_40c9d604.jpg",
  "images/artwork_079_01.jpg": "/assets/aistudio/artwork_079_01_1a6eb269.jpg",
  "images/artwork_080_01.jpg": "/assets/aistudio/artwork_080_01_119d601c.jpg",
  "images/artwork_081_01.jpg": "/assets/aistudio/artwork_081_01_f15a0802.jpg",
  "images/artwork_081_02.jpg": "/assets/aistudio/artwork_081_02_0c1ea9bf.jpg",
  "images/artwork_081_03.jpg": "/assets/aistudio/artwork_081_03_98d90348.jpg",
  "images/artwork_081_04.jpg": "/assets/aistudio/artwork_081_04_8d23b61d.jpg",
  "images/artwork_082_01.jpg": "/assets/aistudio/artwork_082_01_8d1440b4.jpg",
  "images/artwork_083_01.jpg": "/assets/aistudio/artwork_083_01_1c9eb8ab.jpg",
  "images/artwork_084_01.jpg": "/assets/aistudio/artwork_084_01_0ba81c3d.jpg",
  "images/artwork_085_01.jpg": "/assets/aistudio/artwork_085_01_3d7928c9.jpg",
  "images/artwork_086_01.jpg": "/assets/aistudio/artwork_086_01_d57a9ea1.jpg",
  "images/artwork_087_01.jpg": "/assets/aistudio/artwork_087_01_58245da9.jpg",
  "images/artwork_088_01.jpg": "/assets/aistudio/artwork_088_01_91df571a.jpg",
  "images/artwork_089_01.jpg": "/assets/aistudio/artwork_089_01_b6565d65.jpg",
  "images/artwork_090_01.jpg": "/assets/aistudio/artwork_090_01_df713643.jpg",
  "images/artwork_091_01.jpg": "/assets/aistudio/artwork_091_01_5c6da95c.jpg",
  "images/artwork_092_01.jpg": "/assets/aistudio/artwork_092_01_61d2c672.jpg",
  "images/artwork_093_01.jpg": "/assets/aistudio/artwork_093_01_a0334651.jpg",
  "images/artwork_094_01.jpg": "/assets/aistudio/artwork_094_01_86cfa320.jpg",
  "images/artwork_095_01.jpg": "/assets/aistudio/artwork_095_01_ee96c04c.jpg",
  "images/artwork_096_01.jpg": "/assets/aistudio/artwork_096_01_c8641428.jpg",
  "images/artwork_097_01.jpg": "/assets/aistudio/artwork_097_01_464d1296.jpg",
  "images/artwork_098_01.jpg": "/assets/aistudio/artwork_098_01_7d8b91cc.jpg",
  "images/artwork_099_01.jpg": "/assets/aistudio/artwork_099_01_07f7adb1.jpg",
  "images/artwork_100_01.jpg": "/assets/aistudio/artwork_100_01_68d307c0.jpg",
  "images/artwork_101_01.jpg": "/assets/aistudio/artwork_101_01_a2483898.jpg",
  "images/artwork_102_01.jpg": "/assets/aistudio/artwork_102_01_84679bbc.jpg",
  "images/artwork_103_01.jpg": "/assets/aistudio/artwork_103_01_1c9e6f0c.jpg",
  "images/artwork_104_01.jpg": "/assets/aistudio/artwork_104_01_aa3bdb59.jpg",
  "images/artwork_105_01.jpg": "/assets/aistudio/artwork_105_01_17b660bc.jpg",
  "images/artwork_106_01.jpg": "/assets/aistudio/artwork_106_01_901b210f.jpg",
  "images/artwork_107_01.jpg": "/assets/aistudio/artwork_107_01_e2041c8e.jpg",
  "images/artwork_108_01.jpg": "/assets/aistudio/artwork_108_01_a0a82215.jpg",
  "images/artwork_108_02.jpg": "/assets/aistudio/artwork_108_02_c249cca2.jpg",
  "images/artwork_109_01.jpg": "/assets/aistudio/artwork_109_01_c7a35b86.jpg",
  "images/artwork_110_01.jpg": "/assets/aistudio/artwork_110_01_18f28360.jpg",
  "images/artwork_110_02.jpg": "/assets/aistudio/artwork_110_02_4ed2d37a.jpg",
  "images/artwork_110_03.jpg": "/assets/aistudio/artwork_110_03_c375bc96.jpg",
  "images/artwork_110_04.jpg": "/assets/aistudio/artwork_110_04_cd6bf836.jpg",
  "images/artwork_110_05.jpg": "/assets/aistudio/artwork_110_05_13955ade.jpg",
  "images/artwork_111_01.jpg": "/assets/aistudio/artwork_111_01_41c27928.jpg",
  "images/artwork_112_01.jpg": "/assets/aistudio/artwork_112_01_cdfc870b.jpg",
  "images/artwork_113_01.jpg": "/assets/aistudio/artwork_113_01_1070f84e.jpg",
  "images/artwork_114_01.jpg": "/assets/aistudio/artwork_114_01_05da2c13.jpg",
  "images/artwork_115_01.jpg": "/assets/aistudio/artwork_115_01_98a0c1d1.jpg",
  "images/artwork_116_01.jpg": "/assets/aistudio/artwork_116_01_f0b85d61.jpg",
  "images/artwork_117_01.jpg": "/assets/aistudio/artwork_117_01_6c31cefb.jpg",
  "images/artwork_118_01.jpg": "/assets/aistudio/artwork_118_01_46e0f9d9.jpg",
  "images/artwork_119_01.jpg": "/assets/aistudio/artwork_119_01_e91b1dd0.jpg",
  "images/artwork_120_01.jpg": "/assets/aistudio/artwork_120_01_7fd509d8.jpg",
  "images/artwork_121_01.jpg": "/assets/aistudio/artwork_121_01_1bc63d91.jpg",
  "images/artwork_122_01.jpg": "/assets/aistudio/artwork_122_01_66e427ce.jpg",
  "images/artwork_123_01.jpg": "/assets/aistudio/artwork_123_01_d63ef4cc.jpg",
  "images/artwork_124_01.jpg": "/assets/aistudio/artwork_124_01_29b17fab.jpg",
  "images/artwork_125_01.jpg": "/assets/aistudio/artwork_125_01_6265aa18.jpg",
  "images/artwork_126_01.jpg": "/assets/aistudio/artwork_126_01_84db0bc4.jpg",
  "images/artwork_127_01.jpg": "/assets/aistudio/artwork_127_01_c0530e6e.jpg",
  "images/artwork_128_01.jpg": "/assets/aistudio/artwork_128_01_3ab1e9a7.jpg",
  "images/artwork_129_01.jpg": "/assets/aistudio/artwork_129_01_bc73a728.jpg",
  "images/artwork_129_02.jpg": "/assets/aistudio/artwork_129_02_bed3401c.jpg",
  "images/artwork_129_03.jpg": "/assets/aistudio/artwork_129_03_c7a98ac2.jpg",
  "images/artwork_129_04.jpg": "/assets/aistudio/artwork_129_04_73276a73.jpg",
  "images/artwork_130_01.jpg": "/assets/aistudio/artwork_130_01_97c65728.jpg",
  "images/artwork_131_01.jpg": "/assets/aistudio/artwork_131_01_e5b8cf1d.jpg",
  "images/artwork_132_01.jpg": "/assets/aistudio/artwork_132_01_0a6e22bb.jpg",
  "images/artwork_132_02.jpg": "/assets/aistudio/artwork_132_02_88694ce9.jpg",
  "images/artwork_132_03.jpg": "/assets/aistudio/artwork_132_03_620451be.jpg",
  "images/artwork_132_04.jpg": "/assets/aistudio/artwork_132_04_ebb4cfb9.jpg",
  "images/artwork_133_01.jpg": "/assets/aistudio/artwork_133_01_4d327b71.jpg",
  "images/artwork_134_01.jpg": "/assets/aistudio/artwork_134_01_76f59307.jpg",
  "images/artwork_135_01.jpg": "/assets/aistudio/artwork_135_01_c606738d.jpg",
  "images/artwork_136_01.jpg": "/assets/aistudio/artwork_136_01_ff539c8e.jpg",
  "images/artwork_137_01.jpg": "/assets/aistudio/artwork_137_01_5947ef9b.jpg",
  "images/artwork_138_01.jpg": "/assets/aistudio/artwork_138_01_0f86fc21.jpg",
  "images/artwork_139_01.jpg": "/assets/aistudio/artwork_139_01_9d84c4e5.jpg",
  "images/artwork_140_01.jpg": "/assets/aistudio/artwork_140_01_aa66c15d.jpg",
  "images/artwork_141_01.jpg": "/assets/aistudio/artwork_141_01_57c08021.jpg",
  "images/artwork_141_02.jpg": "/assets/aistudio/artwork_141_02_74e11701.jpg",
  "images/artwork_141_03.jpg": "/assets/aistudio/artwork_141_03_da873af6.jpg",
  "images/artwork_142_01.jpg": "/assets/aistudio/artwork_142_01_87e92329.jpg",
  "images/artwork_143_01.jpg": "/assets/aistudio/artwork_143_01_b3873f17.jpg",
  "images/artwork_144_01.jpg": "/assets/aistudio/artwork_144_01_f8e62c17.jpg",
  "images/artwork_145_01.jpg": "/assets/aistudio/artwork_145_01_6cebc327.jpg",
  "images/artwork_146_01.jpg": "/assets/aistudio/artwork_146_01_a113cac0.jpg",
  "images/artwork_147_01.jpg": "/assets/aistudio/artwork_147_01_b50db858.jpg",
  "images/artwork_148_01.jpg": "/assets/aistudio/artwork_148_01_4e0f4cad.jpg",
  "images/artwork_148_02.jpg": "/assets/aistudio/artwork_148_02_878d17bc.jpg",
  "images/artwork_149_01.jpg": "/assets/aistudio/artwork_149_01_b27a1814.jpg",
  "images/artwork_150_01.jpg": "/assets/aistudio/artwork_150_01_0f820d85.jpg",
  "images/artwork_151_01.jpg": "/assets/aistudio/artwork_151_01_4fb57169.jpg",
  "images/artwork_152_01.jpg": "/assets/aistudio/artwork_152_01_40704486.jpg",
  "images/artwork_153_01.jpg": "/assets/aistudio/artwork_153_01_eb88174e.jpg",
  "images/artwork_154_01.jpg": "/assets/aistudio/artwork_154_01_fbd159aa.jpg",
  "images/artwork_155_01.jpg": "/assets/aistudio/artwork_155_01_1e3db324.jpg",
  "images/artwork_156_01.jpg": "/assets/aistudio/artwork_156_01_98ee7ebe.jpg",
  "images/artwork_157_01.jpg": "/assets/aistudio/artwork_157_01_2244f16c.jpg",
  "images/artwork_158_01.jpg": "/assets/aistudio/artwork_158_01_177937ce.jpg",
  "images/artwork_158_02.jpg": "/assets/aistudio/artwork_158_02_54415b07.jpg",
  "images/artwork_159_01.jpg": "/assets/aistudio/artwork_159_01_eb42e7ca.jpg",
  "images/artwork_160_01.jpg": "/assets/aistudio/artwork_160_01_c8925a5a.jpg",
  "images/artwork_160_02.jpg": "/assets/aistudio/artwork_160_02_2cea3346.jpg",
  "images/artwork_160_03.jpg": "/assets/aistudio/artwork_160_03_4a5f803c.jpg",
  "images/artwork_161_01.jpg": "/assets/aistudio/artwork_161_01_5464345b.jpg",
  "images/artwork_162_01.jpg": "/assets/aistudio/artwork_162_01_7cd918ee.jpg",
  "images/artwork_163_01.jpg": "/assets/aistudio/artwork_163_01_59bf449a.jpg",
  "images/artwork_164_01.jpg": "/assets/aistudio/artwork_164_01_a12b0119.jpg",
  "images/artwork_165_01.jpg": "/assets/aistudio/artwork_165_01_51b2d4c6.jpg",
  "images/artwork_166_01.jpg": "/assets/aistudio/artwork_166_01_d8b02e8b.jpg",
  "images/artwork_167_01.jpg": "/assets/aistudio/artwork_167_01_bf0d6aaa.jpg",
  "images/artwork_168_01.jpg": "/assets/aistudio/artwork_168_01_ad5d688c.jpg",
  "images/artwork_169_01.jpg": "/assets/aistudio/artwork_169_01_6f957ef8.jpg",
  "images/artwork_170_01.jpg": "/assets/aistudio/artwork_170_01_298ee691.jpg",
  "images/artwork_171_01.jpg": "/assets/aistudio/artwork_171_01_2406f1c1.jpg",
  "images/artwork_172_01.jpg": "/assets/aistudio/artwork_172_01_7be38d0a.jpg",
  "images/artwork_173_01.jpg": "/assets/aistudio/artwork_173_01_1addbbde.jpg",
  "images/artwork_174_01.jpg": "/assets/aistudio/artwork_174_01_c48364c2.jpg",
  "images/artwork_175_01.jpg": "/assets/aistudio/artwork_175_01_cbfa64ef.jpg",
  "images/artwork_176_01.jpg": "/assets/aistudio/artwork_176_01_98e40bb1.jpg",
  "images/artwork_177_01.jpg": "/assets/aistudio/artwork_177_01_5aafa5ba.jpg",
  "images/artwork_178_01.jpg": "/assets/aistudio/artwork_178_01_e59da137.jpg",
  "images/artwork_178_02.jpg": "/assets/aistudio/artwork_178_02_a6dc3148.jpg",
  "images/artwork_179_01.jpg": "/assets/aistudio/artwork_179_01_c2ed1070.jpg",
  "images/artwork_180_01.jpg": "/assets/aistudio/artwork_180_01_b7e98013.jpg",
  "images/artwork_181_01.jpg": "/assets/aistudio/artwork_181_01_5b90b6c4.jpg",
  "images/artwork_182_01.jpg": "/assets/aistudio/artwork_182_01_48e875ec.jpg",
  "images/artwork_183_01.jpg": "/assets/aistudio/artwork_183_01_51796c01.jpg",
  "images/artwork_184_01.jpg": "/assets/aistudio/artwork_184_01_c0364aff.jpg",
  "images/artwork_185_01.jpg": "/assets/aistudio/artwork_185_01_5fbb0e96.jpg",
  "images/artwork_186_01.jpg": "/assets/aistudio/artwork_186_01_ad9b26e8.jpg",
  "images/artwork_187_01.jpg": "/assets/aistudio/artwork_187_01_74142b61.jpg",
  "images/artwork_188_01.jpg": "/assets/aistudio/artwork_188_01_7f62d502.jpg",
  "images/artwork_189_01.jpg": "/assets/aistudio/artwork_189_01_0803fbfd.jpg",
  "images/artwork_189_02.jpg": "/assets/aistudio/artwork_189_02_e0b52b4c.jpg",
  "images/artwork_189_03.jpg": "/assets/aistudio/artwork_189_03_a7231d4c.jpg",
  "images/artwork_189_04.jpg": "/assets/aistudio/artwork_189_04_0765775c.jpg",
  "images/artwork_190_01.jpg": "/assets/aistudio/artwork_190_01_82b20e99.jpg",
  "images/artwork_191_01.jpg": "/assets/aistudio/artwork_191_01_659c535e.jpg",
  "images/artwork_192_01.jpg": "/assets/aistudio/artwork_192_01_a5229737.jpg",
  "images/artwork_193_01.jpg": "/assets/aistudio/artwork_193_01_810414bb.jpg",
  "images/artwork_194_01.jpg": "/assets/aistudio/artwork_194_01_5359cfed.jpg",
  "images/artwork_195_01.jpg": "/assets/aistudio/artwork_195_01_d208b9f0.jpg",
  "images/artwork_196_01.jpg": "/assets/aistudio/artwork_196_01_b9af1323.jpg",
  "images/artwork_196_02.jpg": "/assets/aistudio/artwork_196_02_a1d2684e.jpg",
  "images/artwork_197_01.jpg": "/assets/aistudio/artwork_197_01_732082e5.jpg",
  "images/artwork_198_01.jpg": "/assets/aistudio/artwork_198_01_90d9422e.jpg",
  "images/artwork_199_01.jpg": "/assets/aistudio/artwork_199_01_249763cb.jpg",
  "images/artwork_200_01.jpg": "/assets/aistudio/artwork_200_01_8120839d.jpg",
  "images/artwork_201_01.jpg": "/assets/aistudio/artwork_201_01_c0da78c4.jpg",
  "images/artwork_202_01.jpg": "/assets/aistudio/artwork_202_01_907103e4.jpg",
  "images/artwork_203_01.jpg": "/assets/aistudio/artwork_203_01_6cf81411.jpg",
  "images/artwork_204_01.jpg": "/assets/aistudio/artwork_204_01_34c80123.jpg",
  "images/artwork_205_01.jpg": "/assets/aistudio/artwork_205_01_ed018c47.jpg",
  "images/artwork_206_01.jpg": "/assets/aistudio/artwork_206_01_84c47995.jpg",
  "images/artwork_207_01.jpg": "/assets/aistudio/artwork_207_01_c96383c1.jpg",
  "images/artwork_208_01.jpg": "/assets/aistudio/artwork_208_01_1b676eff.jpg",
  "images/artwork_209_01.jpg": "/assets/aistudio/artwork_209_01_ab89f759.jpg",
  "images/artwork_210_01.jpg": "/assets/aistudio/artwork_210_01_2eda8483.jpg",
  "images/artwork_211_01.jpg": "/assets/aistudio/artwork_211_01_2db8e172.jpg",
  "images/artwork_212_01.jpg": "/assets/aistudio/artwork_212_01_49eceb6b.jpg",
  "images/artwork_213_01.jpg": "/assets/aistudio/artwork_213_01_31f26a3e.jpg",
  "images/artwork_214_01.jpg": "/assets/aistudio/artwork_214_01_f1b67e8a.jpg",
  "images/artwork_215_01.jpg": "/assets/aistudio/artwork_215_01_0c8d9673.jpg",
  "images/artwork_216_01.jpg": "/assets/aistudio/artwork_216_01_1b4ec3cc.jpg",
  "images/artwork_217_01.jpg": "/assets/aistudio/artwork_217_01_1bcb766a.jpg",
  "images/artwork_218_01.jpg": "/assets/aistudio/artwork_218_01_34cd35cf.jpg",
  "images/artwork_219_01.jpg": "/assets/aistudio/artwork_219_01_bba0d91a.jpg",
  "images/artwork_220_01.jpg": "/assets/aistudio/artwork_220_01_f52dc0e4.jpg",
  "images/artwork_221_01.jpg": "/assets/aistudio/artwork_221_01_aa38537d.jpg",
  "images/artwork_222_01.jpg": "/assets/aistudio/artwork_222_01_253db6d5.jpg",
  "images/artwork_223_01.jpg": "/assets/aistudio/artwork_223_01_1116c076.jpg",
  "images/artwork_224_01.jpg": "/assets/aistudio/artwork_224_01_7037b7e9.jpg",
  "images/artwork_225_01.jpg": "/assets/aistudio/artwork_225_01_92f19453.jpg",
  "images/artwork_226_01.jpg": "/assets/aistudio/artwork_226_01_2985ed4a.jpg",
  "images/artwork_227_01.jpg": "/assets/aistudio/artwork_227_01_0290efb4.jpg",
  "images/artwork_228_01.jpg": "/assets/aistudio/artwork_228_01_1d8fec73.jpg",
  "images/artwork_229_01.jpg": "/assets/aistudio/artwork_229_01_89005968.jpg",
  "images/artwork_230_01.jpg": "/assets/aistudio/artwork_230_01_669c70dc.jpg",
  "images/artwork_231_01.jpg": "/assets/aistudio/artwork_231_01_b691c32a.jpg",
  "images/artwork_232_01.jpg": "/assets/aistudio/artwork_232_01_cacbb1ef.jpg",
  "images/artwork_233_01.jpg": "/assets/aistudio/artwork_233_01_0686b55a.jpg",
  "images/artwork_234_01.jpg": "/assets/aistudio/artwork_234_01_3ecc72ee.jpg",
  "images/artwork_235_01.jpg": "/assets/aistudio/artwork_235_01_1175979e.jpg",
  "images/artwork_236_01.jpg": "/assets/aistudio/artwork_236_01_7d27420b.jpg",
  "images/artwork_237_01.jpg": "/assets/aistudio/artwork_237_01_2c148f8d.jpg",
  "images/artwork_238_01.jpg": "/assets/aistudio/artwork_238_01_ea95fe65.jpg",
  "images/artwork_239_01.jpg": "/assets/aistudio/artwork_239_01_7fd46cf0.jpg",
  "images/artwork_240_01.jpg": "/assets/aistudio/artwork_240_01_8567b22f.jpg",
  "images/artwork_241_01.jpg": "/assets/aistudio/artwork_241_01_b0f94635.jpg",
  "images/artwork_242_01.jpg": "/assets/aistudio/artwork_242_01_467fbb86.jpg",
  "images/artwork_243_01.jpg": "/assets/aistudio/artwork_243_01_2ebbf7d1.jpg",
  "images/artwork_244_01.jpg": "/assets/aistudio/artwork_244_01_d813a0c6.jpg",
  "images/artwork_244_02.jpg": "/assets/aistudio/artwork_244_02_56c2777c.jpg",
  "images/artwork_244_03.jpg": "/assets/aistudio/artwork_244_03_b24d007f.jpg",
  "images/artwork_245_01.jpg": "/assets/aistudio/artwork_245_01_5730b93d.jpg",
  "images/artwork_246_01.jpg": "/assets/aistudio/artwork_246_01_aaab536a.jpg",
  "images/artwork_247_01.jpg": "/assets/aistudio/artwork_247_01_3f25f240.jpg",
  "images/artwork_248_01.jpg": "/assets/aistudio/artwork_248_01_76506971.jpg",
  "images/artwork_249_01.jpg": "/assets/aistudio/artwork_249_01_609dace5.jpg",
  "images/artwork_250_01.jpg": "/assets/aistudio/artwork_250_01_07c62022.jpg",
  "images/artwork_251_01.jpg": "/assets/aistudio/artwork_251_01_6f20b345.jpg",
  "images/artwork_252_01.jpg": "/assets/aistudio/artwork_252_01_48ceb996.jpg",
  "images/artwork_253_01.jpg": "/assets/aistudio/artwork_253_01_472eb90e.jpg",
  "images/artwork_254_01.jpg": "/assets/aistudio/artwork_254_01_a912317d.jpg",
  "images/artwork_255_01.jpg": "/assets/aistudio/artwork_255_01_b4b593c9.jpg",
  "images/artwork_256_01.jpg": "/assets/aistudio/artwork_256_01_8a51a499.jpg",
  "images/artwork_257_01.jpg": "/assets/aistudio/artwork_257_01_52555447.jpg",
  "images/artwork_258_01.jpg": "/assets/aistudio/artwork_258_01_e1232963.jpg",
  "images/artwork_259_01.jpg": "/assets/aistudio/artwork_259_01_9f3d2b34.jpg",
  "images/artwork_260_01.jpg": "/assets/aistudio/artwork_260_01_512e23cf.jpg",
  "images/artwork_261_01.jpg": "/assets/aistudio/artwork_261_01_9cbc1f5a.jpg",
  "images/artwork_261_02.jpg": "/assets/aistudio/artwork_261_02_1fcef192.jpg",
  "images/artwork_261_03.jpg": "/assets/aistudio/artwork_261_03_dc13a058.jpg",
  "images/artwork_261_04.jpg": "/assets/aistudio/artwork_261_04_2ffaa489.jpg",
  "images/artwork_262_01.jpg": "/assets/aistudio/artwork_262_01_b8a7f0ad.jpg",
  "images/artwork_263_01.jpg": "/assets/aistudio/artwork_263_01_6d16d382.jpg",
  "images/artwork_264_01.jpg": "/assets/aistudio/artwork_264_01_9f1fcce7.jpg",
  "images/artwork_265_01.jpg": "/assets/aistudio/artwork_265_01_2c8155a9.jpg",
  "images/artwork_266_01.jpg": "/assets/aistudio/artwork_266_01_e7c0cad9.jpg",
  "images/artwork_267_01.jpg": "/assets/aistudio/artwork_267_01_9b4c5b5f.jpg",
  "images/artwork_268_01.jpg": "/assets/aistudio/artwork_268_01_214beeb8.jpg",
  "images/artwork_269_01.jpg": "/assets/aistudio/artwork_269_01_35de9a81.jpg",
  "images/artwork_269_02.jpg": "/assets/aistudio/artwork_269_02_d315f718.jpg",
  "images/artwork_270_01.jpg": "/assets/aistudio/artwork_270_01_eac1b3ef.jpg",
  "images/artwork_271_01.jpg": "/assets/aistudio/artwork_271_01_1a69e08e.jpg",
  "images/artwork_272_01.jpg": "/assets/aistudio/artwork_272_01_7498e645.jpg",
  "images/artwork_273_01.jpg": "/assets/aistudio/artwork_273_01_29620d32.jpg",
  "images/artwork_274_01.jpg": "/assets/aistudio/artwork_274_01_2346599a.jpg",
  "images/artwork_275_01.jpg": "/assets/aistudio/artwork_275_01_f542770c.jpg",
  "images/artwork_276_01.jpg": "/assets/aistudio/artwork_276_01_a46eb9ae.jpg",
  "images/artwork_277_01.jpg": "/assets/aistudio/artwork_277_01_b76a0fb9.jpg",
  "images/artwork_277_02.jpg": "/assets/aistudio/artwork_277_02_02bd1b5d.jpg",
  "images/artwork_278_01.jpg": "/assets/aistudio/artwork_278_01_50d01534.jpg",
  "images/artwork_279_01.jpg": "/assets/aistudio/artwork_279_01_1ac1cb9a.jpg",
  "images/artwork_280_01.jpg": "/assets/aistudio/artwork_280_01_ad73d217.jpg",
  "images/artwork_281_01.jpg": "/assets/aistudio/artwork_281_01_832149b3.jpg",
  "images/artwork_282_01.jpg": "/assets/aistudio/artwork_282_01_e4ecdbfa.jpg",
  "images/artwork_283_01.jpg": "/assets/aistudio/artwork_283_01_5a3468e4.jpg",
  "images/artwork_284_01.jpg": "/assets/aistudio/artwork_284_01_d04345d4.jpg",
  "images/artwork_285_01.jpg": "/assets/aistudio/artwork_285_01_6c7912c3.jpg",
  "images/artwork_286_01.jpg": "/assets/aistudio/artwork_286_01_e564aa70.jpg",
  "images/artwork_287_01.jpg": "/assets/aistudio/artwork_287_01_a45f44a3.jpg",
  "images/artwork_288_01.jpg": "/assets/aistudio/artwork_288_01_4fbe1b3e.jpg",
  "images/artwork_289_01.jpg": "/assets/aistudio/artwork_289_01_0be69a09.jpg",
  "images/artwork_290_01.jpg": "/assets/aistudio/artwork_290_01_60fd3b5d.jpg",
  "images/artwork_290_02.jpg": "/assets/aistudio/artwork_290_02_1be44e13.jpg",
  "images/artwork_290_03.jpg": "/assets/aistudio/artwork_290_03_43ac2aee.jpg",
  "images/artwork_290_04.jpg": "/assets/aistudio/artwork_290_04_1ebcdb64.jpg",
  "images/artwork_291_01.jpg": "/assets/aistudio/artwork_291_01_692d3403.jpg",
  "images/artwork_292_01.jpg": "/assets/aistudio/artwork_292_01_6b7aefb7.jpg",
  "images/artwork_293_01.jpg": "/assets/aistudio/artwork_293_01_2a9bc6a5.jpg",
  "images/artwork_294_01.jpg": "/assets/aistudio/artwork_294_01_7be0711d.jpg",
  "images/artwork_295_01.jpg": "/assets/aistudio/artwork_295_01_b2d6789a.jpg",
  "images/artwork_296_01.jpg": "/assets/aistudio/artwork_296_01_5f32fbb4.jpg",
  "images/artwork_297_01.jpg": "/assets/aistudio/artwork_297_01_d42b082a.jpg",
  "images/artwork_298_01.jpg": "/assets/aistudio/artwork_298_01_f1b3056b.jpg",
  "images/artwork_299_01.jpg": "/assets/aistudio/artwork_299_01_a3a16609.jpg",
  "images/artwork_300_01.jpg": "/assets/aistudio/artwork_300_01_d8277c0f.jpg",
  "images/artwork_301_01.jpg": "/assets/aistudio/artwork_301_01_c5b1c3d0.jpg",
  "images/artwork_302_01.jpg": "/assets/aistudio/artwork_302_01_632610a4.jpg",
  "images/artwork_303_01.jpg": "/assets/aistudio/artwork_303_01_93315e61.jpg",
  "images/artwork_304_01.jpg": "/assets/aistudio/artwork_304_01_6ce080b3.jpg",
  "images/artwork_305_01.jpg": "/assets/aistudio/artwork_305_01_b123e363.jpg",
  "images/artwork_306_01.jpg": "/assets/aistudio/artwork_306_01_e5a36cfd.jpg",
  "images/artwork_307_01.jpg": "/assets/aistudio/artwork_307_01_545270c8.jpg",
  "images/artwork_308_01.jpg": "/assets/aistudio/artwork_308_01_5c9e183e.jpg",
  "images/artwork_309_01.jpg": "/assets/aistudio/artwork_309_01_0caac0e6.jpg",
  "images/artwork_309_02.jpg": "/assets/aistudio/artwork_309_02_8bad59c2.jpg",
  "images/artwork_310_01.jpg": "/assets/aistudio/artwork_310_01_10232af4.jpg",
  "images/artwork_311_01.jpg": "/assets/aistudio/artwork_311_01_11dfe05b.jpg",
  "images/artwork_312_01.jpg": "/assets/aistudio/artwork_312_01_3d01208a.jpg",
  "images/artwork_313_01.jpg": "/assets/aistudio/artwork_313_01_9e93e866.jpg",
  "images/artwork_314_01.jpg": "/assets/aistudio/artwork_314_01_e94d533d.jpg",
  "images/artwork_315_01.jpg": "/assets/aistudio/artwork_315_01_99e2d2eb.jpg",
  "images/artwork_316_01.jpg": "/assets/aistudio/artwork_316_01_73b0c673.jpg",
  "images/artwork_317_01.jpg": "/assets/aistudio/artwork_317_01_3cf3a9ad.jpg",
  "images/artwork_318_01.jpg": "/assets/aistudio/artwork_318_01_002ab204.jpg",
  "images/artwork_319_01.jpg": "/assets/aistudio/artwork_319_01_71b409de.jpg",
  "images/artwork_320_01.jpg": "/assets/aistudio/artwork_320_01_ad9bbca0.jpg",
  "images/artwork_321_01.jpg": "/assets/aistudio/artwork_321_01_6e7ae836.jpg",
  "images/artwork_322_01.jpg": "/assets/aistudio/artwork_322_01_fa385fb8.jpg",
  "images/artwork_323_01.jpg": "/assets/aistudio/artwork_323_01_1ed4276c.jpg",
  "images/artwork_324_01.jpg": "/assets/aistudio/artwork_324_01_e863bbc8.jpg",
  "images/artwork_325_01.jpg": "/assets/aistudio/artwork_325_01_cbf9b958.jpg",
  "images/artwork_326_01.jpg": "/assets/aistudio/artwork_326_01_90e51df5.jpg",
  "images/artwork_327_01.jpg": "/assets/aistudio/artwork_327_01_4204b1a0.jpg",
  "images/artwork_328_01.jpg": "/assets/aistudio/artwork_328_01_eaee57d2.jpg",
  "images/artwork_329_01.jpg": "/assets/aistudio/artwork_329_01_1694bec7.jpg",
  "images/artwork_330_01.jpg": "/assets/aistudio/artwork_330_01_80f839a8.jpg",
  "images/artwork_331_01.jpg": "/assets/aistudio/artwork_331_01_a0ecba09.jpg",
  "images/artwork_332_01.jpg": "/assets/aistudio/artwork_332_01_3fb4088d.jpg",
  "images/artwork_333_01.jpg": "/assets/aistudio/artwork_333_01_38fc58e7.jpg",
  "images/artwork_334_01.jpg": "/assets/aistudio/artwork_334_01_f82e42a5.jpg",
  "images/artwork_335_01.jpg": "/assets/aistudio/artwork_335_01_018fc95c.jpg",
  "images/artwork_336_01.jpg": "/assets/aistudio/artwork_336_01_28467eb3.jpg",
  "images/artwork_337_01.jpg": "/assets/aistudio/artwork_337_01_03275cfe.jpg",
  "images/artwork_338_01.jpg": "/assets/aistudio/artwork_338_01_a435e17f.jpg",
  "images/artwork_339_01.jpg": "/assets/aistudio/artwork_339_01_653c7c34.jpg",
  "images/artwork_340_01.jpg": "/assets/aistudio/artwork_340_01_6bdceaf4.jpg",
  "images/artwork_341_01.jpg": "/assets/aistudio/artwork_341_01_8c9a66e9.jpg",
  "images/artwork_342_01.jpg": "/assets/aistudio/artwork_342_01_cba93bbe.jpg",
  "images/artwork_342_02.jpg": "/assets/aistudio/artwork_342_02_7d0cdd1b.jpg",
  "images/artwork_343_01.jpg": "/assets/aistudio/artwork_343_01_fe24e31e.jpg",
  "images/artwork_344_01.jpg": "/assets/aistudio/artwork_344_01_5a6f8274.jpg",
  "images/artwork_345_01.jpg": "/assets/aistudio/artwork_345_01_cdf7aa1c.jpg",
  "images/artwork_345_02.jpg": "/assets/aistudio/artwork_345_02_c0bdff17.jpg",
  "images/artwork_345_03.jpg": "/assets/aistudio/artwork_345_03_9a2a8df1.jpg",
  "images/artwork_345_04.jpg": "/assets/aistudio/artwork_345_04_e2bbc9a1.jpg",
  "images/artwork_345_05.jpg": "/assets/aistudio/artwork_345_05_c4668f11.jpg",
  "images/artwork_346_01.jpg": "/assets/aistudio/artwork_346_01_d2ddd6f6.jpg",
  "images/artwork_347_01.jpg": "/assets/aistudio/artwork_347_01_3e5d9e6b.jpg",
  "images/artwork_348_01.jpg": "/assets/aistudio/artwork_348_01_de6a1c9f.jpg",
  "images/artwork_349_01.jpg": "/assets/aistudio/artwork_349_01_67ed7ac7.jpg",
  "images/artwork_350_01.jpg": "/assets/aistudio/artwork_350_01_8c802604.jpg",
  "images/artwork_351_01.jpg": "/assets/aistudio/artwork_351_01_a55b8cc7.jpg",
  "images/artwork_351_02.jpg": "/assets/aistudio/artwork_351_02_d6c9e8b2.jpg",
  "images/artwork_352_01.jpg": "/assets/aistudio/artwork_352_01_a8de9bd3.jpg",
  "images/artwork_353_01.jpg": "/assets/aistudio/artwork_353_01_0c9b5166.jpg",
  "images/artwork_354_01.jpg": "/assets/aistudio/artwork_354_01_ea0d2a7a.jpg",
  "images/artwork_355_01.jpg": "/assets/aistudio/artwork_355_01_d306dd32.jpg",
  "images/artwork_356_01.jpg": "/assets/aistudio/artwork_356_01_b37ab874.jpg",
  "images/artwork_357_01.jpg": "/assets/aistudio/artwork_357_01_ee78505e.jpg",
  "images/artwork_358_01.jpg": "/assets/aistudio/artwork_358_01_da372358.jpg",
  "images/artwork_359_01.jpg": "/assets/aistudio/artwork_359_01_c39449ef.jpg",
  "images/artwork_360_01.jpg": "/assets/aistudio/artwork_360_01_3dfb3d3b.jpg",
  "images/artwork_361_01.jpg": "/assets/aistudio/artwork_361_01_4af48e70.jpg",
  "images/artwork_362_01.jpg": "/assets/aistudio/artwork_362_01_7f321d2f.jpg",
  "images/artwork_363_01.jpg": "/assets/aistudio/artwork_363_01_a87b5288.jpg",
  "images/artwork_364_01.jpg": "/assets/aistudio/artwork_364_01_bfe414cf.jpg",
  "images/artwork_365_01.jpg": "/assets/aistudio/artwork_365_01_42ef9411.jpg",
  "images/artwork_366_01.jpg": "/assets/aistudio/artwork_366_01_5618bf4b.jpg",
  "images/artwork_367_01.jpg": "/assets/aistudio/artwork_367_01_5809adde.jpg",
  "images/artwork_368_01.jpg": "/assets/aistudio/artwork_368_01_af8fa096.jpg",
  "images/artwork_369_01.jpg": "/assets/aistudio/artwork_369_01_9cb8a578.jpg",
  "images/artwork_370_01.jpg": "/assets/aistudio/artwork_370_01_4b21ea02.jpg",
  "images/artwork_371_01.jpg": "/assets/aistudio/artwork_371_01_54d6844f.jpg",
  "images/artwork_372_01.jpg": "/assets/aistudio/artwork_372_01_6ca29f5e.jpg",
  "images/artwork_373_01.jpg": "/assets/aistudio/artwork_373_01_6b3dd797.jpg",
  "images/artwork_374_01.jpg": "/assets/aistudio/artwork_374_01_1e97e5c8.jpg",
  "images/artwork_375_01.jpg": "/assets/aistudio/artwork_375_01_e056d079.jpg",
  "images/artwork_376_01.jpg": "/assets/aistudio/artwork_376_01_38c6edb6.jpg",
  "images/artwork_377_01.jpg": "/assets/aistudio/artwork_377_01_8a861c4f.jpg",
  "images/artwork_377_02.jpg": "/assets/aistudio/artwork_377_02_f6a8545d.jpg",
  "images/artwork_378_01.jpg": "/assets/aistudio/artwork_378_01_6a7035e1.jpg",
  "images/artwork_379_01.jpg": "/assets/aistudio/artwork_379_01_1647ff2a.jpg",
  "images/artwork_380_01.jpg": "/assets/aistudio/artwork_380_01_52b387c4.jpg",
  "images/artwork_381_01.jpg": "/assets/aistudio/artwork_381_01_b3505b95.jpg",
  "images/artwork_382_01.jpg": "/assets/aistudio/artwork_382_01_d482cab6.jpg",
  "images/artwork_382_02.jpg": "/assets/aistudio/artwork_382_02_71c721af.jpg",
  "images/artwork_382_03.jpg": "/assets/aistudio/artwork_382_03_a0e8b60f.jpg",
  "images/artwork_383_01.jpg": "/assets/aistudio/artwork_383_01_b4878de8.jpg",
  "images/artwork_384_01.jpg": "/assets/aistudio/artwork_384_01_49d5bb3c.jpg",
  "images/artwork_385_01.jpg": "/assets/aistudio/artwork_385_01_bb65daa4.jpg",
  "images/artwork_386_01.jpg": "/assets/aistudio/artwork_386_01_6286cbef.jpg",
  "images/artwork_387_01.jpg": "/assets/aistudio/artwork_387_01_355f346b.jpg",
  "images/artwork_388_01.jpg": "/assets/aistudio/artwork_388_01_a188b269.jpg",
  "images/artwork_389_01.jpg": "/assets/aistudio/artwork_389_01_0b602b9b.jpg",
  "images/artwork_390_01.jpg": "/assets/aistudio/artwork_390_01_5b26653b.jpg",
  "images/artwork_391_01.jpg": "/assets/aistudio/artwork_391_01_358159e4.jpg",
  "images/artwork_392_01.jpg": "/assets/aistudio/artwork_392_01_cf159b50.jpg",
  "images/artwork_393_01.jpg": "/assets/aistudio/artwork_393_01_a19c4058.jpg",
  "images/artwork_393_02.jpg": "/assets/aistudio/artwork_393_02_a00b1c58.jpg",
  "images/artwork_394_01.jpg": "/assets/aistudio/artwork_394_01_fc63b673.jpg",
  "images/artwork_395_01.jpg": "/assets/aistudio/artwork_395_01_21dd07e6.jpg",
  "images/artwork_396_01.jpg": "/assets/aistudio/artwork_396_01_778719ae.jpg",
  "images/artwork_397_01.jpg": "/assets/aistudio/artwork_397_01_9979546c.jpg",
  "images/artwork_398_01.jpg": "/assets/aistudio/artwork_398_01_461d87de.jpg",
  "images/artwork_399_01.jpg": "/assets/aistudio/artwork_399_01_4118553d.jpg",
  "images/artwork_400_01.jpg": "/assets/aistudio/artwork_400_01_5ae470a1.jpg",
  "images/artwork_401_01.jpg": "/assets/aistudio/artwork_401_01_5bfb3d15.jpg",
  "images/artwork_402_01.jpg": "/assets/aistudio/artwork_402_01_d2fc027a.jpg",
  "images/artwork_403_01.jpg": "/assets/aistudio/artwork_403_01_afd3ac5d.jpg",
  "images/artwork_404_01.jpg": "/assets/aistudio/artwork_404_01_25fbb090.jpg",
  "images/artwork_405_01.jpg": "/assets/aistudio/artwork_405_01_cdac4b45.jpg",
  "images/artwork_406_01.jpg": "/assets/aistudio/artwork_406_01_ed49ce8b.jpg",
  "images/artwork_407_01.jpg": "/assets/aistudio/artwork_407_01_dac76385.jpg",
  "images/artwork_408_01.jpg": "/assets/aistudio/artwork_408_01_4b6c5f0a.jpg",
  "images/artwork_409_01.jpg": "/assets/aistudio/artwork_409_01_73d3c1ee.jpg",
  "images/artwork_410_01.jpg": "/assets/aistudio/artwork_410_01_9746b4b5.jpg",
  "images/artwork_411_01.jpg": "/assets/aistudio/artwork_411_01_ebc388f8.jpg",
  "images/artwork_412_01.jpg": "/assets/aistudio/artwork_412_01_bb58cdb9.jpg",
  "images/artwork_413_01.jpg": "/assets/aistudio/artwork_413_01_50d2efff.jpg",
  "images/artwork_414_01.jpg": "/assets/aistudio/artwork_414_01_da35fd82.jpg",
  "images/artwork_415_01.jpg": "/assets/aistudio/artwork_415_01_bf1fe65f.jpg",
  "images/artwork_416_01.jpg": "/assets/aistudio/artwork_416_01_a52161fc.jpg",
  "images/artwork_417_01.jpg": "/assets/aistudio/artwork_417_01_5bb47066.jpg",
  "images/artwork_418_01.jpg": "/assets/aistudio/artwork_418_01_f2f95a15.jpg",
  "images/artwork_419_01.jpg": "/assets/aistudio/artwork_419_01_bc4eb720.jpg",
  "images/artwork_420_01.jpg": "/assets/aistudio/artwork_420_01_bf6e9ae3.jpg",
  "images/artwork_421_01.jpg": "/assets/aistudio/artwork_421_01_82295591.jpg",
  "images/artwork_422_01.jpg": "/assets/aistudio/artwork_422_01_9d46e25d.jpg",
  "images/artwork_423_01.jpg": "/assets/aistudio/artwork_423_01_8f4ca9f7.jpg",
  "images/artwork_424_01.jpg": "/assets/aistudio/artwork_424_01_03d221d7.jpg",
  "images/artwork_425_01.jpg": "/assets/aistudio/artwork_425_01_a49be9b1.jpg",
  "images/artwork_426_01.jpg": "/assets/aistudio/artwork_426_01_a36f9660.jpg",
  "images/artwork_427_01.jpg": "/assets/aistudio/artwork_427_01_cce7aa22.jpg",
  "images/artwork_427_02.jpg": "/assets/aistudio/artwork_427_02_96dfaf66.jpg",
  "images/artwork_428_01.jpg": "/assets/aistudio/artwork_428_01_a787859d.jpg",
  "images/artwork_429_01.jpg": "/assets/aistudio/artwork_429_01_d2154b64.jpg",
  "images/artwork_430_01.jpg": "/assets/aistudio/artwork_430_01_207faee6.jpg",
  "images/artwork_431_01.jpg": "/assets/aistudio/artwork_431_01_1c1aee6c.jpg",
  "images/artwork_432_01.jpg": "/assets/aistudio/artwork_432_01_895a1dc8.jpg",
  "images/artwork_433_01.jpg": "/assets/aistudio/artwork_433_01_3eeecd23.jpg",
  "images/artwork_434_01.jpg": "/assets/aistudio/artwork_434_01_75725676.jpg",
  "images/artwork_435_01.jpg": "/assets/aistudio/artwork_435_01_1bfd2e43.jpg",
  "images/artwork_436_01.jpg": "/assets/aistudio/artwork_436_01_c0b9cd98.jpg",
  "images/artwork_437_01.jpg": "/assets/aistudio/artwork_437_01_8487aacc.jpg",
  "images/artwork_438_01.jpg": "/assets/aistudio/artwork_438_01_9e2cf1ff.jpg",
  "images/artwork_439_01.jpg": "/assets/aistudio/artwork_439_01_d1fde050.jpg",
  "images/artwork_440_01.jpg": "/assets/aistudio/artwork_440_01_71124617.jpg",
  "images/artwork_441_01.jpg": "/assets/aistudio/artwork_441_01_94a93548.jpg",
  "images/artwork_442_01.jpg": "/assets/aistudio/artwork_442_01_a9846d2c.jpg",
  "images/artwork_442_02.jpg": "/assets/aistudio/artwork_442_02_34142e01.jpg",
  "images/artwork_443_01.jpg": "/assets/aistudio/artwork_443_01_38b2148d.jpg",
  "images/artwork_444_01.jpg": "/assets/aistudio/artwork_444_01_9d5941b6.jpg",
  "images/artwork_445_01.jpg": "/assets/aistudio/artwork_445_01_a08594a3.jpg",
  "images/artwork_446_01.jpg": "/assets/aistudio/artwork_446_01_3ffbb4c1.jpg",
  "images/artwork_447_01.jpg": "/assets/aistudio/artwork_447_01_579ae501.jpg",
  "images/artwork_448_01.jpg": "/assets/aistudio/artwork_448_01_fb0af03a.jpg",
  "images/artwork_449_01.jpg": "/assets/aistudio/artwork_449_01_0e7c6515.jpg",
  "images/artwork_450_01.jpg": "/assets/aistudio/artwork_450_01_1f38c267.jpg",
  "images/artwork_451_01.jpg": "/assets/aistudio/artwork_451_01_f4b408d9.jpg",
  "images/artwork_452_01.jpg": "/assets/aistudio/artwork_452_01_25c66e5d.jpg",
  "images/artwork_452_02.jpg": "/assets/aistudio/artwork_452_02_64c2998d.jpg",
  "images/artwork_453_01.jpg": "/assets/aistudio/artwork_453_01_6415e636.jpg",
  "images/artwork_454_01.jpg": "/assets/aistudio/artwork_454_01_facda51c.jpg",
  "images/artwork_454_02.jpg": "/assets/aistudio/artwork_454_02_6ed17652.jpg",
  "images/artwork_454_03.jpg": "/assets/aistudio/artwork_454_03_1457bb45.jpg",
  "images/artwork_454_04.jpg": "/assets/aistudio/artwork_454_04_5fffaad4.jpg",
  "images/artwork_454_05.jpg": "/assets/aistudio/artwork_454_05_57e9b9e2.jpg",
  "images/artwork_454_06.jpg": "/assets/aistudio/artwork_454_06_46a0b31a.jpg",
  "images/artwork_454_07.jpg": "/assets/aistudio/artwork_454_07_a7432e6d.jpg",
  "images/artwork_455_01.jpg": "/assets/aistudio/artwork_455_01_d497408a.jpg",
  "images/artwork_456_01.jpg": "/assets/aistudio/artwork_456_01_b0eff3f0.jpg",
  "images/artwork_457_01.jpg": "/assets/aistudio/artwork_457_01_5efa1dad.jpg",
  "images/artwork_458_01.jpg": "/assets/aistudio/artwork_458_01_5b391c31.jpg",
  "images/artwork_459_01.jpg": "/assets/aistudio/artwork_459_01_9b173328.jpg",
  "images/artwork_460_01.jpg": "/assets/aistudio/artwork_460_01_04463c51.jpg",
  "images/artwork_461_01.jpg": "/assets/aistudio/artwork_461_01_6c0fec1e.jpg",
  "images/artwork_462_01.jpg": "/assets/aistudio/artwork_462_01_6028f1d2.jpg",
  "images/artwork_463_01.jpg": "/assets/aistudio/artwork_463_01_370443bd.jpg",
  "images/artwork_464_01.jpg": "/assets/aistudio/artwork_464_01_ef615901.jpg",
  "images/artwork_465_01.jpg": "/assets/aistudio/artwork_465_01_77751ccb.jpg",
  "images/artwork_466_01.jpg": "/assets/aistudio/artwork_466_01_be54328f.jpg",
  "images/artwork_467_01.jpg": "/assets/aistudio/artwork_467_01_4863857b.jpg",
  "images/artwork_468_01.jpg": "/assets/aistudio/artwork_468_01_a81332cb.jpg",
  "images/artwork_469_01.jpg": "/assets/aistudio/artwork_469_01_c16182fc.jpg",
  "images/artwork_470_01.jpg": "/assets/aistudio/artwork_470_01_92099649.jpg",
  "images/artwork_471_01.jpg": "/assets/aistudio/artwork_471_01_d8d5cbc8.jpg",
  "images/artwork_472_01.jpg": "/assets/aistudio/artwork_472_01_c07c661f.jpg",
  "images/artwork_473_01.jpg": "/assets/aistudio/artwork_473_01_912feb71.jpg",
  "images/artwork_474_01.jpg": "/assets/aistudio/artwork_474_01_18e8ace8.jpg",
  "images/artwork_475_01.jpg": "/assets/aistudio/artwork_475_01_ed797387.jpg",
  "images/artwork_476_01.jpg": "/assets/aistudio/artwork_476_01_7a7820db.jpg",
  "images/artwork_477_01.jpg": "/assets/aistudio/artwork_477_01_b010acfc.jpg",
  "images/artwork_478_01.jpg": "/assets/aistudio/artwork_478_01_d7aa00cf.jpg",
  "images/artwork_479_01.jpg": "/assets/aistudio/artwork_479_01_928868db.jpg",
  "images/artwork_480_01.jpg": "/assets/aistudio/artwork_480_01_0cb5c36b.jpg",
  "images/artwork_481_01.jpg": "/assets/aistudio/artwork_481_01_0f9e5bc1.jpg",
  "images/artwork_482_01.jpg": "/assets/aistudio/artwork_482_01_ecefaf87.jpg",
  "images/artwork_483_01.jpg": "/assets/aistudio/artwork_483_01_8730b753.jpg",
  "images/artwork_484_01.jpg": "/assets/aistudio/artwork_484_01_3163f783.jpg",
  "images/artwork_485_01.jpg": "/assets/aistudio/artwork_485_01_cd88b6e9.jpg",
  "images/artwork_486_01.jpg": "/assets/aistudio/artwork_486_01_1352aeae.jpg",
  "images/artwork_487_01.jpg": "/assets/aistudio/artwork_487_01_28e217b4.jpg",
  "images/artwork_488_01.jpg": "/assets/aistudio/artwork_488_01_7f615acf.jpg",
  "images/artwork_489_01.jpg": "/assets/aistudio/artwork_489_01_09f3ec45.jpg",
  "images/artwork_490_01.jpg": "/assets/aistudio/artwork_490_01_a52de482.jpg",
  "images/artwork_491_01.jpg": "/assets/aistudio/artwork_491_01_61555cd6.jpg",
  "images/artwork_491_02.jpg": "/assets/aistudio/artwork_491_02_29900d68.jpg",
  "images/artwork_492_01.jpg": "/assets/aistudio/artwork_492_01_6cfc7d84.jpg",
  "images/artwork_493_01.jpg": "/assets/aistudio/artwork_493_01_37a2dafa.jpg",
  "images/artwork_494_01.jpg": "/assets/aistudio/artwork_494_01_380c863f.jpg",
  "images/artwork_495_01.jpg": "/assets/aistudio/artwork_495_01_57dfb800.jpg",
  "images/artwork_496_01.jpg": "/assets/aistudio/artwork_496_01_03570861.jpg",
  "images/artwork_497_01.jpg": "/assets/aistudio/artwork_497_01_76a6e8dc.jpg",
  "images/artwork_498_01.jpg": "/assets/aistudio/artwork_498_01_3182e9c8.jpg",
  "images/artwork_499_01.jpg": "/assets/aistudio/artwork_499_01_1775195d.jpg",
  "images/artwork_500_01.jpg": "/assets/aistudio/artwork_500_01_fd540d5d.jpg",
  "images/artwork_501_01.jpg": "/assets/aistudio/artwork_501_01_326d4d4f.jpg",
  "images/artwork_502_01.jpg": "/assets/aistudio/artwork_502_01_6b10666b.jpg",
  "images/artwork_503_01.jpg": "/assets/aistudio/artwork_503_01_a7a1284c.jpg",
  "images/artwork_503_02.jpg": "/assets/aistudio/artwork_503_02_1906ecbb.jpg",
  "images/artwork_503_03.jpg": "/assets/aistudio/artwork_503_03_92b9fd77.jpg",
  "images/artwork_503_04.jpg": "/assets/aistudio/artwork_503_04_5eefc5e0.jpg",
  "images/artwork_503_05.jpg": "/assets/aistudio/artwork_503_05_9ed91413.jpg",
  "images/artwork_504_01.jpg": "/assets/aistudio/artwork_504_01_a838bc7d.jpg",
  "images/artwork_505_01.jpg": "/assets/aistudio/artwork_505_01_6fafef73.jpg",
  "images/artwork_506_01.jpg": "/assets/aistudio/artwork_506_01_56bb5262.jpg",
  "images/artwork_507_01.jpg": "/assets/aistudio/artwork_507_01_1b07d2b7.jpg",
  "images/artwork_508_01.jpg": "/assets/aistudio/artwork_508_01_aa9fdbbb.jpg",
  "images/artwork_509_01.jpg": "/assets/aistudio/artwork_509_01_c8fc86f5.jpg",
  "images/artwork_510_01.jpg": "/assets/aistudio/artwork_510_01_ebeb3a78.jpg",
  "images/artwork_511_01.jpg": "/assets/aistudio/artwork_511_01_3eedc4ef.jpg",
  "images/artwork_512_01.jpg": "/assets/aistudio/artwork_512_01_2c57a16d.jpg",
  "images/artwork_513_01.jpg": "/assets/aistudio/artwork_513_01_67336126.jpg",
  "images/artwork_514_01.jpg": "/assets/aistudio/artwork_514_01_2e2b842d.jpg",
  "images/artwork_515_01.jpg": "/assets/aistudio/artwork_515_01_322068d6.jpg",
  "images/artwork_516_01.jpg": "/assets/aistudio/artwork_516_01_b0f543de.jpg",
  "images/artwork_516_02.jpg": "/assets/aistudio/artwork_516_02_091e933d.jpg",
  "images/artwork_516_03.jpg": "/assets/aistudio/artwork_516_03_1c233290.jpg",
  "images/artwork_517_01.jpg": "/assets/aistudio/artwork_517_01_3360d196.jpg",
  "images/artwork_518_01.jpg": "/assets/aistudio/artwork_518_01_79f68c94.jpg",
  "images/artwork_519_01.jpg": "/assets/aistudio/artwork_519_01_e302592f.jpg",
  "images/artwork_520_01.jpg": "/assets/aistudio/artwork_520_01_491a66f4.jpg",
  "images/artwork_521_01.jpg": "/assets/aistudio/artwork_521_01_5570747c.jpg",
  "images/artwork_522_01.jpg": "/assets/aistudio/artwork_522_01_6dd897a0.jpg",
  "images/artwork_523_01.jpg": "/assets/aistudio/artwork_523_01_b445c8f6.jpg",
  "images/artwork_524_01.jpg": "/assets/aistudio/artwork_524_01_3ec977e2.jpg",
  "images/artwork_525_01.jpg": "/assets/aistudio/artwork_525_01_49663575.jpg",
  "images/artwork_526_01.jpg": "/assets/aistudio/artwork_526_01_4cf0cc2b.jpg",
  "images/artwork_527_01.jpg": "/assets/aistudio/artwork_527_01_96a0eeef.jpg",
  "images/artwork_528_01.jpg": "/assets/aistudio/artwork_528_01_665bd68e.jpg",
  "images/artwork_528_02.jpg": "/assets/aistudio/artwork_528_02_866209f0.jpg",
  "images/artwork_528_03.jpg": "/assets/aistudio/artwork_528_03_437cc064.jpg",
  "images/artwork_529_01.jpg": "/assets/aistudio/artwork_529_01_11b7b561.jpg",
  "images/artwork_530_01.jpg": "/assets/aistudio/artwork_530_01_dd1eb6b5.jpg",
  "images/artwork_531_01.jpg": "/assets/aistudio/artwork_531_01_027424d6.jpg",
  "images/artwork_531_02.jpg": "/assets/aistudio/artwork_531_02_5a6c34d8.jpg",
  "images/artwork_531_03.jpg": "/assets/aistudio/artwork_531_03_1973417a.jpg",
  "images/artwork_532_01.jpg": "/assets/aistudio/artwork_532_01_b116511b.jpg",
  "images/artwork_533_01.jpg": "/assets/aistudio/artwork_533_01_cd4c4785.jpg",
  "images/artwork_534_01.jpg": "/assets/aistudio/artwork_534_01_f55f8c91.jpg",
  "images/artwork_535_01.jpg": "/assets/aistudio/artwork_535_01_195eeee9.jpg",
  "images/artwork_536_01.jpg": "/assets/aistudio/artwork_536_01_74ad4302.jpg",
  "images/artwork_537_01.jpg": "/assets/aistudio/artwork_537_01_047bcbb8.jpg",
  "images/artwork_538_01.jpg": "/assets/aistudio/artwork_538_01_639ae0d2.jpg",
  "images/artwork_539_01.jpg": "/assets/aistudio/artwork_539_01_ac193930.jpg",
  "images/artwork_540_01.jpg": "/assets/aistudio/artwork_540_01_a5504df2.jpg",
  "images/artwork_541_01.jpg": "/assets/aistudio/artwork_541_01_201eb8cf.jpg",
  "images/artwork_542_01.jpg": "/assets/aistudio/artwork_542_01_527e18ee.jpg",
  "images/artwork_543_01.jpg": "/assets/aistudio/artwork_543_01_0aa87fed.jpg",
  "images/artwork_544_01.jpg": "/assets/aistudio/artwork_544_01_c0d55572.jpg",
  "images/artwork_545_01.jpg": "/assets/aistudio/artwork_545_01_6311e577.jpg",
  "images/artwork_546_01.jpg": "/assets/aistudio/artwork_546_01_e9cd348d.jpg",
  "images/artwork_547_01.jpg": "/assets/aistudio/artwork_547_01_3275c608.jpg",
  "images/artwork_548_01.jpg": "/assets/aistudio/artwork_548_01_73c968f4.jpg",
  "images/artwork_549_01.jpg": "/assets/aistudio/artwork_549_01_4128ac27.jpg",
  "images/artwork_550_01.jpg": "/assets/aistudio/artwork_550_01_fea44045.jpg",
  "images/artwork_551_01.jpg": "/assets/aistudio/artwork_551_01_3de8db2d.jpg",
  "images/artwork_552_01.jpg": "/assets/aistudio/artwork_552_01_1af2c9a8.jpg",
  "images/artwork_553_01.jpg": "/assets/aistudio/artwork_553_01_5de3823a.jpg",
  "images/artwork_554_01.jpg": "/assets/aistudio/artwork_554_01_2b64945f.jpg",
  "images/artwork_555_01.jpg": "/assets/aistudio/artwork_555_01_5f650003.jpg",
  "images/artwork_556_01.jpg": "/assets/aistudio/artwork_556_01_ac2d2c15.jpg",
  "images/artwork_557_01.jpg": "/assets/aistudio/artwork_557_01_83db5f4d.jpg",
  "images/artwork_558_01.jpg": "/assets/aistudio/artwork_558_01_47ddcc6c.jpg",
  "images/artwork_559_01.jpg": "/assets/aistudio/artwork_559_01_505aadca.jpg",
  "images/artwork_559_02.jpg": "/assets/aistudio/artwork_559_02_57b469c2.jpg",
  "images/artwork_559_03.jpg": "/assets/aistudio/artwork_559_03_2b599dc3.jpg",
  "images/artwork_559_04.jpg": "/assets/aistudio/artwork_559_04_11470b76.jpg",
  "images/artwork_560_01.jpg": "/assets/aistudio/artwork_560_01_7b0c93e4.jpg",
  "images/artwork_561_01.jpg": "/assets/aistudio/artwork_561_01_281acf2c.jpg",
  "images/artwork_562_01.jpg": "/assets/aistudio/artwork_562_01_ccf862df.jpg",
  "images/artwork_563_01.jpg": "/assets/aistudio/artwork_563_01_72abd43d.jpg",
  "images/artwork_564_01.jpg": "/assets/aistudio/artwork_564_01_759aa3f1.jpg",
  "images/artwork_565_01.jpg": "/assets/aistudio/artwork_565_01_afef9e2b.jpg",
  "images/artwork_566_01.jpg": "/assets/aistudio/artwork_566_01_7880dfa2.jpg",
  "images/artwork_567_01.jpg": "/assets/aistudio/artwork_567_01_513546c4.jpg",
  "images/artwork_568_01.jpg": "/assets/aistudio/artwork_568_01_6585907e.jpg",
  "images/artwork_568_02.jpg": "/assets/aistudio/artwork_568_02_8d1f8522.jpg",
  "images/artwork_569_01.jpg": "/assets/aistudio/artwork_569_01_9b386348.jpg",
  "images/artwork_570_01.jpg": "/assets/aistudio/artwork_570_01_5ccee50b.jpg",
  "images/artwork_571_01.jpg": "/assets/aistudio/artwork_571_01_11e4ed7d.jpg",
  "images/artwork_572_01.jpg": "/assets/aistudio/artwork_572_01_0f6fa08b.jpg",
  "images/artwork_573_01.jpg": "/assets/aistudio/artwork_573_01_2966643d.jpg",
  "images/artwork_573_02.jpg": "/assets/aistudio/artwork_573_02_5e62fe51.jpg",
  "images/artwork_573_03.jpg": "/assets/aistudio/artwork_573_03_0f2c34b8.jpg",
  "images/artwork_574_01.jpg": "/assets/aistudio/artwork_574_01_ebffd956.jpg",
  "images/artwork_575_01.jpg": "/assets/aistudio/artwork_575_01_37773f72.jpg",
  "images/artwork_576_01.jpg": "/assets/aistudio/artwork_576_01_544af943.jpg",
  "images/artwork_577_01.jpg": "/assets/aistudio/artwork_577_01_cfdba704.jpg",
  "images/artwork_578_01.jpg": "/assets/aistudio/artwork_578_01_312aca47.jpg",
  "images/artwork_579_01.jpg": "/assets/aistudio/artwork_579_01_e2aa6eab.jpg",
  "images/artwork_580_01.jpg": "/assets/aistudio/artwork_580_01_e728de78.jpg",
  "images/artwork_581_01.jpg": "/assets/aistudio/artwork_581_01_90aaf1a6.jpg",
  "images/artwork_582_01.jpg": "/assets/aistudio/artwork_582_01_bce3cc32.jpg",
  "images/artwork_583_01.jpg": "/assets/aistudio/artwork_583_01_bd19a1fe.jpg",
  "images/artwork_584_01.jpg": "/assets/aistudio/artwork_584_01_404e8b11.jpg",
  "images/artwork_585_01.jpg": "/assets/aistudio/artwork_585_01_0bd0014b.jpg",
  "images/artwork_586_01.jpg": "/assets/aistudio/artwork_586_01_fbc6bc43.jpg",
  "images/artwork_587_01.jpg": "/assets/aistudio/artwork_587_01_39c7f116.jpg",
  "images/artwork_588_01.jpg": "/assets/aistudio/artwork_588_01_1da8a7ca.jpg",
  "images/artwork_589_01.jpg": "/assets/aistudio/artwork_589_01_587004de.jpg",
  "images/artwork_590_01.jpg": "/assets/aistudio/artwork_590_01_c686f379.jpg",
  "images/artwork_591_01.jpg": "/assets/aistudio/artwork_591_01_26c494c2.jpg",
  "images/artwork_592_01.jpg": "/assets/aistudio/artwork_592_01_b799119e.jpg",
  "images/artwork_593_01.jpg": "/assets/aistudio/artwork_593_01_8ddf828b.jpg",
  "images/artwork_594_01.jpg": "/assets/aistudio/artwork_594_01_958546cc.jpg",
  "images/artwork_595_01.jpg": "/assets/aistudio/artwork_595_01_7c9b3b5a.jpg",
  "images/artwork_596_01.jpg": "/assets/aistudio/artwork_596_01_6fd713c1.jpg",
  "images/artwork_597_01.jpg": "/assets/aistudio/artwork_597_01_568cc45e.jpg",
  "images/artwork_598_01.jpg": "/assets/aistudio/artwork_598_01_42d674c3.jpg",
  "images/artwork_599_01.jpg": "/assets/aistudio/artwork_599_01_8837d13e.jpg",
  "images/artwork_600_01.jpg": "/assets/aistudio/artwork_600_01_27734c12.jpg",
  "images/artwork_601_01.jpg": "/assets/aistudio/artwork_601_01_2271eb93.jpg",
  "images/artwork_602_01.jpg": "/assets/aistudio/artwork_602_01_91db9bac.jpg",
  "images/artwork_603_01.jpg": "/assets/aistudio/artwork_603_01_f398336b.jpg",
  "images/artwork_604_01.jpg": "/assets/aistudio/artwork_604_01_247d071d.jpg",
  "images/artwork_605_01.jpg": "/assets/aistudio/artwork_605_01_8550409f.jpg",
  "images/artwork_606_01.jpg": "/assets/aistudio/artwork_606_01_9268dca4.jpg",
  "images/artwork_607_01.jpg": "/assets/aistudio/artwork_607_01_8f386b61.jpg",
  "images/artwork_608_01.jpg": "/assets/aistudio/artwork_608_01_8e5c7023.jpg",
  "images/artwork_609_01.jpg": "/assets/aistudio/artwork_609_01_84142d46.jpg",
  "images/artwork_610_01.jpg": "/assets/aistudio/artwork_610_01_9a655def.jpg",
  "images/artwork_611_01.jpg": "/assets/aistudio/artwork_611_01_1a31a25e.jpg",
  "images/artwork_612_01.jpg": "/assets/aistudio/artwork_612_01_66a29cd3.jpg",
  "images/artwork_613_01.jpg": "/assets/aistudio/artwork_613_01_06cef14a.jpg",
  "images/artwork_614_01.jpg": "/assets/aistudio/artwork_614_01_316c32f8.jpg",
  "images/artwork_615_01.jpg": "/assets/aistudio/artwork_615_01_4d2249e3.jpg",
  "images/artwork_616_01.jpg": "/assets/aistudio/artwork_616_01_5eee0fac.jpg",
  "images/artwork_617_01.jpg": "/assets/aistudio/artwork_617_01_1e3b27f9.jpg",
  "images/artwork_618_01.jpg": "/assets/aistudio/artwork_618_01_d396e8af.jpg",
  "images/artwork_619_01.jpg": "/assets/aistudio/artwork_619_01_f873b25b.jpg",
  "images/artwork_620_01.jpg": "/assets/aistudio/artwork_620_01_3f89438b.jpg",
  "images/artwork_621_01.jpg": "/assets/aistudio/artwork_621_01_99ad0abe.jpg",
  "images/artwork_622_01.jpg": "/assets/aistudio/artwork_622_01_a27f5e49.jpg",
  "images/artwork_623_01.jpg": "/assets/aistudio/artwork_623_01_8e6ef35c.jpg",
  "images/artwork_624_01.jpg": "/assets/aistudio/artwork_624_01_1b34113f.jpg",
  "images/artwork_625_01.jpg": "/assets/aistudio/artwork_625_01_326047c5.jpg",
  "images/artwork_626_01.jpg": "/assets/aistudio/artwork_626_01_3b65c4ab.jpg",
  "images/artwork_627_01.jpg": "/assets/aistudio/artwork_627_01_2876c16b.jpg",
  "images/artwork_628_01.jpg": "/assets/aistudio/artwork_628_01_cb9f922a.jpg",
  "images/artwork_629_01.jpg": "/assets/aistudio/artwork_629_01_a5d33d18.jpg",
  "images/artwork_630_01.jpg": "/assets/aistudio/artwork_630_01_0cbd8f83.jpg",
  "images/artwork_631_01.jpg": "/assets/aistudio/artwork_631_01_753e91ab.jpg",
  "images/artwork_632_01.jpg": "/assets/aistudio/artwork_632_01_a9de0d82.jpg",
  "images/artwork_633_01.jpg": "/assets/aistudio/artwork_633_01_b94ca56e.jpg",
  "images/artwork_634_01.jpg": "/assets/aistudio/artwork_634_01_58fc06f9.jpg",
  "images/artwork_635_01.jpg": "/assets/aistudio/artwork_635_01_269d208a.jpg",
  "images/artwork_636_01.jpg": "/assets/aistudio/artwork_636_01_3f90bcbc.jpg",
  "images/artwork_637_01.jpg": "/assets/aistudio/artwork_637_01_b8dfae8f.jpg",
  "images/artwork_638_01.jpg": "/assets/aistudio/artwork_638_01_8dd6b8b7.jpg",
  "images/artwork_639_01.jpg": "/assets/aistudio/artwork_639_01_8cb0f09f.jpg",
  "images/artwork_640_01.jpg": "/assets/aistudio/artwork_640_01_1252b052.jpg",
  "images/artwork_641_01.jpg": "/assets/aistudio/artwork_641_01_37d43c96.jpg",
  "images/artwork_642_01.jpg": "/assets/aistudio/artwork_642_01_197324c9.jpg",
  "images/artwork_643_01.jpg": "/assets/aistudio/artwork_643_01_6db9423c.jpg",
  "images/artwork_644_01.jpg": "/assets/aistudio/artwork_644_01_104296fe.jpg",
  "images/artwork_645_01.jpg": "/assets/aistudio/artwork_645_01_73d7826b.jpg",
  "images/artwork_646_01.jpg": "/assets/aistudio/artwork_646_01_fe64985e.jpg",
  "images/artwork_647_01.jpg": "/assets/aistudio/artwork_647_01_97d49015.jpg",
  "images/artwork_647_02.jpg": "/assets/aistudio/artwork_647_02_b70a52ba.jpg",
  "images/artwork_647_03.jpg": "/assets/aistudio/artwork_647_03_247e7671.jpg",
  "images/artwork_647_04.jpg": "/assets/aistudio/artwork_647_04_23766f27.jpg",
  "images/artwork_647_05.jpg": "/assets/aistudio/artwork_647_05_9d41a56b.jpg",
  "images/artwork_647_06.jpg": "/assets/aistudio/artwork_647_06_a2654efb.jpg",
  "images/artwork_648_01.jpg": "/assets/aistudio/artwork_648_01_2b445aec.jpg",
  "images/artwork_649_01.jpg": "/assets/aistudio/artwork_649_01_7920ec67.jpg",
  "images/artwork_650_01.jpg": "/assets/aistudio/artwork_650_01_2fa50203.jpg",
  "images/artwork_651_01.jpg": "/assets/aistudio/artwork_651_01_16800756.jpg",
  "images/artwork_652_01.jpg": "/assets/aistudio/artwork_652_01_4e415435.jpg",
  "images/artwork_652_02.jpg": "/assets/aistudio/artwork_652_02_db13eef6.jpg",
  "images/artwork_652_03.jpg": "/assets/aistudio/artwork_652_03_7526ddde.jpg",
  "images/artwork_652_04.jpg": "/assets/aistudio/artwork_652_04_17096b85.jpg",
  "images/artwork_653_01.jpg": "/assets/aistudio/artwork_653_01_44b07065.jpg",
  "images/artwork_654_01.jpg": "/assets/aistudio/artwork_654_01_019d164b.jpg",
  "images/artwork_655_01.jpg": "/assets/aistudio/artwork_655_01_41d71d2c.jpg",
  "images/artwork_656_01.jpg": "/assets/aistudio/artwork_656_01_090d5842.jpg",
  "images/artwork_657_01.jpg": "/assets/aistudio/artwork_657_01_d09193d1.jpg",
  "images/artwork_658_01.jpg": "/assets/aistudio/artwork_658_01_54e8b162.jpg",
  "images/artwork_659_01.jpg": "/assets/aistudio/artwork_659_01_2a3a0b55.jpg",
  "images/artwork_660_01.jpg": "/assets/aistudio/artwork_660_01_3ee3fc21.jpg",
  "images/artwork_661_01.jpg": "/assets/aistudio/artwork_661_01_392128a0.jpg",
  "images/artwork_662_01.jpg": "/assets/aistudio/artwork_662_01_791053e5.jpg",
  "images/artwork_663_01.jpg": "/assets/aistudio/artwork_663_01_ddf205df.jpg",
  "images/artwork_664_01.jpg": "/assets/aistudio/artwork_664_01_39a2e19a.jpg",
  "images/artwork_665_01.jpg": "/assets/aistudio/artwork_665_01_46601f54.jpg",
  "images/artwork_666_01.jpg": "/assets/aistudio/artwork_666_01_19804f26.jpg",
  "images/artwork_667_01.jpg": "/assets/aistudio/artwork_667_01_207f20fb.jpg",
  "images/artwork_668_01.jpg": "/assets/aistudio/artwork_668_01_7c7db037.jpg",
  "images/artwork_669_01.jpg": "/assets/aistudio/artwork_669_01_9aff6dac.jpg",
  "images/artwork_669_02.jpg": "/assets/aistudio/artwork_669_02_fb4aafca.jpg",
  "images/artwork_670_01.jpg": "/assets/aistudio/artwork_670_01_2d7829b2.jpg",
  "images/artwork_671_01.jpg": "/assets/aistudio/artwork_671_01_b7938939.jpg",
  "images/artwork_672_01.jpg": "/assets/aistudio/artwork_672_01_66dc1377.jpg",
  "images/artwork_673_01.jpg": "/assets/aistudio/artwork_673_01_353ec618.jpg",
  "images/artwork_674_01.jpg": "/assets/aistudio/artwork_674_01_9dca5f13.jpg",
  "images/artwork_674_02.jpg": "/assets/aistudio/artwork_674_02_7aede783.jpg",
  "images/artwork_675_01.jpg": "/assets/aistudio/artwork_675_01_24b218f2.jpg",
  "images/artwork_676_01.jpg": "/assets/aistudio/artwork_676_01_8f265826.jpg",
  "images/artwork_677_01.jpg": "/assets/aistudio/artwork_677_01_171aa851.jpg",
  "images/artwork_678_01.jpg": "/assets/aistudio/artwork_678_01_6095c534.jpg",
  "images/artwork_679_01.jpg": "/assets/aistudio/artwork_679_01_8240048a.jpg",
  "images/artwork_680_01.jpg": "/assets/aistudio/artwork_680_01_78412da2.jpg",
  "images/artwork_681_01.jpg": "/assets/aistudio/artwork_681_01_acdf8672.jpg",
  "images/artwork_682_01.jpg": "/assets/aistudio/artwork_682_01_1c905947.jpg",
  "images/artwork_683_01.jpg": "/assets/aistudio/artwork_683_01_433b9162.jpg",
  "images/artwork_684_01.jpg": "/assets/aistudio/artwork_684_01_59e6fb68.jpg",
  "images/artwork_685_01.jpg": "/assets/aistudio/artwork_685_01_fd87e2b8.jpg",
  "images/artwork_686_01.jpg": "/assets/aistudio/artwork_686_01_f198e0d3.jpg",
  "images/artwork_687_01.jpg": "/assets/aistudio/artwork_687_01_a1fa6a03.jpg",
  "images/artwork_688_01.jpg": "/assets/aistudio/artwork_688_01_d385e5e9.jpg",
  "images/artwork_689_01.jpg": "/assets/aistudio/artwork_689_01_29136656.jpg",
  "images/artwork_690_01.jpg": "/assets/aistudio/artwork_690_01_e1bc9008.jpg",
  "images/artwork_690_02.jpg": "/assets/aistudio/artwork_690_02_d51cac51.jpg",
  "images/artwork_691_01.jpg": "/assets/aistudio/artwork_691_01_cd1b3e3f.jpg",
  "images/artwork_692_01.jpg": "/assets/aistudio/artwork_692_01_635d7947.jpg",
  "images/artwork_692_02.jpg": "/assets/aistudio/artwork_692_02_c7fb14a0.jpg",
  "images/artwork_693_01.jpg": "/assets/aistudio/artwork_693_01_4225491f.jpg",
  "images/artwork_694_01.jpg": "/assets/aistudio/artwork_694_01_1ef396ff.jpg",
  "images/artwork_695_01.jpg": "/assets/aistudio/artwork_695_01_b446a85a.jpg",
  "images/artwork_696_01.jpg": "/assets/aistudio/artwork_696_01_034ffd19.jpg",
  "images/artwork_696_02.jpg": "/assets/aistudio/artwork_696_02_1abd78d6.jpg",
  "images/artwork_697_01.jpg": "/assets/aistudio/artwork_697_01_f312643a.jpg",
  "images/artwork_698_01.jpg": "/assets/aistudio/artwork_698_01_e875e766.jpg",
  "images/artwork_699_01.jpg": "/assets/aistudio/artwork_699_01_c6ca180d.jpg",
  "images/artwork_700_01.jpg": "/assets/aistudio/artwork_700_01_edc5895f.jpg",
  "images/artwork_701_01.jpg": "/assets/aistudio/artwork_701_01_c2c9c6cc.jpg",
  "images/artwork_701_02.jpg": "/assets/aistudio/artwork_701_02_c56f0422.jpg",
  "images/artwork_702_01.jpg": "/assets/aistudio/artwork_702_01_cf324e32.jpg",
  "images/artwork_703_01.jpg": "/assets/aistudio/artwork_703_01_f3f81a3a.jpg",
  "images/artwork_704_01.jpg": "/assets/aistudio/artwork_704_01_3d48fe65.jpg",
  "images/artwork_705_01.jpg": "/assets/aistudio/artwork_705_01_72bc1a32.jpg",
  "images/artwork_706_01.jpg": "/assets/aistudio/artwork_706_01_b2b4302b.jpg",
  "images/artwork_707_01.jpg": "/assets/aistudio/artwork_707_01_358063dd.jpg",
  "images/artwork_708_01.jpg": "/assets/aistudio/artwork_708_01_05699d64.jpg",
  "images/artwork_709_01.jpg": "/assets/aistudio/artwork_709_01_2f07a472.jpg",
  "images/artwork_710_01.jpg": "/assets/aistudio/artwork_710_01_8a207e47.jpg",
  "images/artwork_711_01.jpg": "/assets/aistudio/artwork_711_01_48e50af0.jpg",
  "images/artwork_712_01.jpg": "/assets/aistudio/artwork_712_01_faef3d79.jpg",
  "images/artwork_713_01.jpg": "/assets/aistudio/artwork_713_01_546d45ec.jpg",
  "images/artwork_714_01.jpg": "/assets/aistudio/artwork_714_01_54b14e34.jpg",
  "images/artwork_715_01.jpg": "/assets/aistudio/artwork_715_01_794c03f3.jpg",
  "images/artwork_716_01.jpg": "/assets/aistudio/artwork_716_01_6adb31d3.jpg",
  "images/artwork_717_01.jpg": "/assets/aistudio/artwork_717_01_3aa20c65.jpg",
  "images/artwork_718_01.jpg": "/assets/aistudio/artwork_718_01_f3cb07aa.jpg",
  "images/artwork_719_01.jpg": "/assets/aistudio/artwork_719_01_d6500460.jpg",
  "images/artwork_720_01.jpg": "/assets/aistudio/artwork_720_01_019bbbc8.jpg",
  "images/artwork_720_02.jpg": "/assets/aistudio/artwork_720_02_d192afaa.jpg",
  "images/artwork_720_03.jpg": "/assets/aistudio/artwork_720_03_5e6565cf.jpg",
  "images/artwork_720_04.jpg": "/assets/aistudio/artwork_720_04_66bc2ecc.jpg",
  "images/artwork_721_01.jpg": "/assets/aistudio/artwork_721_01_1695fc7e.jpg",
  "images/artwork_722_01.jpg": "/assets/aistudio/artwork_722_01_ccb704a0.jpg",
  "images/artwork_723_01.jpg": "/assets/aistudio/artwork_723_01_2bad5171.jpg",
  "images/artwork_724_01.jpg": "/assets/aistudio/artwork_724_01_316898b0.jpg",
  "images/artwork_725_01.jpg": "/assets/aistudio/artwork_725_01_1b9c07fb.jpg",
  "images/artwork_726_01.jpg": "/assets/aistudio/artwork_726_01_248384a6.jpg",
  "images/artwork_727_01.jpg": "/assets/aistudio/artwork_727_01_a0a183ce.jpg",
  "images/artwork_728_01.jpg": "/assets/aistudio/artwork_728_01_32d38a85.jpg",
  "images/artwork_729_01.jpg": "/assets/aistudio/artwork_729_01_a3f7e4a3.jpg",
  "images/artwork_730_01.jpg": "/assets/aistudio/artwork_730_01_afee2f46.jpg",
  "images/artwork_731_01.jpg": "/assets/aistudio/artwork_731_01_bc215f3f.jpg",
  "images/artwork_732_01.jpg": "/assets/aistudio/artwork_732_01_e9acb6a3.jpg",
  "images/artwork_733_01.jpg": "/assets/aistudio/artwork_733_01_63f42607.jpg",
  "images/artwork_734_01.jpg": "/assets/aistudio/artwork_734_01_26298076.jpg",
  "images/artwork_735_01.jpg": "/assets/aistudio/artwork_735_01_92619273.jpg",
  "images/artwork_736_01.jpg": "/assets/aistudio/artwork_736_01_3fb3cf5f.jpg",
  "images/artwork_737_01.jpg": "/assets/aistudio/artwork_737_01_d3d744a1.jpg",
  "images/artwork_737_02.jpg": "/assets/aistudio/artwork_737_02_fb04f289.jpg",
  "images/artwork_738_01.jpg": "/assets/aistudio/artwork_738_01_0e316a61.jpg",
  "images/artwork_739_01.jpg": "/assets/aistudio/artwork_739_01_50533dda.jpg",
  "images/artwork_740_01.jpg": "/assets/aistudio/artwork_740_01_9c0e9d52.jpg",
  "images/artwork_741_01.jpg": "/assets/aistudio/artwork_741_01_45cd9755.jpg",
  "images/artwork_742_01.jpg": "/assets/aistudio/artwork_742_01_07740b5b.jpg",
  "images/artwork_742_02.jpg": "/assets/aistudio/artwork_742_02_0bdd2519.jpg",
  "images/artwork_743_01.jpg": "/assets/aistudio/artwork_743_01_f841959a.jpg",
  "images/artwork_744_01.jpg": "/assets/aistudio/artwork_744_01_a5a70212.jpg",
  "images/artwork_745_01.jpg": "/assets/aistudio/artwork_745_01_319e7b48.jpg",
  "images/artwork_746_01.jpg": "/assets/aistudio/artwork_746_01_cff90299.jpg",
  "images/artwork_747_01.jpg": "/assets/aistudio/artwork_747_01_ce90806a.jpg",
  "images/artwork_748_01.jpg": "/assets/aistudio/artwork_748_01_9183036f.jpg",
  "images/artwork_749_01.jpg": "/assets/aistudio/artwork_749_01_d126dd93.jpg",
  "images/artwork_750_01.jpg": "/assets/aistudio/artwork_750_01_904d36c0.jpg",
  "images/artwork_751_01.jpg": "/assets/aistudio/artwork_751_01_d2dc5a26.jpg",
  "images/artwork_752_01.jpg": "/assets/aistudio/artwork_752_01_393ab37e.jpg",
  "images/artwork_753_01.jpg": "/assets/aistudio/artwork_753_01_896c9eec.jpg",
  "images/artwork_754_01.jpg": "/assets/aistudio/artwork_754_01_ebec3bbc.jpg",
  "images/artwork_755_01.jpg": "/assets/aistudio/artwork_755_01_cd4230d2.jpg",
  "images/artwork_755_02.jpg": "/assets/aistudio/artwork_755_02_1c0a4399.jpg",
  "images/artwork_755_03.jpg": "/assets/aistudio/artwork_755_03_d32e0daa.jpg",
  "images/artwork_755_04.jpg": "/assets/aistudio/artwork_755_04_b2747073.jpg",
  "images/artwork_755_05.jpg": "/assets/aistudio/artwork_755_05_a98a47c1.jpg",
  "images/artwork_756_01.jpg": "/assets/aistudio/artwork_756_01_ec0d3711.jpg",
  "images/artwork_757_01.jpg": "/assets/aistudio/artwork_757_01_4ede27ea.jpg",
  "images/artwork_758_01.jpg": "/assets/aistudio/artwork_758_01_ed1fe69c.jpg",
  "images/artwork_759_01.jpg": "/assets/aistudio/artwork_759_01_0205e0eb.jpg",
  "images/artwork_760_01.jpg": "/assets/aistudio/artwork_760_01_76e0991c.jpg",
  "images/artwork_761_01.jpg": "/assets/aistudio/artwork_761_01_7c207990.jpg",
  "images/artwork_762_01.jpg": "/assets/aistudio/artwork_762_01_a9d63077.jpg",
  "images/artwork_763_01.jpg": "/assets/aistudio/artwork_763_01_f6d84603.jpg",
  "images/artwork_764_01.jpg": "/assets/aistudio/artwork_764_01_526c0a92.jpg",
  "images/artwork_765_01.jpg": "/assets/aistudio/artwork_765_01_7ab4adf7.jpg",
  "images/artwork_766_01.jpg": "/assets/aistudio/artwork_766_01_e8fcde49.jpg",
  "images/artwork_767_01.jpg": "/assets/aistudio/artwork_767_01_b5e8ece6.jpg",
  "images/artwork_767_02.jpg": "/assets/aistudio/artwork_767_02_aff1b101.jpg",
  "images/artwork_768_01.jpg": "/assets/aistudio/artwork_768_01_3f496872.jpg",
  "images/artwork_769_01.jpg": "/assets/aistudio/artwork_769_01_406095d1.jpg",
  "images/artwork_770_01.jpg": "/assets/aistudio/artwork_770_01_1f7a3c6e.jpg",
  "images/artwork_771_01.jpg": "/assets/aistudio/artwork_771_01_9bb612d2.jpg",
  "images/artwork_772_01.jpg": "/assets/aistudio/artwork_772_01_2611d9ad.jpg",
  "images/artwork_773_01.jpg": "/assets/aistudio/artwork_773_01_ad9f62b3.jpg",
  "images/artwork_773_02.jpg": "/assets/aistudio/artwork_773_02_3eb01c56.jpg",
  "images/artwork_774_01.jpg": "/assets/aistudio/artwork_774_01_855739a6.jpg",
  "images/artwork_775_01.jpg": "/assets/aistudio/artwork_775_01_3745fe1b.jpg",
  "images/artwork_776_01.jpg": "/assets/aistudio/artwork_776_01_a15fb9fb.jpg",
  "images/artwork_777_01.jpg": "/assets/aistudio/artwork_777_01_43b215d9.jpg",
  "images/artwork_778_01.jpg": "/assets/aistudio/artwork_778_01_270cad4d.jpg",
  "images/artwork_779_01.jpg": "/assets/aistudio/artwork_779_01_41d754ca.jpg",
  "images/artwork_780_01.jpg": "/assets/aistudio/artwork_780_01_deaa5d5f.jpg",
  "images/artwork_781_01.jpg": "/assets/aistudio/artwork_781_01_709f5baa.jpg",
  "images/artwork_782_01.jpg": "/assets/aistudio/artwork_782_01_4f4b6e4e.jpg",
  "images/artwork_783_01.jpg": "/assets/aistudio/artwork_783_01_8c604cc0.jpg",
  "images/artwork_784_01.jpg": "/assets/aistudio/artwork_784_01_ec592eeb.jpg",
  "images/artwork_785_01.jpg": "/assets/aistudio/artwork_785_01_73079f3f.jpg",
  "images/artwork_786_01.jpg": "/assets/aistudio/artwork_786_01_a2fa2af5.jpg",
  "images/artwork_787_01.jpg": "/assets/aistudio/artwork_787_01_dcb9e84b.jpg",
  "images/artwork_788_01.jpg": "/assets/aistudio/artwork_788_01_d5723f5d.jpg",
  "images/artwork_789_01.jpg": "/assets/aistudio/artwork_789_01_81238bb2.jpg",
  "images/artwork_790_01.jpg": "/assets/aistudio/artwork_790_01_d27830a2.jpg"
};

export const RAW_SURVEY_ARTWORKS: RawSurveyArtwork[] = [
  {
    "arcgisGlobalId": "{0057964F-6DB2-4B32-A59A-A77739DBF859}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43884845800005,
    "longitude": 12.345054269000059,
    "properties": {
      "globalid": "{0057964F-6DB2-4B32-A59A-A77739DBF859}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/20 14:59:45+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 10:56:40+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS393"
    },
    "id": "0057964f-6db2-4b32-a59a-a77739dbf859",
    "images": [
      "images/artwork_001_01.jpg"
    ],
    "primaryImage": "images/artwork_001_01.jpg"
  },
  {
    "arcgisGlobalId": "{009841E0-8402-4B37-A91C-DDB23AD45BAD}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44716531300003,
    "longitude": 12.328936205000048,
    "properties": {
      "globalid": "{009841E0-8402-4B37-A91C-DDB23AD45BAD}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/01 15:17:27+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/01 15:17:27+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN163"
    },
    "id": "009841e0-8402-4b37-a91c-ddb23ad45bad",
    "images": [
      "images/artwork_002_01.jpg"
    ],
    "primaryImage": "images/artwork_002_01.jpg"
  },
  {
    "arcgisGlobalId": "{00B704C6-4DE2-48C3-9BD9-F9BEA8C6BCBF}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43504643000006,
    "longitude": 12.330620920000058,
    "properties": {
      "globalid": "{00B704C6-4DE2-48C3-9BD9-F9BEA8C6BCBF}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": "Many structures on building",
      "_3d_model_captured": null,
      "CreationDate": "2026/11/02 15:29:15+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:48:17+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": null
    },
    "id": "00b704c6-4de2-48c3-9bd9-f9bea8c6bcbf",
    "images": [
      "images/artwork_003_01.jpg"
    ],
    "primaryImage": "images/artwork_003_01.jpg"
  },
  {
    "arcgisGlobalId": "{025DD28E-62F1-48A8-BD48-65BC1C48D375}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.42611728000003,
    "longitude": 12.324204450000025,
    "properties": {
      "globalid": "{025DD28E-62F1-48A8-BD48-65BC1C48D375}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/05 12:46:11+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:47:59+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Guidecca",
      "monument_code": null
    },
    "id": "025dd28e-62f1-48a8-bd48-65bc1c48d375",
    "images": [
      "images/artwork_004_01.jpg",
      "images/artwork_004_02.jpg"
    ],
    "primaryImage": "images/artwork_004_01.jpg"
  },
  {
    "arcgisGlobalId": "{0297697F-4081-48FD-A21C-86A3DF460A59}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43919144600005,
    "longitude": 12.334625258000074,
    "properties": {
      "globalid": "{0297697F-4081-48FD-A21C-86A3DF460A59}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": "Partially obscured by pipe",
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:26:39+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:26:39+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Polo",
      "monument_code": "SP016"
    },
    "id": "0297697f-4081-48fd-a21c-86a3df460a59",
    "images": [
      "images/artwork_005_01.jpg"
    ],
    "primaryImage": "images/artwork_005_01.jpg"
  },
  {
    "arcgisGlobalId": "{02C36CE3-04DF-44A4-A5F0-F02E5117DD5D}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43513796000008,
    "longitude": 12.336185834000048,
    "properties": {
      "globalid": "{02C36CE3-04DF-44A4-A5F0-F02E5117DD5D}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 22:11:05+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:49:35+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": null
    },
    "id": "02c36ce3-04df-44a4-a5f0-f02e5117dd5d",
    "images": [
      "images/artwork_006_01.jpg"
    ],
    "primaryImage": "images/artwork_006_01.jpg"
  },
  {
    "arcgisGlobalId": "{02CAF441-15C1-473C-94AA-64A13D714084}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43634881200006,
    "longitude": 12.323441377000051,
    "properties": {
      "globalid": "{02CAF441-15C1-473C-94AA-64A13D714084}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 13:37:56+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/18 13:37:56+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Santa Croce",
      "monument_code": null
    },
    "id": "02caf441-15c1-473c-94aa-64a13d714084",
    "images": [
      "images/artwork_007_01.jpg"
    ],
    "primaryImage": "images/artwork_007_01.jpg"
  },
  {
    "arcgisGlobalId": "{02DB070F-94AC-4AF3-B159-ABC5B901237A}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43385533800006,
    "longitude": 12.343341157000054,
    "properties": {
      "globalid": "{02DB070F-94AC-4AF3-B159-ABC5B901237A}",
      "what_type_of_artwork_are_you_lo": "Monuments",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "Yes",
      "CreationDate": "2026/11/24 10:07:19+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/02 18:32:09+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "CS4155"
    },
    "id": "02db070f-94ac-4af3-b159-abc5b901237a",
    "images": [
      "images/artwork_008_01.jpg",
      "images/artwork_008_02.jpg",
      "images/artwork_008_03.jpg",
      "images/artwork_008_04.jpg"
    ],
    "primaryImage": "images/artwork_008_01.jpg"
  },
  {
    "arcgisGlobalId": "{02EC60C9-B6C3-406D-8F67-9494D9EA0C33}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43362250000007,
    "longitude": 12.317072150000058,
    "properties": {
      "globalid": "{02EC60C9-B6C3-406D-8F67-9494D9EA0C33}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/10/27 16:34:43+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 11:30:29+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD207"
    },
    "id": "02ec60c9-b6c3-406d-8f67-9494d9ea0c33",
    "images": [
      "images/artwork_009_01.jpg"
    ],
    "primaryImage": "images/artwork_009_01.jpg"
  },
  {
    "arcgisGlobalId": "{0316FF53-823E-4EE3-ABB9-1FA75A61FC8E}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43955876200005,
    "longitude": 12.341203568000026,
    "properties": {
      "globalid": "{0316FF53-823E-4EE3-ABB9-1FA75A61FC8E}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/20 14:34:56+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/20 14:34:56+00",
      "Editor": "v26b.MONU_serendpt",
      "region": null,
      "monument_code": null
    },
    "id": "0316ff53-823e-4ee3-abb9-1fa75a61fc8e",
    "images": [
      "images/artwork_010_01.jpg"
    ],
    "primaryImage": "images/artwork_010_01.jpg"
  },
  {
    "arcgisGlobalId": "{03574FD6-11F9-45AA-AF22-D3D185D069ED}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.45202457000005,
    "longitude": 12.350284700000032,
    "properties": {
      "globalid": "{03574FD6-11F9-45AA-AF22-D3D185D069ED}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": "multiple along wall",
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/03 17:22:51+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:25:31+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Murano",
      "monument_code": null
    },
    "id": "03574fd6-11f9-45aa-af22-d3d185d069ed",
    "images": [
      "images/artwork_011_01.jpg"
    ],
    "primaryImage": "images/artwork_011_01.jpg"
  },
  {
    "arcgisGlobalId": "{03639DC4-35F7-4485-97F1-C75E570D1D6B}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43424959300006,
    "longitude": 12.359119888000066,
    "properties": {
      "globalid": "{03639DC4-35F7-4485-97F1-C75E570D1D6B}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 20:34:36+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 14:26:01+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS007A"
    },
    "id": "03639dc4-35f7-4485-97f1-c75e570d1d6b",
    "images": [
      "images/artwork_012_01.jpg"
    ],
    "primaryImage": "images/artwork_012_01.jpg"
  },
  {
    "arcgisGlobalId": "{03A15660-F321-41D1-B392-5AFF98E79CEB}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43748100000005,
    "longitude": 12.33314475000003,
    "properties": {
      "globalid": "{03A15660-F321-41D1-B392-5AFF98E79CEB}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/11 13:42:15+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 16:01:25+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": "SP108"
    },
    "id": "03a15660-f321-41d1-b392-5aff98e79ceb",
    "images": [
      "images/artwork_013_01.jpg"
    ],
    "primaryImage": "images/artwork_013_01.jpg"
  },
  {
    "arcgisGlobalId": "{041E06A9-751B-42F3-954A-84E35AF44178}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43801304300007,
    "longitude": 12.337347692000037,
    "properties": {
      "globalid": "{041E06A9-751B-42F3-954A-84E35AF44178}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/02 14:55:26+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/02 14:55:26+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM391"
    },
    "id": "041e06a9-751b-42f3-954a-84e35af44178",
    "images": [
      "images/artwork_014_01.jpg"
    ],
    "primaryImage": "images/artwork_014_01.jpg"
  },
  {
    "arcgisGlobalId": "{04B083E4-6A1F-4ACB-B2DA-3A237D52D82D}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43643208000003,
    "longitude": 12.342344206000064,
    "properties": {
      "globalid": "{04B083E4-6A1F-4ACB-B2DA-3A237D52D82D}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/20 15:00:49+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 11:06:10+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS281"
    },
    "id": "04b083e4-6a1f-4acb-b2da-3a237d52d82d",
    "images": [
      "images/artwork_015_01.jpg"
    ],
    "primaryImage": "images/artwork_015_01.jpg"
  },
  {
    "arcgisGlobalId": "{054C8F19-8A3C-4B1D-A26E-8ECC52599B05}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43517749200004,
    "longitude": 12.34064759000006,
    "properties": {
      "globalid": "{054C8F19-8A3C-4B1D-A26E-8ECC52599B05}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 22:09:52+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 13:24:17+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS251B"
    },
    "id": "054c8f19-8a3c-4b1d-a26e-8ecc52599b05",
    "images": [
      "images/artwork_016_01.jpg"
    ],
    "primaryImage": "images/artwork_016_01.jpg"
  },
  {
    "arcgisGlobalId": "{0588725F-6DAB-4EB1-8B3E-897949265973}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43062449100006,
    "longitude": 12.330112120000024,
    "properties": {
      "globalid": "{0588725F-6DAB-4EB1-8B3E-897949265973}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 16:04:19+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 16:04:19+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD078"
    },
    "id": "0588725f-6dab-4eb1-8b3e-897949265973",
    "images": [
      "images/artwork_017_01.jpg"
    ],
    "primaryImage": "images/artwork_017_01.jpg"
  },
  {
    "arcgisGlobalId": "{060ED65F-A18A-4409-B6D0-02CCD8DFDB2D}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43716130300004,
    "longitude": 12.329268185000046,
    "properties": {
      "globalid": "{060ED65F-A18A-4409-B6D0-02CCD8DFDB2D}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:25:47+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:25:47+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Polo",
      "monument_code": "SP226"
    },
    "id": "060ed65f-a18a-4409-b6d0-02ccd8dfdb2d",
    "images": [
      "images/artwork_018_01.jpg"
    ],
    "primaryImage": "images/artwork_018_01.jpg"
  },
  {
    "arcgisGlobalId": "{06847BDA-E95D-471B-99AE-DCF82EF330CC}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44382315000007,
    "longitude": 12.330032810000034,
    "properties": {
      "globalid": "{06847BDA-E95D-471B-99AE-DCF82EF330CC}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:45:45+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 13:00:51+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN106"
    },
    "id": "06847bda-e95d-471b-99ae-dcf82ef330cc",
    "images": [
      "images/artwork_019_01.jpg"
    ],
    "primaryImage": "images/artwork_019_01.jpg"
  },
  {
    "arcgisGlobalId": "{06A4D4AC-6752-48B3-8A1E-9B6FEA54D768}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44322345000006,
    "longitude": 12.338769568000032,
    "properties": {
      "globalid": "{06A4D4AC-6752-48B3-8A1E-9B6FEA54D768}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/01 15:17:08+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/01 15:17:08+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN326"
    },
    "id": "06a4d4ac-6752-48b3-8a1e-9b6fea54d768",
    "images": [
      "images/artwork_020_01.jpg"
    ],
    "primaryImage": "images/artwork_020_01.jpg"
  },
  {
    "arcgisGlobalId": "{06A56705-EC23-473A-836C-F4ABF834A2B0}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43692854300008,
    "longitude": 12.319624650000037,
    "properties": {
      "globalid": "{06A56705-EC23-473A-836C-F4ABF834A2B0}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 11:03:33+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 14:16:05+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Santa Croce",
      "monument_code": "SC047"
    },
    "id": "06a56705-ec23-473a-836c-f4abf834a2b0",
    "images": [
      "images/artwork_021_01.jpg"
    ],
    "primaryImage": "images/artwork_021_01.jpg"
  },
  {
    "arcgisGlobalId": "{06DF9DDD-43C9-4D19-99C5-56E685200A41}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43344033100004,
    "longitude": 12.33977187000005,
    "properties": {
      "globalid": "{06DF9DDD-43C9-4D19-99C5-56E685200A41}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": "huge wall",
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 22:09:20+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:40:27+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": null
    },
    "id": "06df9ddd-43c9-4d19-99c5-56e685200a41",
    "images": [
      "images/artwork_022_01.jpg"
    ],
    "primaryImage": "images/artwork_022_01.jpg"
  },
  {
    "arcgisGlobalId": "{071A776B-CF05-470A-8A3D-D237CC032726}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43788517400003,
    "longitude": 12.332443624000064,
    "properties": {
      "globalid": "{071A776B-CF05-470A-8A3D-D237CC032726}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:26:18+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 20:52:43+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": "SP120D"
    },
    "id": "071a776b-cf05-470a-8a3d-d237cc032726",
    "images": [
      "images/artwork_023_01.jpg"
    ],
    "primaryImage": "images/artwork_023_01.jpg"
  },
  {
    "arcgisGlobalId": "{07248D05-C70C-404E-A0D7-12629F263597}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44018588500006,
    "longitude": 12.327163150000047,
    "properties": {
      "globalid": "{07248D05-C70C-404E-A0D7-12629F263597}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:27:10+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:27:10+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Santa Croce",
      "monument_code": "SC123"
    },
    "id": "07248d05-c70c-404e-a0d7-12629f263597",
    "images": [
      "images/artwork_024_01.jpg"
    ],
    "primaryImage": "images/artwork_024_01.jpg"
  },
  {
    "arcgisGlobalId": "{078FDE6B-DFAB-4990-AEF2-11BC1B62B853}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43894992000003,
    "longitude": 12.334237040000062,
    "properties": {
      "globalid": "{078FDE6B-DFAB-4990-AEF2-11BC1B62B853}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/11 13:42:37+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 14:12:29+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": "SP052"
    },
    "id": "078fde6b-dfab-4990-aef2-11bc1b62b853",
    "images": [
      "images/artwork_025_01.jpg"
    ],
    "primaryImage": "images/artwork_025_01.jpg"
  },
  {
    "arcgisGlobalId": "{07A9A50A-C19F-4FF6-BFD2-085C865F82CB}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.438380635000044,
    "longitude": 12.323129945000062,
    "properties": {
      "globalid": "{07A9A50A-C19F-4FF6-BFD2-085C865F82CB}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/29 15:42:51+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 15:42:51+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Santa Croce",
      "monument_code": "SC056D"
    },
    "id": "07a9a50a-c19f-4ff6-bfd2-085c865f82cb",
    "images": [
      "images/artwork_026_01.jpg"
    ],
    "primaryImage": "images/artwork_026_01.jpg"
  },
  {
    "arcgisGlobalId": "{07CD26D7-A196-463A-B415-0C5E108D6B69}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44491591700006,
    "longitude": 12.322048971000072,
    "properties": {
      "globalid": "{07CD26D7-A196-463A-B415-0C5E108D6B69}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/18 11:04:38+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/18 11:04:38+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Cannaregio",
      "monument_code": null
    },
    "id": "07cd26d7-a196-463a-b415-0c5e108d6b69",
    "images": [
      "images/artwork_027_01.jpg"
    ],
    "primaryImage": "images/artwork_027_01.jpg"
  },
  {
    "arcgisGlobalId": "{08124E77-B778-46EC-985A-24F83F074482}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43767445900005,
    "longitude": 12.32652121700005,
    "properties": {
      "globalid": "{08124E77-B778-46EC-985A-24F83F074482}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/12 14:17:49+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 20:01:06+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": null
    },
    "id": "08124e77-b778-46ec-985a-24f83f074482",
    "images": [
      "images/artwork_028_01.jpg",
      "images/artwork_028_02.jpg",
      "images/artwork_028_03.jpg"
    ],
    "primaryImage": "images/artwork_028_01.jpg"
  },
  {
    "arcgisGlobalId": "{0877D3E2-E85B-4CC0-A0C9-F0CBFB695CE1}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43690574800007,
    "longitude": 12.336341084000026,
    "properties": {
      "globalid": "{0877D3E2-E85B-4CC0-A0C9-F0CBFB695CE1}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": "change with digital camera",
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 22:10:07+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:42:15+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": null
    },
    "id": "0877d3e2-e85b-4cc0-a0c9-f0cbfb695ce1",
    "images": [
      "images/artwork_029_01.jpg"
    ],
    "primaryImage": "images/artwork_029_01.jpg"
  },
  {
    "arcgisGlobalId": "{090FED08-0968-4C4C-9535-FA51E67E525B}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43116438700008,
    "longitude": 12.322929455000065,
    "properties": {
      "globalid": "{090FED08-0968-4C4C-9535-FA51E67E525B}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:33:35+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:33:35+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD165"
    },
    "id": "090fed08-0968-4c4c-9535-fa51e67e525b",
    "images": [
      "images/artwork_030_01.jpg"
    ],
    "primaryImage": "images/artwork_030_01.jpg"
  },
  {
    "arcgisGlobalId": "{09153F77-C63E-4B6B-B2A5-C9A201C4E1AB}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.435614033000036,
    "longitude": 12.324140550000038,
    "properties": {
      "globalid": "{09153F77-C63E-4B6B-B2A5-C9A201C4E1AB}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 13:39:38+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/18 13:39:38+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Santa Croce",
      "monument_code": null
    },
    "id": "09153f77-c63e-4b6b-b2a5-c9a201c4e1ab",
    "images": [
      "images/artwork_031_01.jpg",
      "images/artwork_031_02.jpg",
      "images/artwork_031_03.jpg",
      "images/artwork_031_04.jpg"
    ],
    "primaryImage": "images/artwork_031_01.jpg"
  },
  {
    "arcgisGlobalId": "{096E4FE9-B890-452A-8730-0B1720739255}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.48523327500004,
    "longitude": 12.408745709000073,
    "properties": {
      "globalid": "{096E4FE9-B890-452A-8730-0B1720739255}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/17 15:23:46+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:32:28+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Mazzorbo",
      "monument_code": null
    },
    "id": "096e4fe9-b890-452a-8730-0b1720739255",
    "images": [
      "images/artwork_032_01.jpg",
      "images/artwork_032_02.jpg"
    ],
    "primaryImage": "images/artwork_032_01.jpg"
  },
  {
    "arcgisGlobalId": "{09A9384C-CBB0-46A4-BA89-BD66133989F6}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43800203500007,
    "longitude": 12.320062346000043,
    "properties": {
      "globalid": "{09A9384C-CBB0-46A4-BA89-BD66133989F6}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 13:34:00+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/18 13:34:00+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Santa Croce",
      "monument_code": null
    },
    "id": "09a9384c-cbb0-46a4-ba89-bd66133989f6",
    "images": [
      "images/artwork_033_01.jpg"
    ],
    "primaryImage": "images/artwork_033_01.jpg"
  },
  {
    "arcgisGlobalId": "{0A4D2AA8-2485-44EC-B08B-D623D528ED2A}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43470035000007,
    "longitude": 12.34997923000003,
    "properties": {
      "globalid": "{0A4D2AA8-2485-44EC-B08B-D623D528ED2A}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": "Check over",
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 17:41:16+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 18:30:47+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": null
    },
    "id": "0a4d2aa8-2485-44ec-b08b-d623d528ed2a",
    "images": [
      "images/artwork_034_01.jpg",
      "images/artwork_034_02.jpg",
      "images/artwork_034_03.jpg",
      "images/artwork_034_04.jpg",
      "images/artwork_034_05.jpg",
      "images/artwork_034_06.jpg",
      "images/artwork_034_07.jpg",
      "images/artwork_034_08.jpg",
      "images/artwork_034_09.jpg"
    ],
    "primaryImage": "images/artwork_034_01.jpg"
  },
  {
    "arcgisGlobalId": "{0A5B334B-63A4-4026-A998-22BC2060538E}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.434366200000056,
    "longitude": 12.328232810000031,
    "properties": {
      "globalid": "{0A5B334B-63A4-4026-A998-22BC2060538E}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 15:28:26+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:48:06+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": null
    },
    "id": "0a5b334b-63a4-4026-a998-22bc2060538e",
    "images": [
      "images/artwork_035_01.jpg"
    ],
    "primaryImage": "images/artwork_035_01.jpg"
  },
  {
    "arcgisGlobalId": "{0A8BFAB6-80DB-43A4-9142-69B2799F3DFF}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44147840100004,
    "longitude": 12.327913527000021,
    "properties": {
      "globalid": "{0A8BFAB6-80DB-43A4-9142-69B2799F3DFF}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:27:09+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:27:09+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Santa Croce",
      "monument_code": "SC139"
    },
    "id": "0a8bfab6-80db-43a4-9142-69b2799f3dff",
    "images": [
      "images/artwork_036_01.jpg"
    ],
    "primaryImage": "images/artwork_036_01.jpg"
  },
  {
    "arcgisGlobalId": "{0BFD96AA-E7C4-4B0C-BB83-9F0613E53BDC}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43540584100003,
    "longitude": 12.325122315000044,
    "properties": {
      "globalid": "{0BFD96AA-E7C4-4B0C-BB83-9F0613E53BDC}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/12 14:17:07+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 20:10:17+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": "DD340"
    },
    "id": "0bfd96aa-e7c4-4b0c-bb83-9f0613e53bdc",
    "images": [
      "images/artwork_037_01.jpg"
    ],
    "primaryImage": "images/artwork_037_01.jpg"
  },
  {
    "arcgisGlobalId": "{0C0E6161-94A7-4B4A-814F-DE92372F07DF}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43416099900003,
    "longitude": 12.339510321000034,
    "properties": {
      "globalid": "{0C0E6161-94A7-4B4A-814F-DE92372F07DF}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": "whole wall",
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 22:09:35+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:40:49+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": null
    },
    "id": "0c0e6161-94a7-4b4a-814f-de92372f07df",
    "images": [
      "images/artwork_038_01.jpg"
    ],
    "primaryImage": "images/artwork_038_01.jpg"
  },
  {
    "arcgisGlobalId": "{0C2FB14A-948D-4DA3-A982-DD7A1964137A}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.45327073200008,
    "longitude": 12.353484318000028,
    "properties": {
      "globalid": "{0C2FB14A-948D-4DA3-A982-DD7A1964137A}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": "Might be a church",
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/03 17:22:52+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:22:57+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Murano",
      "monument_code": null
    },
    "id": "0c2fb14a-948d-4da3-a982-dd7a1964137a",
    "images": [
      "images/artwork_039_01.jpg"
    ],
    "primaryImage": "images/artwork_039_01.jpg"
  },
  {
    "arcgisGlobalId": "{0D09E652-B842-4134-986A-3EED75FEAD88}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.429778397000064,
    "longitude": 12.330624294000074,
    "properties": {
      "globalid": "{0D09E652-B842-4134-986A-3EED75FEAD88}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:32:55+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:32:55+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD053"
    },
    "id": "0d09e652-b842-4134-986a-3eed75fead88",
    "images": [
      "images/artwork_040_01.jpg"
    ],
    "primaryImage": "images/artwork_040_01.jpg"
  },
  {
    "arcgisGlobalId": "{0D4F17BD-40B2-4C59-B49F-940CE767E879}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43380712000004,
    "longitude": 12.33079353000005,
    "properties": {
      "globalid": "{0D4F17BD-40B2-4C59-B49F-940CE767E879}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 15:26:02+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 12:59:40+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM215"
    },
    "id": "0d4f17bd-40b2-4c59-b49f-940ce767e879",
    "images": [
      "images/artwork_041_01.jpg"
    ],
    "primaryImage": "images/artwork_041_01.jpg"
  },
  {
    "arcgisGlobalId": "{0D53C7F9-34E8-424F-8448-043ECDEAAAB9}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44583171100004,
    "longitude": 12.323556706000034,
    "properties": {
      "globalid": "{0D53C7F9-34E8-424F-8448-043ECDEAAAB9}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/01 15:17:45+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/01 15:17:45+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN034"
    },
    "id": "0d53c7f9-34e8-424f-8448-043ecdeaaab9",
    "images": [
      "images/artwork_042_01.jpg"
    ],
    "primaryImage": "images/artwork_042_01.jpg"
  },
  {
    "arcgisGlobalId": "{0DF150A3-9C48-4DBB-AF97-7134A76FE80E}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43267537600008,
    "longitude": 12.352307120000035,
    "properties": {
      "globalid": "{0DF150A3-9C48-4DBB-AF97-7134A76FE80E}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 20:34:43+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 09:49:52+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS096"
    },
    "id": "0df150a3-9c48-4dbb-af97-7134a76fe80e",
    "images": [
      "images/artwork_043_01.jpg"
    ],
    "primaryImage": "images/artwork_043_01.jpg"
  },
  {
    "arcgisGlobalId": "{0E66EECD-CAA5-451A-AD94-0A49C686B9F2}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.437053355000046,
    "longitude": 12.32971550700006,
    "properties": {
      "globalid": "{0E66EECD-CAA5-451A-AD94-0A49C686B9F2}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:25:53+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:25:53+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Polo",
      "monument_code": "SP229"
    },
    "id": "0e66eecd-caa5-451a-ad94-0a49c686b9f2",
    "images": [
      "images/artwork_044_01.jpg"
    ],
    "primaryImage": "images/artwork_044_01.jpg"
  },
  {
    "arcgisGlobalId": "{0FA6AD96-9C55-4441-86F1-C5634D1D10C3}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43662761500008,
    "longitude": 12.334031870000047,
    "properties": {
      "globalid": "{0FA6AD96-9C55-4441-86F1-C5634D1D10C3}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/02 17:33:00+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/02 17:33:00+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM277B"
    },
    "id": "0fa6ad96-9c55-4441-86f1-c5634d1d10c3",
    "images": [
      "images/artwork_045_01.jpg"
    ],
    "primaryImage": "images/artwork_045_01.jpg"
  },
  {
    "arcgisGlobalId": "{0FB88829-3B09-4FEA-BC1E-0E985EF774A5}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44041423600004,
    "longitude": 12.33684601300007,
    "properties": {
      "globalid": "{0FB88829-3B09-4FEA-BC1E-0E985EF774A5}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:45:27+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 14:33:01+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN282"
    },
    "id": "0fb88829-3b09-4fea-bc1e-0e985ef774a5",
    "images": [
      "images/artwork_046_01.jpg"
    ],
    "primaryImage": "images/artwork_046_01.jpg"
  },
  {
    "arcgisGlobalId": "{0FD06CA2-71BA-4414-8D8F-33E7FA7CDFF8}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43612164100006,
    "longitude": 12.32723320100007,
    "properties": {
      "globalid": "{0FD06CA2-71BA-4414-8D8F-33E7FA7CDFF8}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/11 13:00:31+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:58:12+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": null
    },
    "id": "0fd06ca2-71ba-4414-8d8f-33e7fa7cdff8",
    "images": [
      "images/artwork_047_01.jpg"
    ],
    "primaryImage": "images/artwork_047_01.jpg"
  },
  {
    "arcgisGlobalId": "{0FDF87B7-8538-4278-8D72-DF6564103298}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44265505000004,
    "longitude": 12.338386520000029,
    "properties": {
      "globalid": "{0FDF87B7-8538-4278-8D72-DF6564103298}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:45:54+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 14:20:24+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN324"
    },
    "id": "0fdf87b7-8538-4278-8d72-df6564103298",
    "images": [
      "images/artwork_048_01.jpg"
    ],
    "primaryImage": "images/artwork_048_01.jpg"
  },
  {
    "arcgisGlobalId": "{1002C0A5-A770-4754-996D-160C6265E183}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43655169400006,
    "longitude": 12.316884498000036,
    "properties": {
      "globalid": "{1002C0A5-A770-4754-996D-160C6265E183}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 13:31:18+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/18 13:31:18+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Santa Croce",
      "monument_code": null
    },
    "id": "1002c0a5-a770-4754-996d-160c6265e183",
    "images": [
      "images/artwork_049_01.jpg"
    ],
    "primaryImage": "images/artwork_049_01.jpg"
  },
  {
    "arcgisGlobalId": "{100DA79B-FF4F-458F-BEDC-2B81F6A0B4BE}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.440850700000055,
    "longitude": 12.324514500000078,
    "properties": {
      "globalid": "{100DA79B-FF4F-458F-BEDC-2B81F6A0B4BE}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/02 16:12:51+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/02 16:12:51+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Santa Croce",
      "monument_code": "SC085"
    },
    "id": "100da79b-ff4f-458f-bedc-2b81f6a0b4be",
    "images": [
      "images/artwork_050_01.jpg"
    ],
    "primaryImage": "images/artwork_050_01.jpg"
  },
  {
    "arcgisGlobalId": "{1031DBF3-8E16-4C8F-AE45-A6FB3F317F22}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43832943600006,
    "longitude": 12.325979095000037,
    "properties": {
      "globalid": "{1031DBF3-8E16-4C8F-AE45-A6FB3F317F22}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:27:23+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:27:23+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Polo",
      "monument_code": "SP271"
    },
    "id": "1031dbf3-8e16-4c8f-ae45-a6fb3f317f22",
    "images": [
      "images/artwork_051_01.jpg"
    ],
    "primaryImage": "images/artwork_051_01.jpg"
  },
  {
    "arcgisGlobalId": "{10C9792D-419A-4CF3-BD97-0245F5720D47}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.26670673000007,
    "longitude": 12.30016850000004,
    "properties": {
      "globalid": "{10C9792D-419A-4CF3-BD97-0245F5720D47}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 16:57:44+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 17:04:31+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Pellestrina",
      "monument_code": "LA145"
    },
    "id": "10c9792d-419a-4cf3-bd97-0245f5720d47",
    "images": [
      "images/artwork_052_01.jpg"
    ],
    "primaryImage": "images/artwork_052_01.jpg"
  },
  {
    "arcgisGlobalId": "{10F7F55A-11AE-46E4-B9B9-069B8FE487A1}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43552142300007,
    "longitude": 12.325797648000048,
    "properties": {
      "globalid": "{10F7F55A-11AE-46E4-B9B9-069B8FE487A1}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/12 14:17:10+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 20:00:21+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": null
    },
    "id": "10f7f55a-11ae-46e4-b9b9-069b8fe487a1",
    "images": [
      "images/artwork_053_01.jpg"
    ],
    "primaryImage": "images/artwork_053_01.jpg"
  },
  {
    "arcgisGlobalId": "{11145D7C-76D3-4E52-8165-E32EB453D15B}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43770219100003,
    "longitude": 12.319845783000062,
    "properties": {
      "globalid": "{11145D7C-76D3-4E52-8165-E32EB453D15B}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/18 11:03:53+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/18 11:03:53+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Santa Croce",
      "monument_code": null
    },
    "id": "11145d7c-76d3-4e52-8165-e32eb453d15b",
    "images": [
      "images/artwork_054_01.jpg"
    ],
    "primaryImage": "images/artwork_054_01.jpg"
  },
  {
    "arcgisGlobalId": "{11181451-D985-4683-9AB5-98E530EA3F83}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.434787620000066,
    "longitude": 12.348791260000041,
    "properties": {
      "globalid": "{11181451-D985-4683-9AB5-98E530EA3F83}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 17:41:21+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/18 17:41:21+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Castello",
      "monument_code": null
    },
    "id": "11181451-d985-4683-9ab5-98e530ea3f83",
    "images": [
      "images/artwork_055_01.jpg"
    ],
    "primaryImage": "images/artwork_055_01.jpg"
  },
  {
    "arcgisGlobalId": "{11598798-62CD-44B9-8950-2083045EE5EF}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.42490479000003,
    "longitude": 12.325283800000022,
    "properties": {
      "globalid": "{11598798-62CD-44B9-8950-2083045EE5EF}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/05 12:46:09+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:47:53+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Guidecca",
      "monument_code": null
    },
    "id": "11598798-62cd-44b9-8950-2083045ee5ef",
    "images": [
      "images/artwork_056_01.jpg"
    ],
    "primaryImage": "images/artwork_056_01.jpg"
  },
  {
    "arcgisGlobalId": "{1261FDE9-7DE0-49D2-9B97-70DDF567A4F7}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43042373000003,
    "longitude": 12.356877820000022,
    "properties": {
      "globalid": "{1261FDE9-7DE0-49D2-9B97-70DDF567A4F7}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/11 13:41:48+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:52:36+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": null
    },
    "id": "1261fde9-7de0-49d2-9b97-70ddf567a4f7",
    "images": [
      "images/artwork_057_01.jpg"
    ],
    "primaryImage": "images/artwork_057_01.jpg"
  },
  {
    "arcgisGlobalId": "{12819E25-038F-4000-BEB8-182C797D112B}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.42743713500005,
    "longitude": 12.36519037100004,
    "properties": {
      "globalid": "{12819E25-038F-4000-BEB8-182C797D112B}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/02 17:25:28+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/02 17:25:28+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Castello",
      "monument_code": "CS411"
    },
    "id": "12819e25-038f-4000-beb8-182c797d112b",
    "images": [
      "images/artwork_058_01.jpg"
    ],
    "primaryImage": "images/artwork_058_01.jpg"
  },
  {
    "arcgisGlobalId": "{12D0BD40-ACB9-4BEB-BA5C-D54C01124542}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.438467900000035,
    "longitude": 12.334870040000055,
    "properties": {
      "globalid": "{12D0BD40-ACB9-4BEB-BA5C-D54C01124542}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/11 13:42:25+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:55:27+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": null
    },
    "id": "12d0bd40-acb9-4beb-ba5c-d54c01124542",
    "images": [
      "images/artwork_059_01.jpg"
    ],
    "primaryImage": "images/artwork_059_01.jpg"
  },
  {
    "arcgisGlobalId": "{137FC471-48EF-4094-A85E-BD80C3E1F6E4}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43121917900004,
    "longitude": 12.322761644000025,
    "properties": {
      "globalid": "{137FC471-48EF-4094-A85E-BD80C3E1F6E4}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:33:39+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:33:39+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD164"
    },
    "id": "137fc471-48ef-4094-a85e-bd80c3e1f6e4",
    "images": [
      "images/artwork_060_01.jpg"
    ],
    "primaryImage": "images/artwork_060_01.jpg"
  },
  {
    "arcgisGlobalId": "{13B7CC16-59AD-4481-83C4-4960BDFD801E}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.437122945000056,
    "longitude": 12.343092229000035,
    "properties": {
      "globalid": "{13B7CC16-59AD-4481-83C4-4960BDFD801E}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/20 15:00:43+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 11:06:45+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS292"
    },
    "id": "13b7cc16-59ad-4481-83c4-4960bdfd801e",
    "images": [
      "images/artwork_061_01.jpg"
    ],
    "primaryImage": "images/artwork_061_01.jpg"
  },
  {
    "arcgisGlobalId": "{14278A75-6453-420F-BE56-AD498E08A646}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43435004500003,
    "longitude": 12.335239362000038,
    "properties": {
      "globalid": "{14278A75-6453-420F-BE56-AD498E08A646}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/02 17:33:18+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/02 17:33:18+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM096C"
    },
    "id": "14278a75-6453-420f-be56-ad498e08a646",
    "images": [
      "images/artwork_062_01.jpg"
    ],
    "primaryImage": "images/artwork_062_01.jpg"
  },
  {
    "arcgisGlobalId": "{1499C6BD-158E-4629-AE81-A46584F09C1D}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43359395700003,
    "longitude": 12.32061473500005,
    "properties": {
      "globalid": "{1499C6BD-158E-4629-AE81-A46584F09C1D}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 16:04:42+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 16:04:42+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD230A"
    },
    "id": "1499c6bd-158e-4629-ae81-a46584f09c1d",
    "images": [
      "images/artwork_063_01.jpg"
    ],
    "primaryImage": "images/artwork_063_01.jpg"
  },
  {
    "arcgisGlobalId": "{14B5E344-3C9E-424C-99F7-F598A1783966}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43766640200005,
    "longitude": 12.326596621000022,
    "properties": {
      "globalid": "{14B5E344-3C9E-424C-99F7-F598A1783966}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:27:28+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:27:28+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Polo",
      "monument_code": "SP287_1"
    },
    "id": "14b5e344-3c9e-424c-99f7-f598a1783966",
    "images": [
      "images/artwork_064_01.jpg"
    ],
    "primaryImage": "images/artwork_064_01.jpg"
  },
  {
    "arcgisGlobalId": "{1576C170-B138-49DF-99FB-E106093908BA}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.425222631000054,
    "longitude": 12.333739523000077,
    "properties": {
      "globalid": "{1576C170-B138-49DF-99FB-E106093908BA}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/05 10:37:37+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:46:12+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Guidecca",
      "monument_code": null
    },
    "id": "1576c170-b138-49df-99fb-e106093908ba",
    "images": [
      "images/artwork_065_01.jpg"
    ],
    "primaryImage": "images/artwork_065_01.jpg"
  },
  {
    "arcgisGlobalId": "{15DCC3EA-D594-44D4-97CF-0C22CC20EE67}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.435236013000065,
    "longitude": 12.327842154000052,
    "properties": {
      "globalid": "{15DCC3EA-D594-44D4-97CF-0C22CC20EE67}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 10:30:40+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 10:30:40+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Polo",
      "monument_code": "SP333"
    },
    "id": "15dcc3ea-d594-44d4-97cf-0c22cc20ee67",
    "images": [
      "images/artwork_066_01.jpg"
    ],
    "primaryImage": "images/artwork_066_01.jpg"
  },
  {
    "arcgisGlobalId": "{15F0E12B-9D45-4347-8575-8429C503AD04}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43577940000006,
    "longitude": 12.321592750000036,
    "properties": {
      "globalid": "{15F0E12B-9D45-4347-8575-8429C503AD04}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/10/27 16:35:14+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 12:51:20+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD335"
    },
    "id": "15f0e12b-9d45-4347-8575-8429c503ad04",
    "images": [
      "images/artwork_067_01.jpg"
    ],
    "primaryImage": "images/artwork_067_01.jpg"
  },
  {
    "arcgisGlobalId": "{1614A432-A5AA-4818-BE74-87C54DB719C1}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.434950377000064,
    "longitude": 12.357153577000076,
    "properties": {
      "globalid": "{1614A432-A5AA-4818-BE74-87C54DB719C1}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 20:34:41+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 14:27:04+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS018"
    },
    "id": "1614a432-a5aa-4818-be74-87c54db719c1",
    "images": [
      "images/artwork_068_01.jpg"
    ],
    "primaryImage": "images/artwork_068_01.jpg"
  },
  {
    "arcgisGlobalId": "{1689FBB2-A234-41A3-990B-994AB15D74DE}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.45749276000004,
    "longitude": 12.357527740000023,
    "properties": {
      "globalid": "{1689FBB2-A234-41A3-990B-994AB15D74DE}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/03 15:18:34+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:27:58+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Murano",
      "monument_code": null
    },
    "id": "1689fbb2-a234-41a3-990b-994ab15d74de",
    "images": [
      "images/artwork_069_01.jpg"
    ],
    "primaryImage": "images/artwork_069_01.jpg"
  },
  {
    "arcgisGlobalId": "{1765FA13-B6BB-41D6-95ED-4792BCF9BD2F}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.434798081000054,
    "longitude": 12.348791306000066,
    "properties": {
      "globalid": "{1765FA13-B6BB-41D6-95ED-4792BCF9BD2F}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/02 17:24:53+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/02 17:24:53+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Castello",
      "monument_code": "CS126C"
    },
    "id": "1765fa13-b6bb-41d6-95ed-4792bcf9bd2f",
    "images": [
      "images/artwork_070_01.jpg"
    ],
    "primaryImage": "images/artwork_070_01.jpg"
  },
  {
    "arcgisGlobalId": "{1894BA93-23EC-4D59-BC43-A33735B6CA28}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43412878000004,
    "longitude": 12.32934873000005,
    "properties": {
      "globalid": "{1894BA93-23EC-4D59-BC43-A33735B6CA28}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 15:26:22+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 13:01:00+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM183"
    },
    "id": "1894ba93-23ec-4d59-bc43-a33735b6ca28",
    "images": [
      "images/artwork_071_01.jpg"
    ],
    "primaryImage": "images/artwork_071_01.jpg"
  },
  {
    "arcgisGlobalId": "{1937067D-DFD5-482C-99FF-4A25ACE9CC7C}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43915448000007,
    "longitude": 12.341529790000038,
    "properties": {
      "globalid": "{1937067D-DFD5-482C-99FF-4A25ACE9CC7C}",
      "what_type_of_artwork_are_you_lo": "Monuments",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/25 13:36:18+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/25 14:24:54+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS6337"
    },
    "id": "1937067d-dfd5-482c-99ff-4a25ace9cc7c",
    "images": [
      "images/artwork_072_01.jpg",
      "images/artwork_072_02.jpg",
      "images/artwork_072_03.jpg",
      "images/artwork_072_04.jpg"
    ],
    "primaryImage": "images/artwork_072_01.jpg"
  },
  {
    "arcgisGlobalId": "{19950323-BF96-4B68-80A4-D4E93950EEEA}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43956448000006,
    "longitude": 12.341205470000034,
    "properties": {
      "globalid": "{19950323-BF96-4B68-80A4-D4E93950EEEA}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:46:01+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 14:49:29+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN466"
    },
    "id": "19950323-bf96-4b68-80a4-d4e93950eeea",
    "images": [
      "images/artwork_073_01.jpg"
    ],
    "primaryImage": "images/artwork_073_01.jpg"
  },
  {
    "arcgisGlobalId": "{1AC65027-4DB5-402F-8765-5697E7C6B0BC}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.434795000000065,
    "longitude": 12.348782558000039,
    "properties": {
      "globalid": "{1AC65027-4DB5-402F-8765-5697E7C6B0BC}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/02 17:24:52+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/02 17:24:52+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Castello",
      "monument_code": "CS126B"
    },
    "id": "1ac65027-4db5-402f-8765-5697e7c6b0bc",
    "images": [
      "images/artwork_074_01.jpg"
    ],
    "primaryImage": "images/artwork_074_01.jpg"
  },
  {
    "arcgisGlobalId": "{1AF1230A-A91E-4401-A771-A91F8BE17DA8}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.498524505000034,
    "longitude": 12.418449132000035,
    "properties": {
      "globalid": "{1AF1230A-A91E-4401-A771-A91F8BE17DA8}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/17 18:57:54+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:26:38+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Torcello",
      "monument_code": null
    },
    "id": "1af1230a-a91e-4401-a771-a91f8be17da8",
    "images": [
      "images/artwork_075_01.jpg"
    ],
    "primaryImage": "images/artwork_075_01.jpg"
  },
  {
    "arcgisGlobalId": "{1B83843A-3F47-4815-8CBB-626FE70947DA}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43690329900005,
    "longitude": 12.336321630000043,
    "properties": {
      "globalid": "{1B83843A-3F47-4815-8CBB-626FE70947DA}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 22:10:09+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:42:18+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": null
    },
    "id": "1b83843a-3f47-4815-8cbb-626fe70947da",
    "images": [
      "images/artwork_076_01.jpg"
    ],
    "primaryImage": "images/artwork_076_01.jpg"
  },
  {
    "arcgisGlobalId": "{1BCB80CC-FBAA-42CF-99A5-F168F5A62393}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44368047000006,
    "longitude": 12.330065840000032,
    "properties": {
      "globalid": "{1BCB80CC-FBAA-42CF-99A5-F168F5A62393}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:45:44+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 12:59:33+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN107"
    },
    "id": "1bcb80cc-fbaa-42cf-99a5-f168f5a62393",
    "images": [
      "images/artwork_077_01.jpg"
    ],
    "primaryImage": "images/artwork_077_01.jpg"
  },
  {
    "arcgisGlobalId": "{1C5DF56B-260B-4357-965B-B826E759B140}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44014111200005,
    "longitude": 12.326154811000038,
    "properties": {
      "globalid": "{1C5DF56B-260B-4357-965B-B826E759B140}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 13:46:57+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/18 13:46:57+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Santa Croce",
      "monument_code": null
    },
    "id": "1c5df56b-260b-4357-965b-b826e759b140",
    "images": [
      "images/artwork_078_01.jpg"
    ],
    "primaryImage": "images/artwork_078_01.jpg"
  },
  {
    "arcgisGlobalId": "{1C8E449B-5743-4311-9DC3-E038BC3A7126}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.429525725000076,
    "longitude": 12.330972143000054,
    "properties": {
      "globalid": "{1C8E449B-5743-4311-9DC3-E038BC3A7126}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:32:47+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:32:47+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD054"
    },
    "id": "1c8e449b-5743-4311-9dc3-e038bc3a7126",
    "images": [
      "images/artwork_079_01.jpg"
    ],
    "primaryImage": "images/artwork_079_01.jpg"
  },
  {
    "arcgisGlobalId": "{1E1BE104-276E-4DFB-AE5E-B4B214ADB55B}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.428368324000076,
    "longitude": 12.357142839000062,
    "properties": {
      "globalid": "{1E1BE104-276E-4DFB-AE5E-B4B214ADB55B}",
      "what_type_of_artwork_are_you_lo": "Monuments",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/02 17:04:09+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/02 18:35:53+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS_PUB_AA"
    },
    "id": "1e1be104-276e-4dfb-ae5e-b4b214adb55b",
    "images": [
      "images/artwork_080_01.jpg"
    ],
    "primaryImage": "images/artwork_080_01.jpg"
  },
  {
    "arcgisGlobalId": "{1E2BEDC9-6F0A-4DF6-9614-774FF1FF1169}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43475648100008,
    "longitude": 12.339241253000068,
    "properties": {
      "globalid": "{1E2BEDC9-6F0A-4DF6-9614-774FF1FF1169}",
      "what_type_of_artwork_are_you_lo": "Monuments",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "Yes",
      "CreationDate": "2026/11/25 13:35:26+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/27 15:57:58+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM303B"
    },
    "id": "1e2bedc9-6f0a-4df6-9614-774ff1ff1169",
    "images": [
      "images/artwork_081_01.jpg",
      "images/artwork_081_02.jpg",
      "images/artwork_081_03.jpg",
      "images/artwork_081_04.jpg"
    ],
    "primaryImage": "images/artwork_081_01.jpg"
  },
  {
    "arcgisGlobalId": "{1E574340-4F02-4793-88F4-3095C6462525}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43325202500006,
    "longitude": 12.354472065000039,
    "properties": {
      "globalid": "{1E574340-4F02-4793-88F4-3095C6462525}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": "Covered by construction",
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/02 17:25:15+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/02 17:25:15+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Castello",
      "monument_code": "CS091"
    },
    "id": "1e574340-4f02-4793-88f4-3095c6462525",
    "images": [
      "images/artwork_082_01.jpg"
    ],
    "primaryImage": "images/artwork_082_01.jpg"
  },
  {
    "arcgisGlobalId": "{1EA5E277-6D53-42CC-B0CC-7B980AF66257}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.456165490000046,
    "longitude": 12.352549510000074,
    "properties": {
      "globalid": "{1EA5E277-6D53-42CC-B0CC-7B980AF66257}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/03 15:18:25+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:27:01+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Murano",
      "monument_code": null
    },
    "id": "1ea5e277-6d53-42cc-b0cc-7b980af66257",
    "images": [
      "images/artwork_083_01.jpg"
    ],
    "primaryImage": "images/artwork_083_01.jpg"
  },
  {
    "arcgisGlobalId": "{1EA8D92E-8E00-480D-B83F-8B5AA4811667}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.42962027300007,
    "longitude": 12.327494826000077,
    "properties": {
      "globalid": "{1EA8D92E-8E00-480D-B83F-8B5AA4811667}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:32:21+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:32:21+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD096B"
    },
    "id": "1ea8d92e-8e00-480d-b83f-8b5aa4811667",
    "images": [
      "images/artwork_084_01.jpg"
    ],
    "primaryImage": "images/artwork_084_01.jpg"
  },
  {
    "arcgisGlobalId": "{1F93976F-A255-492F-9AE5-E71657247C2E}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.427341424000076,
    "longitude": 12.361133503000076,
    "properties": {
      "globalid": "{1F93976F-A255-492F-9AE5-E71657247C2E}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/10 12:52:00+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:57:25+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": null
    },
    "id": "1f93976f-a255-492f-9ae5-e71657247c2e",
    "images": [
      "images/artwork_085_01.jpg"
    ],
    "primaryImage": "images/artwork_085_01.jpg"
  },
  {
    "arcgisGlobalId": "{1FEBD20E-13A4-4E37-A026-53A41D042B9A}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43723212200007,
    "longitude": 12.348345159000075,
    "properties": {
      "globalid": "{1FEBD20E-13A4-4E37-A026-53A41D042B9A}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/02 17:24:47+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/02 17:24:47+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Castello",
      "monument_code": "CS169B"
    },
    "id": "1febd20e-13a4-4e37-a026-53a41d042b9a",
    "images": [
      "images/artwork_086_01.jpg"
    ],
    "primaryImage": "images/artwork_086_01.jpg"
  },
  {
    "arcgisGlobalId": "{2154B082-23BA-421B-B523-EFAEA0208B40}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44095252000005,
    "longitude": 12.334717890000036,
    "properties": {
      "globalid": "{2154B082-23BA-421B-B523-EFAEA0208B40}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:45:42+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 14:04:04+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN260A"
    },
    "id": "2154b082-23ba-421b-b523-efaea0208b40",
    "images": [
      "images/artwork_087_01.jpg"
    ],
    "primaryImage": "images/artwork_087_01.jpg"
  },
  {
    "arcgisGlobalId": "{224696F2-A686-40C4-8381-42676C821E3E}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.498496395000075,
    "longitude": 12.418480329000033,
    "properties": {
      "globalid": "{224696F2-A686-40C4-8381-42676C821E3E}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/17 18:57:47+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 19:36:04+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Torcello",
      "monument_code": "LA108"
    },
    "id": "224696f2-a686-40c4-8381-42676c821e3e",
    "images": [
      "images/artwork_088_01.jpg"
    ],
    "primaryImage": "images/artwork_088_01.jpg"
  },
  {
    "arcgisGlobalId": "{22798D85-B616-43A9-8CA2-5BAD291B4ABC}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43481610300006,
    "longitude": 12.349128605000033,
    "properties": {
      "globalid": "{22798D85-B616-43A9-8CA2-5BAD291B4ABC}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 20:34:57+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 10:18:31+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS124"
    },
    "id": "22798d85-b616-43a9-8ca2-5bad291b4abc",
    "images": [
      "images/artwork_089_01.jpg"
    ],
    "primaryImage": "images/artwork_089_01.jpg"
  },
  {
    "arcgisGlobalId": "{233F16F7-0290-4079-A8A2-44874B8484B1}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43730603500006,
    "longitude": 12.348566808000044,
    "properties": {
      "globalid": "{233F16F7-0290-4079-A8A2-44874B8484B1}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/20 15:00:12+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 10:28:56+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS171"
    },
    "id": "233f16f7-0290-4079-a8a2-44874b8484b1",
    "images": [
      "images/artwork_090_01.jpg"
    ],
    "primaryImage": "images/artwork_090_01.jpg"
  },
  {
    "arcgisGlobalId": "{2353F9B1-D47D-4B74-BB3B-BE9DAC89DBE6}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43861567700003,
    "longitude": 12.323298952000073,
    "properties": {
      "globalid": "{2353F9B1-D47D-4B74-BB3B-BE9DAC89DBE6}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 13:41:39+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 14:41:08+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Santa Croce",
      "monument_code": "SC058"
    },
    "id": "2353f9b1-d47d-4b74-bb3b-be9dac89dbe6",
    "images": [
      "images/artwork_091_01.jpg"
    ],
    "primaryImage": "images/artwork_091_01.jpg"
  },
  {
    "arcgisGlobalId": "{2375A13D-7C37-43C6-8D0E-6E52CEB3B34D}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.49810228900003,
    "longitude": 12.418648229000041,
    "properties": {
      "globalid": "{2375A13D-7C37-43C6-8D0E-6E52CEB3B34D}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/17 18:58:43+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:23:59+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Torcello",
      "monument_code": null
    },
    "id": "2375a13d-7c37-43c6-8d0e-6e52ceb3b34d",
    "images": [
      "images/artwork_092_01.jpg"
    ],
    "primaryImage": "images/artwork_092_01.jpg"
  },
  {
    "arcgisGlobalId": "{238975F1-535F-4638-A034-2793CF328734}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44073784300008,
    "longitude": 12.322668002000057,
    "properties": {
      "globalid": "{238975F1-535F-4638-A034-2793CF328734}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/29 13:56:33+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 13:56:33+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Santa Croce",
      "monument_code": "SC068A"
    },
    "id": "238975f1-535f-4638-a034-2793cf328734",
    "images": [
      "images/artwork_093_01.jpg"
    ],
    "primaryImage": "images/artwork_093_01.jpg"
  },
  {
    "arcgisGlobalId": "{23A990B6-BBBF-4E7F-822A-792D73CF7203}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44276142000007,
    "longitude": 12.334661353000058,
    "properties": {
      "globalid": "{23A990B6-BBBF-4E7F-822A-792D73CF7203}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:46:53+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 13:48:13+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN215"
    },
    "id": "23a990b6-bbbf-4e7f-822a-792d73cf7203",
    "images": [
      "images/artwork_094_01.jpg"
    ],
    "primaryImage": "images/artwork_094_01.jpg"
  },
  {
    "arcgisGlobalId": "{23AADB0F-0946-4CE9-B935-0E93B468C64F}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43845946400006,
    "longitude": 12.325601336000034,
    "properties": {
      "globalid": "{23AADB0F-0946-4CE9-B935-0E93B468C64F}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:27:26+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:27:26+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Polo",
      "monument_code": "SP273"
    },
    "id": "23aadb0f-0946-4ce9-b935-0e93b468c64f",
    "images": [
      "images/artwork_095_01.jpg"
    ],
    "primaryImage": "images/artwork_095_01.jpg"
  },
  {
    "arcgisGlobalId": "{23DED974-0082-453A-B7F7-91C519155A78}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.42953966700003,
    "longitude": 12.329046683000058,
    "properties": {
      "globalid": "{23DED974-0082-453A-B7F7-91C519155A78}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:32:23+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:32:23+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD058"
    },
    "id": "23ded974-0082-453a-b7f7-91c519155a78",
    "images": [
      "images/artwork_096_01.jpg"
    ],
    "primaryImage": "images/artwork_096_01.jpg"
  },
  {
    "arcgisGlobalId": "{243127F9-3280-46DC-9DF1-FB27158F284E}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.45831578000008,
    "longitude": 12.34922989000006,
    "properties": {
      "globalid": "{243127F9-3280-46DC-9DF1-FB27158F284E}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/03 15:18:26+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 19:58:47+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Murano",
      "monument_code": "LA36"
    },
    "id": "243127f9-3280-46dc-9df1-fb27158f284e",
    "images": [
      "images/artwork_097_01.jpg"
    ],
    "primaryImage": "images/artwork_097_01.jpg"
  },
  {
    "arcgisGlobalId": "{24F36791-06E4-4A61-85FC-2238813CAC2C}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43999280000003,
    "longitude": 12.340776640000058,
    "properties": {
      "globalid": "{24F36791-06E4-4A61-85FC-2238813CAC2C}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:46:00+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 15:17:29+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN457"
    },
    "id": "24f36791-06e4-4a61-85fc-2238813cac2c",
    "images": [
      "images/artwork_098_01.jpg"
    ],
    "primaryImage": "images/artwork_098_01.jpg"
  },
  {
    "arcgisGlobalId": "{27477BCD-C71D-4B61-A0B1-81515A87BCB4}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.45971861000004,
    "longitude": 12.354283060000057,
    "properties": {
      "globalid": "{27477BCD-C71D-4B61-A0B1-81515A87BCB4}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/03 15:18:29+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:29:35+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Murano",
      "monument_code": null
    },
    "id": "27477bcd-c71d-4b61-a0b1-81515a87bcb4",
    "images": [
      "images/artwork_099_01.jpg"
    ],
    "primaryImage": "images/artwork_099_01.jpg"
  },
  {
    "arcgisGlobalId": "{278ED04D-C09A-4AD6-9F45-BA1273342BF1}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44619736000004,
    "longitude": 12.332404970000027,
    "properties": {
      "globalid": "{278ED04D-C09A-4AD6-9F45-BA1273342BF1}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:45:49+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 13:13:40+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN184"
    },
    "id": "278ed04d-c09a-4ad6-9f45-ba1273342bf1",
    "images": [
      "images/artwork_100_01.jpg"
    ],
    "primaryImage": "images/artwork_100_01.jpg"
  },
  {
    "arcgisGlobalId": "{27A0EC43-6FD4-427F-99FA-6A1731A4CC01}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.456073383000046,
    "longitude": 12.351867410000068,
    "properties": {
      "globalid": "{27A0EC43-6FD4-427F-99FA-6A1731A4CC01}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/01 15:15:28+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/01 15:15:28+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Murano",
      "monument_code": "LA19"
    },
    "id": "27a0ec43-6fd4-427f-99fa-6a1731a4cc01",
    "images": [
      "images/artwork_101_01.jpg"
    ],
    "primaryImage": "images/artwork_101_01.jpg"
  },
  {
    "arcgisGlobalId": "{2971F1B6-1628-4805-9CB3-3212A3BC7DBD}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44530651000008,
    "longitude": 12.330801830000041,
    "properties": {
      "globalid": "{2971F1B6-1628-4805-9CB3-3212A3BC7DBD}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/01 16:03:30+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 16:03:30+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Torcello",
      "monument_code": "CN136B"
    },
    "id": "2971f1b6-1628-4805-9cb3-3212a3bc7dbd",
    "images": [
      "images/artwork_102_01.jpg"
    ],
    "primaryImage": "images/artwork_102_01.jpg"
  },
  {
    "arcgisGlobalId": "{2989241C-7EC8-4DD4-9CFB-636C8BBBE561}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43908183600007,
    "longitude": 12.334135289000073,
    "properties": {
      "globalid": "{2989241C-7EC8-4DD4-9CFB-636C8BBBE561}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": "2026/11/30 12:05:07+00",
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:26:50+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:26:50+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Polo",
      "monument_code": "SP042"
    },
    "id": "2989241c-7ec8-4dd4-9cfb-636c8bbbe561",
    "images": [
      "images/artwork_103_01.jpg"
    ],
    "primaryImage": "images/artwork_103_01.jpg"
  },
  {
    "arcgisGlobalId": "{299BF3C0-CF9F-428C-984A-1A41A651624B}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43964384700007,
    "longitude": 12.328504978000069,
    "properties": {
      "globalid": "{299BF3C0-CF9F-428C-984A-1A41A651624B}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 13:47:53+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 15:52:52+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": "SP254"
    },
    "id": "299bf3c0-cf9f-428c-984a-1a41a651624b",
    "images": [
      "images/artwork_104_01.jpg"
    ],
    "primaryImage": "images/artwork_104_01.jpg"
  },
  {
    "arcgisGlobalId": "{2A426E86-32A3-4F83-90C6-B38A8E041730}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.267000920000044,
    "longitude": 12.300111750000042,
    "properties": {
      "globalid": "{2A426E86-32A3-4F83-90C6-B38A8E041730}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 16:57:50+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 17:06:24+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Pellestrina",
      "monument_code": "LA144A"
    },
    "id": "2a426e86-32a3-4f83-90c6-b38a8e041730",
    "images": [
      "images/artwork_105_01.jpg"
    ],
    "primaryImage": "images/artwork_105_01.jpg"
  },
  {
    "arcgisGlobalId": "{2AA423CE-751E-4E2D-BE36-8645E44E30C8}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.45838316000004,
    "longitude": 12.349006080000038,
    "properties": {
      "globalid": "{2AA423CE-751E-4E2D-BE36-8645E44E30C8}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": "Gated Courtyard",
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 16:03:01+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 16:03:01+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Murano",
      "monument_code": "LA34"
    },
    "id": "2aa423ce-751e-4e2d-be36-8645e44e30c8",
    "images": [
      "images/artwork_106_01.jpg"
    ],
    "primaryImage": "images/artwork_106_01.jpg"
  },
  {
    "arcgisGlobalId": "{2AA97C5A-AAB7-4B6A-BE6E-C8DA2422B77B}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43379281800003,
    "longitude": 12.337870524000039,
    "properties": {
      "globalid": "{2AA97C5A-AAB7-4B6A-BE6E-C8DA2422B77B}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": "swap with digital camera photos",
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 22:09:39+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:40:57+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": null
    },
    "id": "2aa97c5a-aab7-4b6a-be6e-c8da2422b77b",
    "images": [
      "images/artwork_107_01.jpg"
    ],
    "primaryImage": "images/artwork_107_01.jpg"
  },
  {
    "arcgisGlobalId": "{2AC4B20D-A971-4DD2-90DF-8F5DCD595629}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.438702232000026,
    "longitude": 12.335046741000042,
    "properties": {
      "globalid": "{2AC4B20D-A971-4DD2-90DF-8F5DCD595629}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:26:17+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:26:17+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Polo",
      "monument_code": "SP009A"
    },
    "id": "2ac4b20d-a971-4dd2-90df-8f5dcd595629",
    "images": [
      "images/artwork_108_01.jpg",
      "images/artwork_108_02.jpg"
    ],
    "primaryImage": "images/artwork_108_01.jpg"
  },
  {
    "arcgisGlobalId": "{2B3856C1-487A-4AC3-93D3-DF3B84545F98}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44219999500007,
    "longitude": 12.33937153100004,
    "properties": {
      "globalid": "{2B3856C1-487A-4AC3-93D3-DF3B84545F98}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:47:29+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 14:36:41+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN350"
    },
    "id": "2b3856c1-487a-4ac3-93d3-df3b84545f98",
    "images": [
      "images/artwork_109_01.jpg"
    ],
    "primaryImage": "images/artwork_109_01.jpg"
  },
  {
    "arcgisGlobalId": "{2B4C263F-CB29-4864-94E5-E2BD0C696AB9}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44251784000005,
    "longitude": 12.326030840000044,
    "properties": {
      "globalid": "{2B4C263F-CB29-4864-94E5-E2BD0C696AB9}",
      "what_type_of_artwork_are_you_lo": "Monuments",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/25 13:36:16+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/27 14:16:19+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN333"
    },
    "id": "2b4c263f-cb29-4864-94e5-e2bd0c696ab9",
    "images": [
      "images/artwork_110_01.jpg",
      "images/artwork_110_02.jpg",
      "images/artwork_110_03.jpg",
      "images/artwork_110_04.jpg",
      "images/artwork_110_05.jpg"
    ],
    "primaryImage": "images/artwork_110_01.jpg"
  },
  {
    "arcgisGlobalId": "{2BC081D7-F974-4792-833B-763490F55420}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43481881000008,
    "longitude": 12.331575120000025,
    "properties": {
      "globalid": "{2BC081D7-F974-4792-833B-763490F55420}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": "Smaller reliefs as well",
      "_3d_model_captured": null,
      "CreationDate": "2026/11/02 15:29:22+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:48:20+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": null
    },
    "id": "2bc081d7-f974-4792-833b-763490f55420",
    "images": [
      "images/artwork_111_01.jpg"
    ],
    "primaryImage": "images/artwork_111_01.jpg"
  },
  {
    "arcgisGlobalId": "{2C8AE468-A969-4658-A5EC-FA2334DB0111}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43085367000003,
    "longitude": 12.322912607000035,
    "properties": {
      "globalid": "{2C8AE468-A969-4658-A5EC-FA2334DB0111}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:33:36+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 20:20:48+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD167"
    },
    "id": "2c8ae468-a969-4658-a5ec-fa2334db0111",
    "images": [
      "images/artwork_112_01.jpg"
    ],
    "primaryImage": "images/artwork_112_01.jpg"
  },
  {
    "arcgisGlobalId": "{2CC97720-F9F7-4786-8BA8-AB3314DCE4DE}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43121124600003,
    "longitude": 12.322720279000066,
    "properties": {
      "globalid": "{2CC97720-F9F7-4786-8BA8-AB3314DCE4DE}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:33:40+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:33:40+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD162"
    },
    "id": "2cc97720-f9f7-4786-8ba8-ab3314dce4de",
    "images": [
      "images/artwork_113_01.jpg"
    ],
    "primaryImage": "images/artwork_113_01.jpg"
  },
  {
    "arcgisGlobalId": "{2CD9DAE9-EE8A-4BE1-80AE-61B3603FE02A}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43431752200007,
    "longitude": 12.35913852300007,
    "properties": {
      "globalid": "{2CD9DAE9-EE8A-4BE1-80AE-61B3603FE02A}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 20:34:38+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 10:06:19+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS009"
    },
    "id": "2cd9dae9-ee8a-4be1-80ae-61b3603fe02a",
    "images": [
      "images/artwork_114_01.jpg"
    ],
    "primaryImage": "images/artwork_114_01.jpg"
  },
  {
    "arcgisGlobalId": "{2D23BC01-98E5-4679-AA8C-B6E16788CE4C}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.441002440000034,
    "longitude": 12.324301490000039,
    "properties": {
      "globalid": "{2D23BC01-98E5-4679-AA8C-B6E16788CE4C}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/02 16:12:55+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/02 16:12:55+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Santa Croce",
      "monument_code": "SC077"
    },
    "id": "2d23bc01-98e5-4679-aa8c-b6e16788ce4c",
    "images": [
      "images/artwork_115_01.jpg"
    ],
    "primaryImage": "images/artwork_115_01.jpg"
  },
  {
    "arcgisGlobalId": "{2DF4CE92-1FCA-4FF5-A9C1-297E076A0FAF}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.423984732000065,
    "longitude": 12.33342006600003,
    "properties": {
      "globalid": "{2DF4CE92-1FCA-4FF5-A9C1-297E076A0FAF}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/05 10:31:51+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:46:06+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Guidecca",
      "monument_code": null
    },
    "id": "2df4ce92-1fca-4ff5-a9c1-297e076a0faf",
    "images": [
      "images/artwork_116_01.jpg"
    ],
    "primaryImage": "images/artwork_116_01.jpg"
  },
  {
    "arcgisGlobalId": "{2E1BA89E-63D6-4CBE-995D-7A4A6D4AA127}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.42440411000007,
    "longitude": 12.32585032000003,
    "properties": {
      "globalid": "{2E1BA89E-63D6-4CBE-995D-7A4A6D4AA127}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/05 12:46:06+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:47:32+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Guidecca",
      "monument_code": null
    },
    "id": "2e1ba89e-63d6-4cbe-995d-7a4a6d4aa127",
    "images": [
      "images/artwork_117_01.jpg"
    ],
    "primaryImage": "images/artwork_117_01.jpg"
  },
  {
    "arcgisGlobalId": "{2E4B2D49-1981-45F4-A3A9-489449F449D8}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43218575000003,
    "longitude": 12.333753240000021,
    "properties": {
      "globalid": "{2E4B2D49-1981-45F4-A3A9-489449F449D8}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 15:23:28+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 13:10:29+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM123"
    },
    "id": "2e4b2d49-1981-45f4-a3a9-489449f449d8",
    "images": [
      "images/artwork_118_01.jpg"
    ],
    "primaryImage": "images/artwork_118_01.jpg"
  },
  {
    "arcgisGlobalId": "{2EBF4F48-AFBD-4D41-8B6E-877338391B1A}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43792638300005,
    "longitude": 12.335264510000059,
    "properties": {
      "globalid": "{2EBF4F48-AFBD-4D41-8B6E-877338391B1A}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:26:12+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 21:15:42+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": "SP073B"
    },
    "id": "2ebf4f48-afbd-4d41-8b6e-877338391b1a",
    "images": [
      "images/artwork_119_01.jpg"
    ],
    "primaryImage": "images/artwork_119_01.jpg"
  },
  {
    "arcgisGlobalId": "{2ED876F0-8020-4557-8500-A8C2B88344A5}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.438204564000046,
    "longitude": 12.331797616000074,
    "properties": {
      "globalid": "{2ED876F0-8020-4557-8500-A8C2B88344A5}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/11 11:58:37+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:57:44+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": null
    },
    "id": "2ed876f0-8020-4557-8500-a8c2b88344a5",
    "images": [
      "images/artwork_120_01.jpg"
    ],
    "primaryImage": "images/artwork_120_01.jpg"
  },
  {
    "arcgisGlobalId": "{2F143026-BC31-4D67-BB00-D6DC387441B4}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.434745005000025,
    "longitude": 12.349086878000037,
    "properties": {
      "globalid": "{2F143026-BC31-4D67-BB00-D6DC387441B4}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/02 17:24:58+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/02 17:24:58+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Castello",
      "monument_code": "CS120"
    },
    "id": "2f143026-bc31-4d67-bb00-d6dc387441b4",
    "images": [
      "images/artwork_121_01.jpg"
    ],
    "primaryImage": "images/artwork_121_01.jpg"
  },
  {
    "arcgisGlobalId": "{2F26C03D-C117-4C26-ADB7-D9F1F9A6E856}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.437268378000056,
    "longitude": 12.329892868000059,
    "properties": {
      "globalid": "{2F26C03D-C117-4C26-ADB7-D9F1F9A6E856}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:26:03+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:26:03+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Polo",
      "monument_code": "SP236"
    },
    "id": "2f26c03d-c117-4c26-adb7-d9f1f9a6e856",
    "images": [
      "images/artwork_122_01.jpg"
    ],
    "primaryImage": "images/artwork_122_01.jpg"
  },
  {
    "arcgisGlobalId": "{2F7B821F-C39A-46C0-8F1C-B15EDC497543}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.438960448000046,
    "longitude": 12.342132419000052,
    "properties": {
      "globalid": "{2F7B821F-C39A-46C0-8F1C-B15EDC497543}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/01 15:16:16+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/01 15:16:16+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CS400"
    },
    "id": "2f7b821f-c39a-46c0-8f1c-b15edc497543",
    "images": [
      "images/artwork_123_01.jpg"
    ],
    "primaryImage": "images/artwork_123_01.jpg"
  },
  {
    "arcgisGlobalId": "{2FC13A56-DEAA-4DC5-8241-90ED01318DAD}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.434138766000046,
    "longitude": 12.329980110000065,
    "properties": {
      "globalid": "{2FC13A56-DEAA-4DC5-8241-90ED01318DAD}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/02 17:33:32+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/02 17:33:32+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM177"
    },
    "id": "2fc13a56-deaa-4dc5-8241-90ed01318dad",
    "images": [
      "images/artwork_124_01.jpg"
    ],
    "primaryImage": "images/artwork_124_01.jpg"
  },
  {
    "arcgisGlobalId": "{3100C0C1-2524-413F-9648-92BF6BC4F06D}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43421508000006,
    "longitude": 12.337961380000024,
    "properties": {
      "globalid": "{3100C0C1-2524-413F-9648-92BF6BC4F06D}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/02 16:12:44+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/02 16:12:44+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Marco",
      "monument_code": "SM007"
    },
    "id": "3100c0c1-2524-413f-9648-92bf6bc4f06d",
    "images": [
      "images/artwork_125_01.jpg"
    ],
    "primaryImage": "images/artwork_125_01.jpg"
  },
  {
    "arcgisGlobalId": "{317695C9-18D7-436D-BCBF-D980E360D8B6}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43805034900004,
    "longitude": 12.32653102200004,
    "properties": {
      "globalid": "{317695C9-18D7-436D-BCBF-D980E360D8B6}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/12 14:17:50+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 20:01:08+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": null
    },
    "id": "317695c9-18d7-436d-bcbf-d980e360d8b6",
    "images": [
      "images/artwork_126_01.jpg"
    ],
    "primaryImage": "images/artwork_126_01.jpg"
  },
  {
    "arcgisGlobalId": "{31EC6EFA-E5D9-4CBE-9637-A2C5C36BFE92}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43707435400006,
    "longitude": 12.329891363000058,
    "properties": {
      "globalid": "{31EC6EFA-E5D9-4CBE-9637-A2C5C36BFE92}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:25:55+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:25:55+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Polo",
      "monument_code": "SP230"
    },
    "id": "31ec6efa-e5d9-4cbe-9637-a2c5c36bfe92",
    "images": [
      "images/artwork_127_01.jpg"
    ],
    "primaryImage": "images/artwork_127_01.jpg"
  },
  {
    "arcgisGlobalId": "{321EE1D5-494F-4F9B-8896-C1C8B68787D9}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43794503700008,
    "longitude": 12.337527172000023,
    "properties": {
      "globalid": "{321EE1D5-494F-4F9B-8896-C1C8B68787D9}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/02 14:55:40+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/02 14:55:40+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM391"
    },
    "id": "321ee1d5-494f-4f9b-8896-c1c8b68787d9",
    "images": [
      "images/artwork_128_01.jpg"
    ],
    "primaryImage": "images/artwork_128_01.jpg"
  },
  {
    "arcgisGlobalId": "{3262F3CD-3BA9-496B-909F-BB2EF4146C9C}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43608590500003,
    "longitude": 12.346019386000023,
    "properties": {
      "globalid": "{3262F3CD-3BA9-496B-909F-BB2EF4146C9C}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/20 15:00:22+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/20 15:00:22+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Castello",
      "monument_code": null
    },
    "id": "3262f3cd-3ba9-496b-909f-bb2ef4146c9c",
    "images": [
      "images/artwork_129_01.jpg",
      "images/artwork_129_02.jpg",
      "images/artwork_129_03.jpg",
      "images/artwork_129_04.jpg"
    ],
    "primaryImage": "images/artwork_129_01.jpg"
  },
  {
    "arcgisGlobalId": "{326C0487-BB3C-415D-BC42-A607D0577DEE}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43702187000008,
    "longitude": 12.340565063000042,
    "properties": {
      "globalid": "{326C0487-BB3C-415D-BC42-A607D0577DEE}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/20 12:13:47+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 11:10:34+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS310"
    },
    "id": "326c0487-bb3c-415d-bc42-a607d0577dee",
    "images": [
      "images/artwork_130_01.jpg"
    ],
    "primaryImage": "images/artwork_130_01.jpg"
  },
  {
    "arcgisGlobalId": "{328F3EFA-AC71-41A8-B297-3E567D3975D6}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43893157200006,
    "longitude": 12.334016994000024,
    "properties": {
      "globalid": "{328F3EFA-AC71-41A8-B297-3E567D3975D6}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:26:54+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:26:54+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Polo",
      "monument_code": "SP045"
    },
    "id": "328f3efa-ac71-41a8-b297-3e567d3975d6",
    "images": [
      "images/artwork_131_01.jpg"
    ],
    "primaryImage": "images/artwork_131_01.jpg"
  },
  {
    "arcgisGlobalId": "{32CB888A-0E35-4FF4-B1BC-C8EB708D0A68}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43328995400003,
    "longitude": 12.330537625000034,
    "properties": {
      "globalid": "{32CB888A-0E35-4FF4-B1BC-C8EB708D0A68}",
      "what_type_of_artwork_are_you_lo": "Monuments",
      "artist": null,
      "artworks_date": null,
      "general_notes": "Nicolo Tommaseo\n",
      "_3d_model_captured": "Yes",
      "CreationDate": "2026/11/23 17:45:26+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/24 11:22:43+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM2773"
    },
    "id": "32cb888a-0e35-4ff4-b1bc-c8eb708d0a68",
    "images": [
      "images/artwork_132_01.jpg",
      "images/artwork_132_02.jpg",
      "images/artwork_132_03.jpg",
      "images/artwork_132_04.jpg"
    ],
    "primaryImage": "images/artwork_132_01.jpg"
  },
  {
    "arcgisGlobalId": "{32E69126-BB5C-4774-B4B2-6005BFD59612}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.436966907000055,
    "longitude": 12.329581166000025,
    "properties": {
      "globalid": "{32E69126-BB5C-4774-B4B2-6005BFD59612}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/11 13:01:27+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 17:04:57+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": "SP227B"
    },
    "id": "32e69126-bb5c-4774-b4b2-6005bfd59612",
    "images": [
      "images/artwork_133_01.jpg"
    ],
    "primaryImage": "images/artwork_133_01.jpg"
  },
  {
    "arcgisGlobalId": "{32F74112-0296-44B9-ABEA-C1AFBCDC8EAF}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43565413200008,
    "longitude": 12.32492196000004,
    "properties": {
      "globalid": "{32F74112-0296-44B9-ABEA-C1AFBCDC8EAF}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:27:44+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:27:44+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": null
    },
    "id": "32f74112-0296-44b9-abea-c1afbcdc8eaf",
    "images": [
      "images/artwork_134_01.jpg"
    ],
    "primaryImage": "images/artwork_134_01.jpg"
  },
  {
    "arcgisGlobalId": "{32FD93F4-FFBB-4937-897C-61C5F1FD9D66}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43513416500008,
    "longitude": 12.336459140000045,
    "properties": {
      "globalid": "{32FD93F4-FFBB-4937-897C-61C5F1FD9D66}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/02 17:33:13+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/02 17:33:13+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM061B"
    },
    "id": "32fd93f4-ffbb-4937-897c-61c5f1fd9d66",
    "images": [
      "images/artwork_135_01.jpg"
    ],
    "primaryImage": "images/artwork_135_01.jpg"
  },
  {
    "arcgisGlobalId": "{330C43A5-E9A4-42E6-B66F-8F93326566D1}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.45606035700007,
    "longitude": 12.351890774000026,
    "properties": {
      "globalid": "{330C43A5-E9A4-42E6-B66F-8F93326566D1}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/01 15:15:06+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/01 15:15:06+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Murano",
      "monument_code": "LA14A"
    },
    "id": "330c43a5-e9a4-42e6-b66f-8f93326566d1",
    "images": [
      "images/artwork_136_01.jpg"
    ],
    "primaryImage": "images/artwork_136_01.jpg"
  },
  {
    "arcgisGlobalId": "{3316A1D7-A075-4DFC-AD3F-890921A310AE}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43608033100003,
    "longitude": 12.345780535000074,
    "properties": {
      "globalid": "{3316A1D7-A075-4DFC-AD3F-890921A310AE}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/02 17:24:37+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/02 17:24:37+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Castello",
      "monument_code": "CS191"
    },
    "id": "3316a1d7-a075-4dfc-ad3f-890921a310ae",
    "images": [
      "images/artwork_137_01.jpg"
    ],
    "primaryImage": "images/artwork_137_01.jpg"
  },
  {
    "arcgisGlobalId": "{342C760F-3EB4-46F3-8CBD-462A8C3BE10A}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.424201649000054,
    "longitude": 12.338972095000031,
    "properties": {
      "globalid": "{342C760F-3EB4-46F3-8CBD-462A8C3BE10A}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": "Multiple around the building ",
      "_3d_model_captured": null,
      "CreationDate": "2026/11/05 11:02:59+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:46:21+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Guidecca",
      "monument_code": null
    },
    "id": "342c760f-3eb4-46f3-8cbd-462a8c3be10a",
    "images": [
      "images/artwork_138_01.jpg"
    ],
    "primaryImage": "images/artwork_138_01.jpg"
  },
  {
    "arcgisGlobalId": "{3454F4B0-B8F5-42EF-A1C3-17CAB0BD6B33}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.436889361000055,
    "longitude": 12.33480296700003,
    "properties": {
      "globalid": "{3454F4B0-B8F5-42EF-A1C3-17CAB0BD6B33}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/02 14:56:50+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/02 14:56:50+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM316"
    },
    "id": "3454f4b0-b8f5-42ef-a1c3-17cab0bd6b33",
    "images": [
      "images/artwork_139_01.jpg"
    ],
    "primaryImage": "images/artwork_139_01.jpg"
  },
  {
    "arcgisGlobalId": "{34663120-C8F1-4C8F-8F48-271938F9CC7D}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44378849100008,
    "longitude": 12.332690171000024,
    "properties": {
      "globalid": "{34663120-C8F1-4C8F-8F48-271938F9CC7D}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:46:07+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 13:23:20+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN121"
    },
    "id": "34663120-c8f1-4c8f-8f48-271938f9cc7d",
    "images": [
      "images/artwork_140_01.jpg"
    ],
    "primaryImage": "images/artwork_140_01.jpg"
  },
  {
    "arcgisGlobalId": "{35A52279-A8B7-4E1D-9F0F-4410C95AE979}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43423656200008,
    "longitude": 12.33963745400007,
    "properties": {
      "globalid": "{35A52279-A8B7-4E1D-9F0F-4410C95AE979}",
      "what_type_of_artwork_are_you_lo": "Monuments",
      "artist": null,
      "artworks_date": null,
      "general_notes": "Short pillar",
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/25 11:44:24+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/27 16:01:00+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM1D"
    },
    "id": "35a52279-a8b7-4e1d-9f0f-4410c95ae979",
    "images": [
      "images/artwork_141_01.jpg",
      "images/artwork_141_02.jpg",
      "images/artwork_141_03.jpg"
    ],
    "primaryImage": "images/artwork_141_01.jpg"
  },
  {
    "arcgisGlobalId": "{35C8E98E-64BE-4E50-ADBD-8C3565D9FB72}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.434565889000055,
    "longitude": 12.318914942000049,
    "properties": {
      "globalid": "{35C8E98E-64BE-4E50-ADBD-8C3565D9FB72}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:34:10+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:34:10+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD216"
    },
    "id": "35c8e98e-64be-4e50-adbd-8c3565d9fb72",
    "images": [
      "images/artwork_142_01.jpg"
    ],
    "primaryImage": "images/artwork_142_01.jpg"
  },
  {
    "arcgisGlobalId": "{3626AABF-E1DF-4C1D-A633-1B8337804EBD}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44051526900006,
    "longitude": 12.320853716000045,
    "properties": {
      "globalid": "{3626AABF-E1DF-4C1D-A633-1B8337804EBD}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/18 11:04:18+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/18 11:04:18+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Cannaregio",
      "monument_code": null
    },
    "id": "3626aabf-e1df-4c1d-a633-1b8337804ebd",
    "images": [
      "images/artwork_143_01.jpg"
    ],
    "primaryImage": "images/artwork_143_01.jpg"
  },
  {
    "arcgisGlobalId": "{364097D7-93EB-4C6A-AA68-49D2A5B97DEF}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44108823600004,
    "longitude": 12.324145072000022,
    "properties": {
      "globalid": "{364097D7-93EB-4C6A-AA68-49D2A5B97DEF}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 13:45:35+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/18 13:45:35+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Santa Croce",
      "monument_code": null
    },
    "id": "364097d7-93eb-4c6a-aa68-49d2a5b97def",
    "images": [
      "images/artwork_144_01.jpg"
    ],
    "primaryImage": "images/artwork_144_01.jpg"
  },
  {
    "arcgisGlobalId": "{364FAC29-D910-4A65-AE6C-0C90BF74F43E}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43803991200008,
    "longitude": 12.33669900700005,
    "properties": {
      "globalid": "{364FAC29-D910-4A65-AE6C-0C90BF74F43E}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 22:10:26+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:42:47+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": null
    },
    "id": "364fac29-d910-4a65-ae6c-0c90bf74f43e",
    "images": [
      "images/artwork_145_01.jpg"
    ],
    "primaryImage": "images/artwork_145_01.jpg"
  },
  {
    "arcgisGlobalId": "{366FAB3F-953C-4604-89CD-5C0BAC42D74A}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43655503600007,
    "longitude": 12.33537601100005,
    "properties": {
      "globalid": "{366FAB3F-953C-4604-89CD-5C0BAC42D74A}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 22:10:38+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 13:53:10+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM328"
    },
    "id": "366fab3f-953c-4604-89cd-5c0bac42d74a",
    "images": [
      "images/artwork_146_01.jpg"
    ],
    "primaryImage": "images/artwork_146_01.jpg"
  },
  {
    "arcgisGlobalId": "{36EFA4C6-D3CB-420E-B99D-4CF06BC3AF05}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43205663800006,
    "longitude": 12.315223998000022,
    "properties": {
      "globalid": "{36EFA4C6-D3CB-420E-B99D-4CF06BC3AF05}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:33:57+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:33:57+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD197"
    },
    "id": "36efa4c6-d3cb-420e-b99d-4cf06bc3af05",
    "images": [
      "images/artwork_147_01.jpg"
    ],
    "primaryImage": "images/artwork_147_01.jpg"
  },
  {
    "arcgisGlobalId": "{3709D73C-938B-4D98-9666-317F3DEE1801}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.436845693000066,
    "longitude": 12.341441738000071,
    "properties": {
      "globalid": "{3709D73C-938B-4D98-9666-317F3DEE1801}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/20 12:14:11+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/20 12:14:11+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Castello",
      "monument_code": null
    },
    "id": "3709d73c-938b-4d98-9666-317f3dee1801",
    "images": [
      "images/artwork_148_01.jpg",
      "images/artwork_148_02.jpg"
    ],
    "primaryImage": "images/artwork_148_01.jpg"
  },
  {
    "arcgisGlobalId": "{37942C24-E62A-4987-88DB-A70B8F9C8608}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43984164300008,
    "longitude": 12.33386086300004,
    "properties": {
      "globalid": "{37942C24-E62A-4987-88DB-A70B8F9C8608}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:26:58+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:26:58+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Polo",
      "monument_code": "SP027"
    },
    "id": "37942c24-e62a-4987-88db-a70b8f9c8608",
    "images": [
      "images/artwork_149_01.jpg"
    ],
    "primaryImage": "images/artwork_149_01.jpg"
  },
  {
    "arcgisGlobalId": "{38091C82-E2FE-40FC-8A88-6DBBCB985785}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43088016000007,
    "longitude": 12.326331355000036,
    "properties": {
      "globalid": "{38091C82-E2FE-40FC-8A88-6DBBCB985785}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:33:29+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:33:29+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD130"
    },
    "id": "38091c82-e2fe-40fc-8a88-6dbbcb985785",
    "images": [
      "images/artwork_150_01.jpg"
    ],
    "primaryImage": "images/artwork_150_01.jpg"
  },
  {
    "arcgisGlobalId": "{387CB450-4559-427C-BAA9-E306D76DBECA}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44384352600008,
    "longitude": 12.329160345000048,
    "properties": {
      "globalid": "{387CB450-4559-427C-BAA9-E306D76DBECA}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/18 11:45:36+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/18 11:45:36+00",
      "Editor": "v26b.MONU_serendpt",
      "region": null,
      "monument_code": null
    },
    "id": "387cb450-4559-427c-baa9-e306d76dbeca",
    "images": [
      "images/artwork_151_01.jpg"
    ],
    "primaryImage": "images/artwork_151_01.jpg"
  },
  {
    "arcgisGlobalId": "{38BC11CB-00DD-404F-879B-FC9683D7CC53}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44149353100005,
    "longitude": 12.322597245000054,
    "properties": {
      "globalid": "{38BC11CB-00DD-404F-879B-FC9683D7CC53}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/18 11:04:22+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/18 11:04:22+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Cannaregio",
      "monument_code": null
    },
    "id": "38bc11cb-00dd-404f-879b-fc9683d7cc53",
    "images": [
      "images/artwork_152_01.jpg"
    ],
    "primaryImage": "images/artwork_152_01.jpg"
  },
  {
    "arcgisGlobalId": "{39110F70-4AD9-47A4-B6B5-25732DB5CD33}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44048481400006,
    "longitude": 12.336988948000055,
    "properties": {
      "globalid": "{39110F70-4AD9-47A4-B6B5-25732DB5CD33}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/01 15:16:41+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/01 15:16:41+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN283"
    },
    "id": "39110f70-4ad9-47a4-b6b5-25732db5cd33",
    "images": [
      "images/artwork_153_01.jpg"
    ],
    "primaryImage": "images/artwork_153_01.jpg"
  },
  {
    "arcgisGlobalId": "{392156AE-EAC6-479D-9A65-6FF04027F7D9}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43243472300003,
    "longitude": 12.316018124000038,
    "properties": {
      "globalid": "{392156AE-EAC6-479D-9A65-6FF04027F7D9}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:33:52+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:33:52+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD194"
    },
    "id": "392156ae-eac6-479d-9a65-6ff04027f7d9",
    "images": [
      "images/artwork_154_01.jpg"
    ],
    "primaryImage": "images/artwork_154_01.jpg"
  },
  {
    "arcgisGlobalId": "{39A663E5-4EB8-4899-8B93-A61907E6EEF3}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.436632700000075,
    "longitude": 12.334176631000048,
    "properties": {
      "globalid": "{39A663E5-4EB8-4899-8B93-A61907E6EEF3}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/02 14:57:11+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/02 14:57:11+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM279A"
    },
    "id": "39a663e5-4eb8-4899-8b93-a61907e6eef3",
    "images": [
      "images/artwork_155_01.jpg"
    ],
    "primaryImage": "images/artwork_155_01.jpg"
  },
  {
    "arcgisGlobalId": "{39BA48B6-2BA2-477D-937D-60A353281296}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43294250400004,
    "longitude": 12.351880749000031,
    "properties": {
      "globalid": "{39BA48B6-2BA2-477D-937D-60A353281296}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": "Gated altar\nNo valid condition assessment",
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 20:34:45+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 10:14:56+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS104"
    },
    "id": "39ba48b6-2ba2-477d-937d-60a353281296",
    "images": [
      "images/artwork_156_01.jpg"
    ],
    "primaryImage": "images/artwork_156_01.jpg"
  },
  {
    "arcgisGlobalId": "{39CDF230-F286-485D-AE35-DBD9AB8BFE56}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.42817796200006,
    "longitude": 12.357467031000056,
    "properties": {
      "globalid": "{39CDF230-F286-485D-AE35-DBD9AB8BFE56}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 14:01:21+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/18 14:01:21+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Castello",
      "monument_code": null
    },
    "id": "39cdf230-f286-485d-ae35-dbd9ab8bfe56",
    "images": [
      "images/artwork_157_01.jpg"
    ],
    "primaryImage": "images/artwork_157_01.jpg"
  },
  {
    "arcgisGlobalId": "{39E95CF0-B0A3-44F7-85C5-3ED38116C211}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43590640700006,
    "longitude": 12.323973505000026,
    "properties": {
      "globalid": "{39E95CF0-B0A3-44F7-85C5-3ED38116C211}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 13:38:29+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/18 13:38:29+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Santa Croce",
      "monument_code": null
    },
    "id": "39e95cf0-b0a3-44f7-85c5-3ed38116c211",
    "images": [
      "images/artwork_158_01.jpg",
      "images/artwork_158_02.jpg"
    ],
    "primaryImage": "images/artwork_158_01.jpg"
  },
  {
    "arcgisGlobalId": "{3A41D946-72B2-4C3F-A143-D59E259ACC56}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.42848049600008,
    "longitude": 12.361024314000076,
    "properties": {
      "globalid": "{3A41D946-72B2-4C3F-A143-D59E259ACC56}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/10 12:45:00+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:56:51+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": null
    },
    "id": "3a41d946-72b2-4c3f-a143-d59e259acc56",
    "images": [
      "images/artwork_159_01.jpg"
    ],
    "primaryImage": "images/artwork_159_01.jpg"
  },
  {
    "arcgisGlobalId": "{3AA7CF98-3BE4-4382-9B18-E7DD3D014E82}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43009663000004,
    "longitude": 12.355435130000046,
    "properties": {
      "globalid": "{3AA7CF98-3BE4-4382-9B18-E7DD3D014E82}",
      "what_type_of_artwork_are_you_lo": "Monuments",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/25 13:35:16+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/27 16:04:28+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS_PUB_C"
    },
    "id": "3aa7cf98-3be4-4382-9b18-e7dd3d014e82",
    "images": [
      "images/artwork_160_01.jpg",
      "images/artwork_160_02.jpg",
      "images/artwork_160_03.jpg"
    ],
    "primaryImage": "images/artwork_160_01.jpg"
  },
  {
    "arcgisGlobalId": "{3AACE86B-9EBB-4B75-B41D-E0D6B42B6472}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.45748974000003,
    "longitude": 12.356817080000042,
    "properties": {
      "globalid": "{3AACE86B-9EBB-4B75-B41D-E0D6B42B6472}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 16:02:55+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 16:02:55+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Murano",
      "monument_code": "LA41"
    },
    "id": "3aace86b-9ebb-4b75-b41d-e0d6b42b6472",
    "images": [
      "images/artwork_161_01.jpg"
    ],
    "primaryImage": "images/artwork_161_01.jpg"
  },
  {
    "arcgisGlobalId": "{3ADB9767-6698-4F8A-98B3-42188A4A73FF}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44319920700008,
    "longitude": 12.331905970000037,
    "properties": {
      "globalid": "{3ADB9767-6698-4F8A-98B3-42188A4A73FF}",
      "what_type_of_artwork_are_you_lo": "Monuments",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:46:05+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/24 11:28:09+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN2320"
    },
    "id": "3adb9767-6698-4f8a-98b3-42188a4a73ff",
    "images": [
      "images/artwork_162_01.jpg"
    ],
    "primaryImage": "images/artwork_162_01.jpg"
  },
  {
    "arcgisGlobalId": "{3C07548E-C83F-4F09-BC9C-6AE6DD1DA7AD}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43738020600006,
    "longitude": 12.336762983000028,
    "properties": {
      "globalid": "{3C07548E-C83F-4F09-BC9C-6AE6DD1DA7AD}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/02 14:55:10+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/02 14:55:10+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM367"
    },
    "id": "3c07548e-c83f-4f09-bc9c-6ae6dd1da7ad",
    "images": [
      "images/artwork_163_01.jpg"
    ],
    "primaryImage": "images/artwork_163_01.jpg"
  },
  {
    "arcgisGlobalId": "{3D968C15-8C2A-48F4-9615-0303E5B02BF3}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.45231411000003,
    "longitude": 12.350521060000062,
    "properties": {
      "globalid": "{3D968C15-8C2A-48F4-9615-0303E5B02BF3}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 16:03:05+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 16:03:05+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Murano",
      "monument_code": "LA5"
    },
    "id": "3d968c15-8c2a-48f4-9615-0303e5b02bf3",
    "images": [
      "images/artwork_164_01.jpg"
    ],
    "primaryImage": "images/artwork_164_01.jpg"
  },
  {
    "arcgisGlobalId": "{3DDAF008-41FF-417F-B87E-9288EE9627C7}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.440302659000054,
    "longitude": 12.339454273000058,
    "properties": {
      "globalid": "{3DDAF008-41FF-417F-B87E-9288EE9627C7}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:48:16+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 14:41:09+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN366"
    },
    "id": "3ddaf008-41ff-417f-b87e-9288ee9627c7",
    "images": [
      "images/artwork_165_01.jpg"
    ],
    "primaryImage": "images/artwork_165_01.jpg"
  },
  {
    "arcgisGlobalId": "{3E8EDBC6-CB37-4A6C-BEEE-1EA384FD553A}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44167332600006,
    "longitude": 12.338240162000034,
    "properties": {
      "globalid": "{3E8EDBC6-CB37-4A6C-BEEE-1EA384FD553A}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/01 15:17:02+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/01 15:17:02+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN308"
    },
    "id": "3e8edbc6-cb37-4a6c-beee-1ea384fd553a",
    "images": [
      "images/artwork_166_01.jpg"
    ],
    "primaryImage": "images/artwork_166_01.jpg"
  },
  {
    "arcgisGlobalId": "{3E9810A3-B569-47E4-9E29-507DB6BD411F}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43660904200004,
    "longitude": 12.334039097000073,
    "properties": {
      "globalid": "{3E9810A3-B569-47E4-9E29-507DB6BD411F}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/02 17:33:03+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/02 17:33:03+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM279B"
    },
    "id": "3e9810a3-b569-47e4-9e29-507db6bd411f",
    "images": [
      "images/artwork_167_01.jpg"
    ],
    "primaryImage": "images/artwork_167_01.jpg"
  },
  {
    "arcgisGlobalId": "{3F35D2E2-9DC7-481F-9DDD-CDC6138C44A6}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.42925190400007,
    "longitude": 12.330961556000034,
    "properties": {
      "globalid": "{3F35D2E2-9DC7-481F-9DDD-CDC6138C44A6}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:33:00+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:33:00+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD038D"
    },
    "id": "3f35d2e2-9dc7-481f-9ddd-cdc6138c44a6",
    "images": [
      "images/artwork_168_01.jpg"
    ],
    "primaryImage": "images/artwork_168_01.jpg"
  },
  {
    "arcgisGlobalId": "{400E4AB5-B590-4AF3-875E-65C0568E6775}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43728198300005,
    "longitude": 12.335562758000037,
    "properties": {
      "globalid": "{400E4AB5-B590-4AF3-875E-65C0568E6775}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 22:10:33+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:43:00+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": null
    },
    "id": "400e4ab5-b590-4af3-875e-65c0568e6775",
    "images": [
      "images/artwork_169_01.jpg"
    ],
    "primaryImage": "images/artwork_169_01.jpg"
  },
  {
    "arcgisGlobalId": "{405F9280-ACB1-437E-81E7-3D213156804C}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44419759200008,
    "longitude": 12.334169733000067,
    "properties": {
      "globalid": "{405F9280-ACB1-437E-81E7-3D213156804C}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/20 13:00:10+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 13:30:41+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN195B"
    },
    "id": "405f9280-acb1-437e-81e7-3d213156804c",
    "images": [
      "images/artwork_170_01.jpg"
    ],
    "primaryImage": "images/artwork_170_01.jpg"
  },
  {
    "arcgisGlobalId": "{4075EFBA-DBD4-473A-AA92-71356DFA82EE}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.41817974000003,
    "longitude": 12.371535720000054,
    "properties": {
      "globalid": "{4075EFBA-DBD4-473A-AA92-71356DFA82EE}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/11 13:41:33+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 17:23:53+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Lido",
      "monument_code": "LA114"
    },
    "id": "4075efba-dbd4-473a-aa92-71356dfa82ee",
    "images": [
      "images/artwork_171_01.jpg"
    ],
    "primaryImage": "images/artwork_171_01.jpg"
  },
  {
    "arcgisGlobalId": "{4091CA2F-24DB-46F6-8C73-126555AD92CB}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.433131855000056,
    "longitude": 12.33948050600003,
    "properties": {
      "globalid": "{4091CA2F-24DB-46F6-8C73-126555AD92CB}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": "Many all over the walls",
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 22:09:17+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:40:23+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": null
    },
    "id": "4091ca2f-24db-46f6-8c73-126555ad92cb",
    "images": [
      "images/artwork_172_01.jpg"
    ],
    "primaryImage": "images/artwork_172_01.jpg"
  },
  {
    "arcgisGlobalId": "{40E3E5EB-854E-4710-8608-756B0800F352}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43877804600004,
    "longitude": 12.342704980000065,
    "properties": {
      "globalid": "{40E3E5EB-854E-4710-8608-756B0800F352}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/20 14:59:37+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 14:41:03+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS388"
    },
    "id": "40e3e5eb-854e-4710-8608-756b0800f352",
    "images": [
      "images/artwork_173_01.jpg"
    ],
    "primaryImage": "images/artwork_173_01.jpg"
  },
  {
    "arcgisGlobalId": "{42685F08-8853-4FC8-9A6B-9B9296729F78}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.429484442000046,
    "longitude": 12.330870774000061,
    "properties": {
      "globalid": "{42685F08-8853-4FC8-9A6B-9B9296729F78}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 16:04:25+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 16:04:25+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD038A"
    },
    "id": "42685f08-8853-4fc8-9a6b-9b9296729f78",
    "images": [
      "images/artwork_174_01.jpg"
    ],
    "primaryImage": "images/artwork_174_01.jpg"
  },
  {
    "arcgisGlobalId": "{42737E41-10E0-4253-AF0B-3281E6FED60C}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.429131280000036,
    "longitude": 12.356781290000072,
    "properties": {
      "globalid": "{42737E41-10E0-4253-AF0B-3281E6FED60C}",
      "what_type_of_artwork_are_you_lo": "Monuments",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/11 13:41:41+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 18:36:33+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS_BIE_A"
    },
    "id": "42737e41-10e0-4253-af0b-3281e6fed60c",
    "images": [
      "images/artwork_175_01.jpg"
    ],
    "primaryImage": "images/artwork_175_01.jpg"
  },
  {
    "arcgisGlobalId": "{44503D48-D4A9-46D3-B140-A0238A84B81D}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44154246100004,
    "longitude": 12.333454027000073,
    "properties": {
      "globalid": "{44503D48-D4A9-46D3-B140-A0238A84B81D}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:45:52+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 13:55:36+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN209"
    },
    "id": "44503d48-d4a9-46d3-b140-a0238a84b81d",
    "images": [
      "images/artwork_176_01.jpg"
    ],
    "primaryImage": "images/artwork_176_01.jpg"
  },
  {
    "arcgisGlobalId": "{44CC1C9C-FD5F-4971-83F4-6C571C08ECD3}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.439434540000036,
    "longitude": 12.340390760000048,
    "properties": {
      "globalid": "{44CC1C9C-FD5F-4971-83F4-6C571C08ECD3}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:46:02+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/23 17:46:02+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Cannaregio",
      "monument_code": null
    },
    "id": "44cc1c9c-fd5f-4971-83f4-6c571c08ecd3",
    "images": [
      "images/artwork_177_01.jpg"
    ],
    "primaryImage": "images/artwork_177_01.jpg"
  },
  {
    "arcgisGlobalId": "{44EA1B29-D64C-4EA0-B3CC-EC68C5511A8E}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43897225300003,
    "longitude": 12.32105180700006,
    "properties": {
      "globalid": "{44EA1B29-D64C-4EA0-B3CC-EC68C5511A8E}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 13:36:00+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/18 13:36:00+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Santa Croce",
      "monument_code": null
    },
    "id": "44ea1b29-d64c-4ea0-b3cc-ec68c5511a8e",
    "images": [
      "images/artwork_178_01.jpg",
      "images/artwork_178_02.jpg"
    ],
    "primaryImage": "images/artwork_178_01.jpg"
  },
  {
    "arcgisGlobalId": "{45665E69-FE79-4101-9A45-7D3478675EF6}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44139989000007,
    "longitude": 12.333916900000077,
    "properties": {
      "globalid": "{45665E69-FE79-4101-9A45-7D3478675EF6}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:45:43+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 15:31:33+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN228"
    },
    "id": "45665e69-fe79-4101-9a45-7d3478675ef6",
    "images": [
      "images/artwork_179_01.jpg"
    ],
    "primaryImage": "images/artwork_179_01.jpg"
  },
  {
    "arcgisGlobalId": "{45F75B84-5EE8-4084-8A69-9E4E44E009F6}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.424107794000065,
    "longitude": 12.339485762000038,
    "properties": {
      "globalid": "{45F75B84-5EE8-4084-8A69-9E4E44E009F6}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/12 14:16:36+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:56:32+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Guidecca",
      "monument_code": null
    },
    "id": "45f75b84-5ee8-4084-8a69-9e4e44e009f6",
    "images": [
      "images/artwork_180_01.jpg"
    ],
    "primaryImage": "images/artwork_180_01.jpg"
  },
  {
    "arcgisGlobalId": "{4627C0A0-7ABF-45BA-B3A8-6E85C7C56315}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44344056700004,
    "longitude": 12.338674802000071,
    "properties": {
      "globalid": "{4627C0A0-7ABF-45BA-B3A8-6E85C7C56315}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:47:13+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 14:25:16+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN328"
    },
    "id": "4627c0a0-7abf-45ba-b3a8-6e85c7c56315",
    "images": [
      "images/artwork_181_01.jpg"
    ],
    "primaryImage": "images/artwork_181_01.jpg"
  },
  {
    "arcgisGlobalId": "{4636E353-3E46-42D2-9364-FE318942ECF1}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43535842000006,
    "longitude": 12.34915108000007,
    "properties": {
      "globalid": "{4636E353-3E46-42D2-9364-FE318942ECF1}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 17:41:25+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/18 17:41:25+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Castello",
      "monument_code": null
    },
    "id": "4636e353-3e46-42d2-9364-fe318942ecf1",
    "images": [
      "images/artwork_182_01.jpg"
    ],
    "primaryImage": "images/artwork_182_01.jpg"
  },
  {
    "arcgisGlobalId": "{4652E559-E820-493D-8E4C-82CCE112E373}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.438069590000055,
    "longitude": 12.33499973000005,
    "properties": {
      "globalid": "{4652E559-E820-493D-8E4C-82CCE112E373}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/11 13:42:22+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 13:27:06+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": "SP059B"
    },
    "id": "4652e559-e820-493d-8e4c-82cce112e373",
    "images": [
      "images/artwork_183_01.jpg"
    ],
    "primaryImage": "images/artwork_183_01.jpg"
  },
  {
    "arcgisGlobalId": "{4664476D-D5F1-4826-8F5B-77BD65512626}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43015557000007,
    "longitude": 12.35595703000007,
    "properties": {
      "globalid": "{4664476D-D5F1-4826-8F5B-77BD65512626}",
      "what_type_of_artwork_are_you_lo": "Monuments",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/11 13:41:46+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 18:43:05+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS_PUB_I"
    },
    "id": "4664476d-d5f1-4826-8f5b-77bd65512626",
    "images": [
      "images/artwork_184_01.jpg"
    ],
    "primaryImage": "images/artwork_184_01.jpg"
  },
  {
    "arcgisGlobalId": "{46F3D167-2A8A-44E4-ACCF-02728EE01CBE}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44035308000008,
    "longitude": 12.338228860000072,
    "properties": {
      "globalid": "{46F3D167-2A8A-44E4-ACCF-02728EE01CBE}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:45:58+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 14:34:43+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN281C"
    },
    "id": "46f3d167-2a8a-44e4-accf-02728ee01cbe",
    "images": [
      "images/artwork_185_01.jpg"
    ],
    "primaryImage": "images/artwork_185_01.jpg"
  },
  {
    "arcgisGlobalId": "{47213C70-78C6-426B-A61C-0A24812C1CD6}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.425247220000074,
    "longitude": 12.325232700000072,
    "properties": {
      "globalid": "{47213C70-78C6-426B-A61C-0A24812C1CD6}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/05 12:46:08+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:47:49+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Guidecca",
      "monument_code": null
    },
    "id": "47213c70-78c6-426b-a61c-0a24812c1cd6",
    "images": [
      "images/artwork_186_01.jpg"
    ],
    "primaryImage": "images/artwork_186_01.jpg"
  },
  {
    "arcgisGlobalId": "{476B750B-2830-4669-A762-47C0CBF18895}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.498258245000045,
    "longitude": 12.418598491000068,
    "properties": {
      "globalid": "{476B750B-2830-4669-A762-47C0CBF18895}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/17 18:58:34+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 19:33:20+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Torcello",
      "monument_code": "LA101"
    },
    "id": "476b750b-2830-4669-a762-47c0cbf18895",
    "images": [
      "images/artwork_187_01.jpg"
    ],
    "primaryImage": "images/artwork_187_01.jpg"
  },
  {
    "arcgisGlobalId": "{47733707-738D-4EEF-AFD0-8471D95F282E}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44161409000003,
    "longitude": 12.338116400000047,
    "properties": {
      "globalid": "{47733707-738D-4EEF-AFD0-8471D95F282E}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:45:57+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/23 17:45:57+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Cannaregio",
      "monument_code": null
    },
    "id": "47733707-738d-4eef-afd0-8471d95f282e",
    "images": [
      "images/artwork_188_01.jpg"
    ],
    "primaryImage": "images/artwork_188_01.jpg"
  },
  {
    "arcgisGlobalId": "{47787E0A-0467-405D-8B5A-5ADFC000E3FB}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.42579046000003,
    "longitude": 12.361059820000037,
    "properties": {
      "globalid": "{47787E0A-0467-405D-8B5A-5ADFC000E3FB}",
      "what_type_of_artwork_are_you_lo": "Monuments",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/25 13:35:50+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/25 14:18:26+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS_RIM_B"
    },
    "id": "47787e0a-0467-405d-8b5a-5adfc000e3fb",
    "images": [
      "images/artwork_189_01.jpg",
      "images/artwork_189_02.jpg",
      "images/artwork_189_03.jpg",
      "images/artwork_189_04.jpg"
    ],
    "primaryImage": "images/artwork_189_01.jpg"
  },
  {
    "arcgisGlobalId": "{48500D82-43E9-4DF9-A5B1-F0C5B2E3A881}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43845587000004,
    "longitude": 12.334860440000057,
    "properties": {
      "globalid": "{48500D82-43E9-4DF9-A5B1-F0C5B2E3A881}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/11 13:42:27+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 13:34:57+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": "SP062"
    },
    "id": "48500d82-43e9-4df9-a5b1-f0c5b2e3a881",
    "images": [
      "images/artwork_190_01.jpg"
    ],
    "primaryImage": "images/artwork_190_01.jpg"
  },
  {
    "arcgisGlobalId": "{48991F91-0BFE-4855-A319-FE75FCBA538D}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.430672998000034,
    "longitude": 12.331128297000078,
    "properties": {
      "globalid": "{48991F91-0BFE-4855-A319-FE75FCBA538D}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:32:26+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:32:26+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD070"
    },
    "id": "48991f91-0bfe-4855-a319-fe75fcba538d",
    "images": [
      "images/artwork_191_01.jpg"
    ],
    "primaryImage": "images/artwork_191_01.jpg"
  },
  {
    "arcgisGlobalId": "{489F3EC1-A017-439D-BF06-F90D35A71621}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.42942888300007,
    "longitude": 12.356426161000059,
    "properties": {
      "globalid": "{489F3EC1-A017-439D-BF06-F90D35A71621}",
      "what_type_of_artwork_are_you_lo": "Monuments",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/02 17:04:04+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/02 17:04:04+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Castello",
      "monument_code": null
    },
    "id": "489f3ec1-a017-439d-bf06-f90d35a71621",
    "images": [
      "images/artwork_192_01.jpg"
    ],
    "primaryImage": "images/artwork_192_01.jpg"
  },
  {
    "arcgisGlobalId": "{490C0E1A-8B2E-42B4-8E19-61F5DE30AB29}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.437498090000076,
    "longitude": 12.33165665000007,
    "properties": {
      "globalid": "{490C0E1A-8B2E-42B4-8E19-61F5DE30AB29}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/11 13:42:05+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 16:06:59+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": "SP158"
    },
    "id": "490c0e1a-8b2e-42b4-8e19-61f5de30ab29",
    "images": [
      "images/artwork_193_01.jpg"
    ],
    "primaryImage": "images/artwork_193_01.jpg"
  },
  {
    "arcgisGlobalId": "{492B51BE-A35F-4097-8774-679D399938A7}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.437869094000064,
    "longitude": 12.33244220000006,
    "properties": {
      "globalid": "{492B51BE-A35F-4097-8774-679D399938A7}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:26:12+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 20:58:51+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": "SP120B"
    },
    "id": "492b51be-a35f-4097-8774-679d399938a7",
    "images": [
      "images/artwork_194_01.jpg"
    ],
    "primaryImage": "images/artwork_194_01.jpg"
  },
  {
    "arcgisGlobalId": "{49424E31-DE07-4A9C-A84E-B59682FEF4C9}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43674751000003,
    "longitude": 12.325471873000026,
    "properties": {
      "globalid": "{49424E31-DE07-4A9C-A84E-B59682FEF4C9}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/11 13:00:40+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 17:54:55+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": "SP355"
    },
    "id": "49424e31-de07-4a9c-a84e-b59682fef4c9",
    "images": [
      "images/artwork_195_01.jpg"
    ],
    "primaryImage": "images/artwork_195_01.jpg"
  },
  {
    "arcgisGlobalId": "{4965E862-AAE7-471C-B387-43752BB842C4}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43207239600008,
    "longitude": 12.354830693000054,
    "properties": {
      "globalid": "{4965E862-AAE7-471C-B387-43752BB842C4}",
      "what_type_of_artwork_are_you_lo": "Monuments",
      "artist": null,
      "artworks_date": null,
      "general_notes": "Francesco Querini",
      "_3d_model_captured": "Yes",
      "CreationDate": "2026/11/18 20:34:15+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/24 11:14:03+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS_GAR"
    },
    "id": "4965e862-aae7-471c-b387-43752bb842c4",
    "images": [
      "images/artwork_196_01.jpg",
      "images/artwork_196_02.jpg"
    ],
    "primaryImage": "images/artwork_196_01.jpg"
  },
  {
    "arcgisGlobalId": "{49A3DD4A-BBF4-43CB-8D86-FA0BEBD739CD}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43484505500004,
    "longitude": 12.336651654000036,
    "properties": {
      "globalid": "{49A3DD4A-BBF4-43CB-8D86-FA0BEBD739CD}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 22:11:02+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 13:44:25+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM068"
    },
    "id": "49a3dd4a-bbf4-43cb-8d86-fa0bebd739cd",
    "images": [
      "images/artwork_197_01.jpg"
    ],
    "primaryImage": "images/artwork_197_01.jpg"
  },
  {
    "arcgisGlobalId": "{49AEE689-7642-4D79-90BA-1351B4374EF0}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43527124700006,
    "longitude": 12.340584857000067,
    "properties": {
      "globalid": "{49AEE689-7642-4D79-90BA-1351B4374EF0}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 22:09:49+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:41:14+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": null
    },
    "id": "49aee689-7642-4d79-90ba-1351b4374ef0",
    "images": [
      "images/artwork_198_01.jpg"
    ],
    "primaryImage": "images/artwork_198_01.jpg"
  },
  {
    "arcgisGlobalId": "{49E7A780-D41B-40A9-BCCE-19E64CC60DD1}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.445087829000045,
    "longitude": 12.321380572000066,
    "properties": {
      "globalid": "{49E7A780-D41B-40A9-BCCE-19E64CC60DD1}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": "It’s an altar but preserve nice has it as a statue ",
      "_3d_model_captured": null,
      "CreationDate": "2026/11/18 11:04:26+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/18 11:04:26+00",
      "Editor": "v26b.MONU_serendpt",
      "region": null,
      "monument_code": null
    },
    "id": "49e7a780-d41b-40a9-bcce-19e64cc60dd1",
    "images": [
      "images/artwork_199_01.jpg"
    ],
    "primaryImage": "images/artwork_199_01.jpg"
  },
  {
    "arcgisGlobalId": "{4A19A0E6-33A4-4EAC-98A5-2BA4535819B1}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43481070200005,
    "longitude": 12.340577565000046,
    "properties": {
      "globalid": "{4A19A0E6-33A4-4EAC-98A5-2BA4535819B1}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 22:09:46+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 13:21:17+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM028"
    },
    "id": "4a19a0e6-33a4-4eac-98a5-2ba4535819b1",
    "images": [
      "images/artwork_200_01.jpg"
    ],
    "primaryImage": "images/artwork_200_01.jpg"
  },
  {
    "arcgisGlobalId": "{4A3F1C57-2342-4B45-B5CE-1300A911664B}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.42840859000006,
    "longitude": 12.357074330000046,
    "properties": {
      "globalid": "{4A3F1C57-2342-4B45-B5CE-1300A911664B}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/11 13:41:35+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 15:32:47+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS_BIE_D"
    },
    "id": "4a3f1c57-2342-4b45-b5ce-1300a911664b",
    "images": [
      "images/artwork_201_01.jpg"
    ],
    "primaryImage": "images/artwork_201_01.jpg"
  },
  {
    "arcgisGlobalId": "{4A42C5C6-3728-433A-B901-7636FCB805FD}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.435959479000076,
    "longitude": 12.327486373000056,
    "properties": {
      "globalid": "{4A42C5C6-3728-433A-B901-7636FCB805FD}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/12 14:17:20+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 17:30:37+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": "SP323"
    },
    "id": "4a42c5c6-3728-433a-b901-7636fcb805fd",
    "images": [
      "images/artwork_202_01.jpg"
    ],
    "primaryImage": "images/artwork_202_01.jpg"
  },
  {
    "arcgisGlobalId": "{4A5B06B2-C3EE-46A6-9364-BA4DB644A79E}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.429793966000034,
    "longitude": 12.355536327000038,
    "properties": {
      "globalid": "{4A5B06B2-C3EE-46A6-9364-BA4DB644A79E}",
      "what_type_of_artwork_are_you_lo": "Monuments",
      "artist": null,
      "artworks_date": null,
      "general_notes": "Giorgio Emo Capodilista",
      "_3d_model_captured": "Yes",
      "CreationDate": "2026/11/18 13:43:57+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/24 11:09:47+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS_PUB_E"
    },
    "id": "4a5b06b2-c3ee-46a6-9364-ba4db644a79e",
    "images": [
      "images/artwork_203_01.jpg"
    ],
    "primaryImage": "images/artwork_203_01.jpg"
  },
  {
    "arcgisGlobalId": "{4AE89562-24EB-472B-8883-DFF3633B73C9}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.443392964000054,
    "longitude": 12.338639176000072,
    "properties": {
      "globalid": "{4AE89562-24EB-472B-8883-DFF3633B73C9}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:47:16+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/23 17:47:16+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Cannaregio",
      "monument_code": null
    },
    "id": "4ae89562-24eb-472b-8883-dff3633b73c9",
    "images": [
      "images/artwork_204_01.jpg"
    ],
    "primaryImage": "images/artwork_204_01.jpg"
  },
  {
    "arcgisGlobalId": "{4AFFC815-9DB9-4A07-BCD1-15038AF77E0A}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.484492759000034,
    "longitude": 12.418930209000052,
    "properties": {
      "globalid": "{4AFFC815-9DB9-4A07-BCD1-15038AF77E0A}",
      "what_type_of_artwork_are_you_lo": "Monuments",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "Yes",
      "CreationDate": "2026/11/17 19:16:15+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:34:39+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Burano",
      "monument_code": null
    },
    "id": "4affc815-9db9-4a07-bcd1-15038af77e0a",
    "images": [
      "images/artwork_205_01.jpg"
    ],
    "primaryImage": "images/artwork_205_01.jpg"
  },
  {
    "arcgisGlobalId": "{4B96C507-45B4-42FF-B93E-6EA95D9BB501}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.432417876000045,
    "longitude": 12.316026861000068,
    "properties": {
      "globalid": "{4B96C507-45B4-42FF-B93E-6EA95D9BB501}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:33:53+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:33:53+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD195"
    },
    "id": "4b96c507-45b4-42ff-b93e-6ea95d9bb501",
    "images": [
      "images/artwork_206_01.jpg"
    ],
    "primaryImage": "images/artwork_206_01.jpg"
  },
  {
    "arcgisGlobalId": "{4BC5DEB7-0889-4B65-9465-AA1856C1319F}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.438905316000046,
    "longitude": 12.34221395000003,
    "properties": {
      "globalid": "{4BC5DEB7-0889-4B65-9465-AA1856C1319F}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/01 15:16:25+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/01 19:56:01+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS401B"
    },
    "id": "4bc5deb7-0889-4b65-9465-aa1856c1319f",
    "images": [
      "images/artwork_207_01.jpg"
    ],
    "primaryImage": "images/artwork_207_01.jpg"
  },
  {
    "arcgisGlobalId": "{4C387B25-B23C-4739-94AD-2715114841DB}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43419216400008,
    "longitude": 12.358952272000067,
    "properties": {
      "globalid": "{4C387B25-B23C-4739-94AD-2715114841DB}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 20:34:33+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 10:05:34+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS008"
    },
    "id": "4c387b25-b23c-4739-94ad-2715114841db",
    "images": [
      "images/artwork_208_01.jpg"
    ],
    "primaryImage": "images/artwork_208_01.jpg"
  },
  {
    "arcgisGlobalId": "{4C48477F-AE70-42E3-8907-D3619F89F657}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43782496400007,
    "longitude": 12.332243333000065,
    "properties": {
      "globalid": "{4C48477F-AE70-42E3-8907-D3619F89F657}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:26:00+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:26:00+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Polo",
      "monument_code": "SP124"
    },
    "id": "4c48477f-ae70-42e3-8907-d3619f89f657",
    "images": [
      "images/artwork_209_01.jpg"
    ],
    "primaryImage": "images/artwork_209_01.jpg"
  },
  {
    "arcgisGlobalId": "{4C785D10-3F20-4E58-B587-0B7B4602D5F1}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43498714000003,
    "longitude": 12.323249799000052,
    "properties": {
      "globalid": "{4C785D10-3F20-4E58-B587-0B7B4602D5F1}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:34:27+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:34:27+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD330"
    },
    "id": "4c785d10-3f20-4e58-b587-0b7b4602d5f1",
    "images": [
      "images/artwork_210_01.jpg"
    ],
    "primaryImage": "images/artwork_210_01.jpg"
  },
  {
    "arcgisGlobalId": "{4C9B4F72-1166-4A7B-BF4A-570BA83068AF}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.42901424000007,
    "longitude": 12.356927150000047,
    "properties": {
      "globalid": "{4C9B4F72-1166-4A7B-BF4A-570BA83068AF}",
      "what_type_of_artwork_are_you_lo": "Monuments",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/11 13:41:38+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 18:35:00+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS_PUB_V"
    },
    "id": "4c9b4f72-1166-4a7b-bf4a-570ba83068af",
    "images": [
      "images/artwork_211_01.jpg"
    ],
    "primaryImage": "images/artwork_211_01.jpg"
  },
  {
    "arcgisGlobalId": "{4D7CC352-8EAE-421E-B283-3DD6426064CF}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43343559700003,
    "longitude": 12.322578318000069,
    "properties": {
      "globalid": "{4D7CC352-8EAE-421E-B283-3DD6426064CF}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:34:23+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:34:23+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD250"
    },
    "id": "4d7cc352-8eae-421e-b283-3dd6426064cf",
    "images": [
      "images/artwork_212_01.jpg"
    ],
    "primaryImage": "images/artwork_212_01.jpg"
  },
  {
    "arcgisGlobalId": "{4EBD3FC8-CE24-4665-AA61-EA35F29EF357}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.435055670000054,
    "longitude": 12.338652062000051,
    "properties": {
      "globalid": "{4EBD3FC8-CE24-4665-AA61-EA35F29EF357}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/02 14:54:33+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/02 14:54:33+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM010"
    },
    "id": "4ebd3fc8-ce24-4665-aa61-ea35f29ef357",
    "images": [
      "images/artwork_213_01.jpg"
    ],
    "primaryImage": "images/artwork_213_01.jpg"
  },
  {
    "arcgisGlobalId": "{4EC5DAD4-31B1-4130-AF28-4854A99972E9}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43645171700007,
    "longitude": 12.34225540600005,
    "properties": {
      "globalid": "{4EC5DAD4-31B1-4130-AF28-4854A99972E9}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/20 15:00:51+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 11:05:39+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS278"
    },
    "id": "4ec5dad4-31b1-4130-af28-4854a99972e9",
    "images": [
      "images/artwork_214_01.jpg"
    ],
    "primaryImage": "images/artwork_214_01.jpg"
  },
  {
    "arcgisGlobalId": "{4F0277DE-436F-49E1-A354-A4AD9375AB5D}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44743841800005,
    "longitude": 12.328694651000035,
    "properties": {
      "globalid": "{4F0277DE-436F-49E1-A354-A4AD9375AB5D}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/18 11:04:52+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 12:46:33+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN160"
    },
    "id": "4f0277de-436f-49e1-a354-a4ad9375ab5d",
    "images": [
      "images/artwork_215_01.jpg"
    ],
    "primaryImage": "images/artwork_215_01.jpg"
  },
  {
    "arcgisGlobalId": "{4FA94C3B-854A-4CA8-ABB0-9493A9B4E55E}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43440317000005,
    "longitude": 12.330128173000048,
    "properties": {
      "globalid": "{4FA94C3B-854A-4CA8-ABB0-9493A9B4E55E}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/02 17:33:35+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/02 17:33:35+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM211"
    },
    "id": "4fa94c3b-854a-4ca8-abb0-9493a9b4e55e",
    "images": [
      "images/artwork_216_01.jpg"
    ],
    "primaryImage": "images/artwork_216_01.jpg"
  },
  {
    "arcgisGlobalId": "{4FAE027C-3E7B-489A-AD4A-42A65C31EACD}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.438198225000065,
    "longitude": 12.33257055000007,
    "properties": {
      "globalid": "{4FAE027C-3E7B-489A-AD4A-42A65C31EACD}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:26:27+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:26:27+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Polo",
      "monument_code": "SP130"
    },
    "id": "4fae027c-3e7b-489a-ad4a-42a65c31eacd",
    "images": [
      "images/artwork_217_01.jpg"
    ],
    "primaryImage": "images/artwork_217_01.jpg"
  },
  {
    "arcgisGlobalId": "{4FDC63B1-603E-4733-BECE-9C15C889431E}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43107377800004,
    "longitude": 12.32845237500004,
    "properties": {
      "globalid": "{4FDC63B1-603E-4733-BECE-9C15C889431E}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:33:08+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:33:08+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD094A"
    },
    "id": "4fdc63b1-603e-4733-bece-9c15c889431e",
    "images": [
      "images/artwork_218_01.jpg"
    ],
    "primaryImage": "images/artwork_218_01.jpg"
  },
  {
    "arcgisGlobalId": "{4FF56EC8-6B69-496F-83F8-9E06B262ED52}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.42775100400007,
    "longitude": 12.361398741000073,
    "properties": {
      "globalid": "{4FF56EC8-6B69-496F-83F8-9E06B262ED52}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/12 14:17:02+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:57:11+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": null
    },
    "id": "4ff56ec8-6b69-496f-83f8-9e06b262ed52",
    "images": [
      "images/artwork_219_01.jpg"
    ],
    "primaryImage": "images/artwork_219_01.jpg"
  },
  {
    "arcgisGlobalId": "{4FFD1B13-2485-4248-99CE-FE51C2D72BE5}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43009911000007,
    "longitude": 12.357942510000044,
    "properties": {
      "globalid": "{4FFD1B13-2485-4248-99CE-FE51C2D72BE5}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/11 13:41:54+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:53:06+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": null
    },
    "id": "4ffd1b13-2485-4248-99ce-fe51c2d72be5",
    "images": [
      "images/artwork_220_01.jpg"
    ],
    "primaryImage": "images/artwork_220_01.jpg"
  },
  {
    "arcgisGlobalId": "{50890632-4A01-48BA-AB16-B8850A28FF9C}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43725347600008,
    "longitude": 12.32809435200005,
    "properties": {
      "globalid": "{50890632-4A01-48BA-AB16-B8850A28FF9C}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": "Encased in plastic",
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:27:31+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:27:31+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Polo",
      "monument_code": "SP298"
    },
    "id": "50890632-4a01-48ba-ab16-b8850a28ff9c",
    "images": [
      "images/artwork_221_01.jpg"
    ],
    "primaryImage": "images/artwork_221_01.jpg"
  },
  {
    "arcgisGlobalId": "{508BD90A-76E1-4C27-A58B-3104A1171179}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43873595300005,
    "longitude": 12.339789603000042,
    "properties": {
      "globalid": "{508BD90A-76E1-4C27-A58B-3104A1171179}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/20 14:34:13+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 11:01:32+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS366"
    },
    "id": "508bd90a-76e1-4c27-a58b-3104a1171179",
    "images": [
      "images/artwork_222_01.jpg"
    ],
    "primaryImage": "images/artwork_222_01.jpg"
  },
  {
    "arcgisGlobalId": "{5099AF4E-A67F-4876-951B-2E9FA46BB6D4}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43536247000003,
    "longitude": 12.332697750000023,
    "properties": {
      "globalid": "{5099AF4E-A67F-4876-951B-2E9FA46BB6D4}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 15:30:20+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 13:33:30+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM263"
    },
    "id": "5099af4e-a67f-4876-951b-2e9fa46bb6d4",
    "images": [
      "images/artwork_223_01.jpg"
    ],
    "primaryImage": "images/artwork_223_01.jpg"
  },
  {
    "arcgisGlobalId": "{50E37351-D784-492F-86BF-C4521D6365D4}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44093606000007,
    "longitude": 12.334766880000075,
    "properties": {
      "globalid": "{50E37351-D784-492F-86BF-C4521D6365D4}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:45:41+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 15:29:43+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN261"
    },
    "id": "50e37351-d784-492f-86bf-c4521d6365d4",
    "images": [
      "images/artwork_224_01.jpg"
    ],
    "primaryImage": "images/artwork_224_01.jpg"
  },
  {
    "arcgisGlobalId": "{524A3079-4F2F-424F-B874-BC40E4A3AC5C}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.45351280600005,
    "longitude": 12.351858510000056,
    "properties": {
      "globalid": "{524A3079-4F2F-424F-B874-BC40E4A3AC5C}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/03 17:22:42+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:23:25+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Murano",
      "monument_code": null
    },
    "id": "524a3079-4f2f-424f-b874-bc40e4a3ac5c",
    "images": [
      "images/artwork_225_01.jpg"
    ],
    "primaryImage": "images/artwork_225_01.jpg"
  },
  {
    "arcgisGlobalId": "{525FB39B-98F9-4B34-BF23-D173CD228CBD}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43362329000007,
    "longitude": 12.328054560000055,
    "properties": {
      "globalid": "{525FB39B-98F9-4B34-BF23-D173CD228CBD}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 15:26:54+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 14:07:44+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM188A"
    },
    "id": "525fb39b-98f9-4b34-bf23-d173cd228cbd",
    "images": [
      "images/artwork_226_01.jpg"
    ],
    "primaryImage": "images/artwork_226_01.jpg"
  },
  {
    "arcgisGlobalId": "{5283C59A-81DA-4141-954D-5D1B75084123}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43556341900006,
    "longitude": 12.346102400000063,
    "properties": {
      "globalid": "{5283C59A-81DA-4141-954D-5D1B75084123}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/02 17:24:31+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/02 17:24:31+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Castello",
      "monument_code": "CS196B"
    },
    "id": "5283c59a-81da-4141-954d-5d1b75084123",
    "images": [
      "images/artwork_227_01.jpg"
    ],
    "primaryImage": "images/artwork_227_01.jpg"
  },
  {
    "arcgisGlobalId": "{53079556-E470-477C-8AC3-76D02EED2D33}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44522493100004,
    "longitude": 12.329353956000034,
    "properties": {
      "globalid": "{53079556-E470-477C-8AC3-76D02EED2D33}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/18 11:45:19+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 15:48:06+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN139"
    },
    "id": "53079556-e470-477c-8ac3-76d02eed2d33",
    "images": [
      "images/artwork_228_01.jpg"
    ],
    "primaryImage": "images/artwork_228_01.jpg"
  },
  {
    "arcgisGlobalId": "{530F3CEC-446A-49B6-B3E6-62E3ABF471D3}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.441518862000066,
    "longitude": 12.335422530000073,
    "properties": {
      "globalid": "{530F3CEC-446A-49B6-B3E6-62E3ABF471D3}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:45:39+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 15:24:36+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN246A"
    },
    "id": "530f3cec-446a-49b6-b3e6-62e3abf471d3",
    "images": [
      "images/artwork_229_01.jpg"
    ],
    "primaryImage": "images/artwork_229_01.jpg"
  },
  {
    "arcgisGlobalId": "{536861EF-A599-4F03-9554-6A4F29141EEB}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43698259000007,
    "longitude": 12.329457771000023,
    "properties": {
      "globalid": "{536861EF-A599-4F03-9554-6A4F29141EEB}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/29 17:03:56+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 17:03:56+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Polo",
      "monument_code": "SP227A"
    },
    "id": "536861ef-a599-4f03-9554-6a4f29141eeb",
    "images": [
      "images/artwork_230_01.jpg"
    ],
    "primaryImage": "images/artwork_230_01.jpg"
  },
  {
    "arcgisGlobalId": "{53A4E7EF-BDF3-4AF8-8DCD-A0B39FB6C85F}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43604528800006,
    "longitude": 12.335885808000057,
    "properties": {
      "globalid": "{53A4E7EF-BDF3-4AF8-8DCD-A0B39FB6C85F}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/02 17:33:07+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/02 17:33:07+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM323"
    },
    "id": "53a4e7ef-bdf3-4af8-8dcd-a0b39fb6c85f",
    "images": [
      "images/artwork_231_01.jpg"
    ],
    "primaryImage": "images/artwork_231_01.jpg"
  },
  {
    "arcgisGlobalId": "{543D7392-844D-4E73-9D43-2C64745C2A34}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43832984000005,
    "longitude": 12.336192410000024,
    "properties": {
      "globalid": "{543D7392-844D-4E73-9D43-2C64745C2A34}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/11 13:42:35+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:59:28+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": null
    },
    "id": "543d7392-844d-4e73-9d43-2c64745c2a34",
    "images": [
      "images/artwork_232_01.jpg"
    ],
    "primaryImage": "images/artwork_232_01.jpg"
  },
  {
    "arcgisGlobalId": "{548B1880-6071-4D26-80A4-1379FAB8CF15}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43946294300008,
    "longitude": 12.341474309000034,
    "properties": {
      "globalid": "{548B1880-6071-4D26-80A4-1379FAB8CF15}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/01 15:15:43+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/01 15:15:43+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CS408B"
    },
    "id": "548b1880-6071-4d26-80a4-1379fab8cf15",
    "images": [
      "images/artwork_233_01.jpg"
    ],
    "primaryImage": "images/artwork_233_01.jpg"
  },
  {
    "arcgisGlobalId": "{549C4677-DE1B-4A99-92D3-7CA1C25CA4C3}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43273257000004,
    "longitude": 12.32817244000006,
    "properties": {
      "globalid": "{549C4677-DE1B-4A99-92D3-7CA1C25CA4C3}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 15:27:17+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:47:40+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": null
    },
    "id": "549c4677-de1b-4a99-92d3-7ca1c25ca4c3",
    "images": [
      "images/artwork_234_01.jpg"
    ],
    "primaryImage": "images/artwork_234_01.jpg"
  },
  {
    "arcgisGlobalId": "{54E00073-6D66-4582-A228-61A4AA25D774}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44127069900003,
    "longitude": 12.330389097000023,
    "properties": {
      "globalid": "{54E00073-6D66-4582-A228-61A4AA25D774}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:26:35+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:26:35+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Santa Croce",
      "monument_code": "SC169"
    },
    "id": "54e00073-6d66-4582-a228-61a4aa25d774",
    "images": [
      "images/artwork_235_01.jpg"
    ],
    "primaryImage": "images/artwork_235_01.jpg"
  },
  {
    "arcgisGlobalId": "{54E58F89-9DC7-4F46-9D42-EF3437EBD036}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43300685500003,
    "longitude": 12.336411830000031,
    "properties": {
      "globalid": "{54E58F89-9DC7-4F46-9D42-EF3437EBD036}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": "possibly come back w selfie stick",
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 22:09:06+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:39:59+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": null
    },
    "id": "54e58f89-9dc7-4f46-9d42-ef3437ebd036",
    "images": [
      "images/artwork_236_01.jpg"
    ],
    "primaryImage": "images/artwork_236_01.jpg"
  },
  {
    "arcgisGlobalId": "{5512AB32-694F-418E-B496-7612B1F5B63F}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43787227200005,
    "longitude": 12.332357212000034,
    "properties": {
      "globalid": "{5512AB32-694F-418E-B496-7612B1F5B63F}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:26:16+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 21:00:25+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": "SP122"
    },
    "id": "5512ab32-694f-418e-b496-7612b1f5b63f",
    "images": [
      "images/artwork_237_01.jpg"
    ],
    "primaryImage": "images/artwork_237_01.jpg"
  },
  {
    "arcgisGlobalId": "{55295E18-B3AF-4897-BACC-4C0C4578EC48}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43476597200004,
    "longitude": 12.350098261000028,
    "properties": {
      "globalid": "{55295E18-B3AF-4897-BACC-4C0C4578EC48}",
      "what_type_of_artwork_are_you_lo": "Monuments",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 18:17:21+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 18:17:21+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Castello",
      "monument_code": "CS2380D"
    },
    "id": "55295e18-b3af-4897-bacc-4c0c4578ec48",
    "images": [
      "images/artwork_238_01.jpg"
    ],
    "primaryImage": "images/artwork_238_01.jpg"
  },
  {
    "arcgisGlobalId": "{5543C792-7A1F-43E0-B686-23DC856FA742}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43639605000004,
    "longitude": 12.34899493000006,
    "properties": {
      "globalid": "{5543C792-7A1F-43E0-B686-23DC856FA742}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": "Only the statue is relevant here",
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 17:41:38+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 10:58:42+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS141"
    },
    "id": "5543c792-7a1f-43e0-b686-23dc856fa742",
    "images": [
      "images/artwork_239_01.jpg"
    ],
    "primaryImage": "images/artwork_239_01.jpg"
  },
  {
    "arcgisGlobalId": "{58CCB3BD-B647-4AE8-99E8-8181404D91FC}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.436848558000065,
    "longitude": 12.329617184000028,
    "properties": {
      "globalid": "{58CCB3BD-B647-4AE8-99E8-8181404D91FC}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/11 13:01:30+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:48:23+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": null
    },
    "id": "58ccb3bd-b647-4ae8-99e8-8181404d91fc",
    "images": [
      "images/artwork_240_01.jpg"
    ],
    "primaryImage": "images/artwork_240_01.jpg"
  },
  {
    "arcgisGlobalId": "{58F415DB-EAEA-4C56-B0BC-E57A7508C7DD}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44066322000003,
    "longitude": 12.32244898700003,
    "properties": {
      "globalid": "{58F415DB-EAEA-4C56-B0BC-E57A7508C7DD}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 13:44:37+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 13:58:32+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Santa Croce",
      "monument_code": "SC068B"
    },
    "id": "58f415db-eaea-4c56-b0bc-e57a7508c7dd",
    "images": [
      "images/artwork_241_01.jpg"
    ],
    "primaryImage": "images/artwork_241_01.jpg"
  },
  {
    "arcgisGlobalId": "{58F87B37-01B6-4B2E-852E-16FDEA40833F}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43591537100008,
    "longitude": 12.338740114000075,
    "properties": {
      "globalid": "{58F87B37-01B6-4B2E-852E-16FDEA40833F}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/02 14:55:00+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/02 14:55:00+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM043"
    },
    "id": "58f87b37-01b6-4b2e-852e-16fdea40833f",
    "images": [
      "images/artwork_242_01.jpg"
    ],
    "primaryImage": "images/artwork_242_01.jpg"
  },
  {
    "arcgisGlobalId": "{5952C070-0D93-408C-9BEF-2B570C74FACA}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43472631000003,
    "longitude": 12.349967540000023,
    "properties": {
      "globalid": "{5952C070-0D93-408C-9BEF-2B570C74FACA}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/25 13:35:55+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 18:32:42+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": null
    },
    "id": "5952c070-0d93-408c-9bef-2b570c74faca",
    "images": [
      "images/artwork_243_01.jpg"
    ],
    "primaryImage": "images/artwork_243_01.jpg"
  },
  {
    "arcgisGlobalId": "{595C3A20-11A5-454E-BBD2-8C1DE22388F0}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.41807674000006,
    "longitude": 12.371503060000066,
    "properties": {
      "globalid": "{595C3A20-11A5-454E-BBD2-8C1DE22388F0}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/11 13:41:30+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:21:59+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Lido",
      "monument_code": null
    },
    "id": "595c3a20-11a5-454e-bbd2-8c1de22388f0",
    "images": [
      "images/artwork_244_01.jpg",
      "images/artwork_244_02.jpg",
      "images/artwork_244_03.jpg"
    ],
    "primaryImage": "images/artwork_244_01.jpg"
  },
  {
    "arcgisGlobalId": "{59B7816F-4EB9-4461-8B3D-B40241CD9B41}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43089534500007,
    "longitude": 12.326533686000062,
    "properties": {
      "globalid": "{59B7816F-4EB9-4461-8B3D-B40241CD9B41}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:33:27+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:33:27+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD129"
    },
    "id": "59b7816f-4eb9-4461-8b3d-b40241cd9b41",
    "images": [
      "images/artwork_245_01.jpg"
    ],
    "primaryImage": "images/artwork_245_01.jpg"
  },
  {
    "arcgisGlobalId": "{59E2F898-B26F-49A0-926C-0FF1D487FD15}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.45287974400003,
    "longitude": 12.351259212000059,
    "properties": {
      "globalid": "{59E2F898-B26F-49A0-926C-0FF1D487FD15}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/03 17:22:45+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:24:01+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Murano",
      "monument_code": null
    },
    "id": "59e2f898-b26f-49a0-926c-0ff1d487fd15",
    "images": [
      "images/artwork_246_01.jpg"
    ],
    "primaryImage": "images/artwork_246_01.jpg"
  },
  {
    "arcgisGlobalId": "{5A57A73F-9991-4EDF-83C7-D741E5744C6E}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43792535100005,
    "longitude": 12.332862983000041,
    "properties": {
      "globalid": "{5A57A73F-9991-4EDF-83C7-D741E5744C6E}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:26:23+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:26:23+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Polo",
      "monument_code": "SP095B"
    },
    "id": "5a57a73f-9991-4edf-83c7-d741e5744c6e",
    "images": [
      "images/artwork_247_01.jpg"
    ],
    "primaryImage": "images/artwork_247_01.jpg"
  },
  {
    "arcgisGlobalId": "{5A8DB99F-FA2D-4673-B517-7293A75EF132}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.49833577100003,
    "longitude": 12.418552012000077,
    "properties": {
      "globalid": "{5A8DB99F-FA2D-4673-B517-7293A75EF132}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/17 18:58:29+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:24:50+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Torcello",
      "monument_code": null
    },
    "id": "5a8db99f-fa2d-4673-b517-7293a75ef132",
    "images": [
      "images/artwork_248_01.jpg"
    ],
    "primaryImage": "images/artwork_248_01.jpg"
  },
  {
    "arcgisGlobalId": "{5AAE9FEA-273F-45AD-8FFB-20CF1EF8ED50}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43695749400007,
    "longitude": 12.321558853000056,
    "properties": {
      "globalid": "{5AAE9FEA-273F-45AD-8FFB-20CF1EF8ED50}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 13:36:19+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/18 13:36:19+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Santa Croce",
      "monument_code": null
    },
    "id": "5aae9fea-273f-45ad-8ffb-20cf1ef8ed50",
    "images": [
      "images/artwork_249_01.jpg"
    ],
    "primaryImage": "images/artwork_249_01.jpg"
  },
  {
    "arcgisGlobalId": "{5BA6CF54-465C-44E6-90AC-CEB0DCC1528B}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.437019701000054,
    "longitude": 12.325032498000041,
    "properties": {
      "globalid": "{5BA6CF54-465C-44E6-90AC-CEB0DCC1528B}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:27:37+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:27:37+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Polo",
      "monument_code": "SP357A"
    },
    "id": "5ba6cf54-465c-44e6-90ac-ceb0dcc1528b",
    "images": [
      "images/artwork_250_01.jpg"
    ],
    "primaryImage": "images/artwork_250_01.jpg"
  },
  {
    "arcgisGlobalId": "{5BB41C7D-0821-431C-A0A9-8218F4386FE8}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.445169614000065,
    "longitude": 12.33248332900007,
    "properties": {
      "globalid": "{5BB41C7D-0821-431C-A0A9-8218F4386FE8}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:46:34+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/23 17:46:34+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Cannaregio",
      "monument_code": null
    },
    "id": "5bb41c7d-0821-431c-a0a9-8218f4386fe8",
    "images": [
      "images/artwork_251_01.jpg"
    ],
    "primaryImage": "images/artwork_251_01.jpg"
  },
  {
    "arcgisGlobalId": "{5C853823-3641-4CCF-9B21-10C76C9C7484}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.435864921000075,
    "longitude": 12.327736207000044,
    "properties": {
      "globalid": "{5C853823-3641-4CCF-9B21-10C76C9C7484}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:25:40+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:25:40+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Polo",
      "monument_code": "SP320"
    },
    "id": "5c853823-3641-4ccf-9b21-10c76c9c7484",
    "images": [
      "images/artwork_252_01.jpg"
    ],
    "primaryImage": "images/artwork_252_01.jpg"
  },
  {
    "arcgisGlobalId": "{5CB801E8-DF86-44B3-860B-D3CFED5C4191}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.42962041200008,
    "longitude": 12.330823014000032,
    "properties": {
      "globalid": "{5CB801E8-DF86-44B3-860B-D3CFED5C4191}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:32:52+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:32:52+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD046B"
    },
    "id": "5cb801e8-df86-44b3-860b-d3cfed5c4191",
    "images": [
      "images/artwork_253_01.jpg"
    ],
    "primaryImage": "images/artwork_253_01.jpg"
  },
  {
    "arcgisGlobalId": "{5CC59852-6DB4-46A1-9D35-B483F9E18196}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.437161255000035,
    "longitude": 12.347294958000077,
    "properties": {
      "globalid": "{5CC59852-6DB4-46A1-9D35-B483F9E18196}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/20 15:00:07+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 10:29:53+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS180"
    },
    "id": "5cc59852-6db4-46a1-9d35-b483f9e18196",
    "images": [
      "images/artwork_254_01.jpg"
    ],
    "primaryImage": "images/artwork_254_01.jpg"
  },
  {
    "arcgisGlobalId": "{5DEF2281-7B8D-4524-995A-D9E604ADE96B}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43122828400004,
    "longitude": 12.320663098000068,
    "properties": {
      "globalid": "{5DEF2281-7B8D-4524-995A-D9E604ADE96B}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/10/26 14:01:32+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 12:49:39+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD175"
    },
    "id": "5def2281-7b8d-4524-995a-d9e604ade96b",
    "images": [
      "images/artwork_255_01.jpg"
    ],
    "primaryImage": "images/artwork_255_01.jpg"
  },
  {
    "arcgisGlobalId": "{5E1DC10B-06F8-4428-9027-6228B93800C4}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43440226000007,
    "longitude": 12.35899805400004,
    "properties": {
      "globalid": "{5E1DC10B-06F8-4428-9027-6228B93800C4}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/02 17:25:22+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/02 17:25:22+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Castello",
      "monument_code": "CS011A"
    },
    "id": "5e1dc10b-06f8-4428-9027-6228b93800c4",
    "images": [
      "images/artwork_256_01.jpg"
    ],
    "primaryImage": "images/artwork_256_01.jpg"
  },
  {
    "arcgisGlobalId": "{5E3C6D3D-B4BB-40B5-B0DF-E5E1D2D64A0C}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43389712000004,
    "longitude": 12.328830840000023,
    "properties": {
      "globalid": "{5E3C6D3D-B4BB-40B5-B0DF-E5E1D2D64A0C}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 15:28:01+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:47:54+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": null
    },
    "id": "5e3c6d3d-b4bb-40b5-b0df-e5e1d2d64a0c",
    "images": [
      "images/artwork_257_01.jpg"
    ],
    "primaryImage": "images/artwork_257_01.jpg"
  },
  {
    "arcgisGlobalId": "{5E7073A2-64E9-4588-92E7-5986E67070AA}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43948153000008,
    "longitude": 12.332854410000039,
    "properties": {
      "globalid": "{5E7073A2-64E9-4588-92E7-5986E67070AA}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/11 13:42:41+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 15:30:06+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": "SP176"
    },
    "id": "5e7073a2-64e9-4588-92e7-5986e67070aa",
    "images": [
      "images/artwork_258_01.jpg"
    ],
    "primaryImage": "images/artwork_258_01.jpg"
  },
  {
    "arcgisGlobalId": "{5E7197E9-427C-4291-A39C-D0D90174B57F}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.437187437000034,
    "longitude": 12.344472611000072,
    "properties": {
      "globalid": "{5E7197E9-427C-4291-A39C-D0D90174B57F}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/20 15:00:40+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 14:36:32+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS293"
    },
    "id": "5e7197e9-427c-4291-a39c-d0d90174b57f",
    "images": [
      "images/artwork_259_01.jpg"
    ],
    "primaryImage": "images/artwork_259_01.jpg"
  },
  {
    "arcgisGlobalId": "{5EACCA41-0F23-4594-97B3-4993A2DB41D3}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44379411600005,
    "longitude": 12.33501435100004,
    "properties": {
      "globalid": "{5EACCA41-0F23-4594-97B3-4993A2DB41D3}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/01 15:17:20+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/01 15:17:20+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN192"
    },
    "id": "5eacca41-0f23-4594-97b3-4993a2db41d3",
    "images": [
      "images/artwork_260_01.jpg"
    ],
    "primaryImage": "images/artwork_260_01.jpg"
  },
  {
    "arcgisGlobalId": "{5EC12F1A-48C9-41E9-A7C0-16DF772B48CB}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43419760000006,
    "longitude": 12.359116780000022,
    "properties": {
      "globalid": "{5EC12F1A-48C9-41E9-A7C0-16DF772B48CB}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": "All sides of tower\nIn old data each image is A-D so the code is CS011A-D",
      "_3d_model_captured": null,
      "CreationDate": "2026/11/18 17:40:30+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 10:09:49+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS011"
    },
    "id": "5ec12f1a-48c9-41e9-a7c0-16df772b48cb",
    "images": [
      "images/artwork_261_01.jpg",
      "images/artwork_261_02.jpg",
      "images/artwork_261_03.jpg",
      "images/artwork_261_04.jpg"
    ],
    "primaryImage": "images/artwork_261_01.jpg"
  },
  {
    "arcgisGlobalId": "{5F07360A-4942-43D8-A586-32386F42C3DB}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43099237000007,
    "longitude": 12.355972680000036,
    "properties": {
      "globalid": "{5F07360A-4942-43D8-A586-32386F42C3DB}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/11 13:41:57+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:53:36+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": null
    },
    "id": "5f07360a-4942-43d8-a586-32386f42c3db",
    "images": [
      "images/artwork_262_01.jpg"
    ],
    "primaryImage": "images/artwork_262_01.jpg"
  },
  {
    "arcgisGlobalId": "{5F14CF6D-6668-4998-86D4-87E7C2E7FE28}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43807016000005,
    "longitude": 12.335624650000057,
    "properties": {
      "globalid": "{5F14CF6D-6668-4998-86D4-87E7C2E7FE28}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/11 13:42:31+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 13:17:49+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": "SP002B"
    },
    "id": "5f14cf6d-6668-4998-86d4-87e7c2e7fe28",
    "images": [
      "images/artwork_263_01.jpg"
    ],
    "primaryImage": "images/artwork_263_01.jpg"
  },
  {
    "arcgisGlobalId": "{5F2F7148-1C66-4882-AE67-5C458DEE22AB}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.433390872000075,
    "longitude": 12.32611214700006,
    "properties": {
      "globalid": "{5F2F7148-1C66-4882-AE67-5C458DEE22AB}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:34:34+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:34:34+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD307"
    },
    "id": "5f2f7148-1c66-4882-ae67-5c458dee22ab",
    "images": [
      "images/artwork_264_01.jpg"
    ],
    "primaryImage": "images/artwork_264_01.jpg"
  },
  {
    "arcgisGlobalId": "{5F3DD4D1-6B31-48C3-9EFC-A21A88640F35}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43440045800003,
    "longitude": 12.32982067100005,
    "properties": {
      "globalid": "{5F3DD4D1-6B31-48C3-9EFC-A21A88640F35}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/02 17:33:34+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/02 17:33:34+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM177B"
    },
    "id": "5f3dd4d1-6b31-48c3-9efc-a21a88640f35",
    "images": [
      "images/artwork_265_01.jpg"
    ],
    "primaryImage": "images/artwork_265_01.jpg"
  },
  {
    "arcgisGlobalId": "{5F835D83-7F68-4930-916C-8D8430971C56}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.498228089000065,
    "longitude": 12.418986872000062,
    "properties": {
      "globalid": "{5F835D83-7F68-4930-916C-8D8430971C56}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/17 18:58:50+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 17:28:07+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Torcello",
      "monument_code": "LA102"
    },
    "id": "5f835d83-7f68-4930-916c-8d8430971c56",
    "images": [
      "images/artwork_266_01.jpg"
    ],
    "primaryImage": "images/artwork_266_01.jpg"
  },
  {
    "arcgisGlobalId": "{5F8FD17E-C6B2-4CBF-8723-EE7CCE348668}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43691071300003,
    "longitude": 12.326931140000056,
    "properties": {
      "globalid": "{5F8FD17E-C6B2-4CBF-8723-EE7CCE348668}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:26:49+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:26:49+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Polo",
      "monument_code": "SP348"
    },
    "id": "5f8fd17e-c6b2-4cbf-8723-ee7cce348668",
    "images": [
      "images/artwork_267_01.jpg"
    ],
    "primaryImage": "images/artwork_267_01.jpg"
  },
  {
    "arcgisGlobalId": "{5F96B420-9B24-4581-859C-505662288FCE}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43476437800007,
    "longitude": 12.350307673000032,
    "properties": {
      "globalid": "{5F96B420-9B24-4581-859C-505662288FCE}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 20:34:48+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 18:05:28+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS108"
    },
    "id": "5f96b420-9b24-4581-859c-505662288fce",
    "images": [
      "images/artwork_268_01.jpg"
    ],
    "primaryImage": "images/artwork_268_01.jpg"
  },
  {
    "arcgisGlobalId": "{6032BE4B-D26E-4785-BAA0-E1849863C1DF}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43979468800006,
    "longitude": 12.323438989000067,
    "properties": {
      "globalid": "{6032BE4B-D26E-4785-BAA0-E1849863C1DF}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 13:43:39+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/18 13:43:39+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Santa Croce",
      "monument_code": null
    },
    "id": "6032be4b-d26e-4785-baa0-e1849863c1df",
    "images": [
      "images/artwork_269_01.jpg",
      "images/artwork_269_02.jpg"
    ],
    "primaryImage": "images/artwork_269_01.jpg"
  },
  {
    "arcgisGlobalId": "{605FDEE1-BD04-415E-AE6E-07BA327C568D}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43477738400003,
    "longitude": 12.349949610000067,
    "properties": {
      "globalid": "{605FDEE1-BD04-415E-AE6E-07BA327C568D}",
      "what_type_of_artwork_are_you_lo": "Monuments",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 18:26:23+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 18:26:23+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Castello",
      "monument_code": "CS2380B"
    },
    "id": "605fdee1-bd04-415e-ae6e-07ba327c568d",
    "images": [
      "images/artwork_270_01.jpg"
    ],
    "primaryImage": "images/artwork_270_01.jpg"
  },
  {
    "arcgisGlobalId": "{607F9BB7-5338-44D9-9CCC-EBD5481B2400}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.434762713000055,
    "longitude": 12.349994265000078,
    "properties": {
      "globalid": "{607F9BB7-5338-44D9-9CCC-EBD5481B2400}",
      "what_type_of_artwork_are_you_lo": "Monuments",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 18:13:16+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 18:13:16+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Castello",
      "monument_code": "CS2380C"
    },
    "id": "607f9bb7-5338-44d9-9ccc-ebd5481b2400",
    "images": [
      "images/artwork_271_01.jpg"
    ],
    "primaryImage": "images/artwork_271_01.jpg"
  },
  {
    "arcgisGlobalId": "{6098C9D3-389F-4345-BF32-844BA8DFDFD1}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43383477000003,
    "longitude": 12.33351287000005,
    "properties": {
      "globalid": "{6098C9D3-389F-4345-BF32-844BA8DFDFD1}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 15:29:53+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:48:28+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": null
    },
    "id": "6098c9d3-389f-4345-bf32-844ba8dfdfd1",
    "images": [
      "images/artwork_272_01.jpg"
    ],
    "primaryImage": "images/artwork_272_01.jpg"
  },
  {
    "arcgisGlobalId": "{609B6E73-3AF7-48CB-9673-F6FBD58D8E35}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.429552589000025,
    "longitude": 12.331294343000025,
    "properties": {
      "globalid": "{609B6E73-3AF7-48CB-9673-F6FBD58D8E35}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:32:45+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:32:45+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD047"
    },
    "id": "609b6e73-3af7-48cb-9673-f6fbd58d8e35",
    "images": [
      "images/artwork_273_01.jpg"
    ],
    "primaryImage": "images/artwork_273_01.jpg"
  },
  {
    "arcgisGlobalId": "{61051722-733B-4068-9059-3E12B245515B}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43556132400005,
    "longitude": 12.34611807400006,
    "properties": {
      "globalid": "{61051722-733B-4068-9059-3E12B245515B}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/02 17:24:34+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/02 17:24:34+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Castello",
      "monument_code": "CS206B"
    },
    "id": "61051722-733b-4068-9059-3e12b245515b",
    "images": [
      "images/artwork_274_01.jpg"
    ],
    "primaryImage": "images/artwork_274_01.jpg"
  },
  {
    "arcgisGlobalId": "{611FAC97-BE83-488C-9EC2-8854DC4D7FF6}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43565245800005,
    "longitude": 12.324903425000059,
    "properties": {
      "globalid": "{611FAC97-BE83-488C-9EC2-8854DC4D7FF6}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:27:41+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:27:41+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD347"
    },
    "id": "611fac97-be83-488c-9ec2-8854dc4d7ff6",
    "images": [
      "images/artwork_275_01.jpg"
    ],
    "primaryImage": "images/artwork_275_01.jpg"
  },
  {
    "arcgisGlobalId": "{6125F88C-CE83-4BFB-AE9A-331F8C7FF00C}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.441677524000056,
    "longitude": 12.333513315000062,
    "properties": {
      "globalid": "{6125F88C-CE83-4BFB-AE9A-331F8C7FF00C}",
      "what_type_of_artwork_are_you_lo": "Monuments",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/01 15:17:15+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/01 15:17:15+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN212"
    },
    "id": "6125f88c-ce83-4bfb-ae9a-331f8c7ff00c",
    "images": [
      "images/artwork_276_01.jpg"
    ],
    "primaryImage": "images/artwork_276_01.jpg"
  },
  {
    "arcgisGlobalId": "{61436E09-2990-4880-B4DD-B458B0B99809}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.42511940300005,
    "longitude": 12.333386849000021,
    "properties": {
      "globalid": "{61436E09-2990-4880-B4DD-B458B0B99809}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": "possibly a fragment",
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/12 14:16:33+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:56:17+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Guidecca",
      "monument_code": null
    },
    "id": "61436e09-2990-4880-b4dd-b458b0b99809",
    "images": [
      "images/artwork_277_01.jpg",
      "images/artwork_277_02.jpg"
    ],
    "primaryImage": "images/artwork_277_01.jpg"
  },
  {
    "arcgisGlobalId": "{6149DBC9-05F8-4265-B90D-E6EFB77DEB02}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43138365600004,
    "longitude": 12.32826392000004,
    "properties": {
      "globalid": "{6149DBC9-05F8-4265-B90D-E6EFB77DEB02}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:33:21+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:33:21+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD108B"
    },
    "id": "6149dbc9-05f8-4265-b90d-e6efb77deb02",
    "images": [
      "images/artwork_278_01.jpg"
    ],
    "primaryImage": "images/artwork_278_01.jpg"
  },
  {
    "arcgisGlobalId": "{61C0AC56-4748-464B-8117-6363D002C414}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.49848407200005,
    "longitude": 12.418614526000056,
    "properties": {
      "globalid": "{61C0AC56-4748-464B-8117-6363D002C414}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/17 18:58:16+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:25:45+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Torcello",
      "monument_code": null
    },
    "id": "61c0ac56-4748-464b-8117-6363d002c414",
    "images": [
      "images/artwork_279_01.jpg"
    ],
    "primaryImage": "images/artwork_279_01.jpg"
  },
  {
    "arcgisGlobalId": "{61D276F1-EF13-402C-AC4B-91FEC614A520}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43510945600008,
    "longitude": 12.336384574000022,
    "properties": {
      "globalid": "{61D276F1-EF13-402C-AC4B-91FEC614A520}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/02 17:33:14+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/02 17:33:14+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM065"
    },
    "id": "61d276f1-ef13-402c-ac4b-91fec614a520",
    "images": [
      "images/artwork_280_01.jpg"
    ],
    "primaryImage": "images/artwork_280_01.jpg"
  },
  {
    "arcgisGlobalId": "{6264CD7F-8628-4128-A55E-07A283FD60CA}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.442923061000045,
    "longitude": 12.33829759300005,
    "properties": {
      "globalid": "{6264CD7F-8628-4128-A55E-07A283FD60CA}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:47:10+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 14:22:05+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN330"
    },
    "id": "6264cd7f-8628-4128-a55e-07a283fd60ca",
    "images": [
      "images/artwork_281_01.jpg"
    ],
    "primaryImage": "images/artwork_281_01.jpg"
  },
  {
    "arcgisGlobalId": "{626D15F8-4F86-4DDF-A525-B5121A0A85B9}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44072159000007,
    "longitude": 12.322587920000046,
    "properties": {
      "globalid": "{626D15F8-4F86-4DDF-A525-B5121A0A85B9}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/02 16:12:59+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/02 16:12:59+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Santa Croce",
      "monument_code": "SC069"
    },
    "id": "626d15f8-4f86-4ddf-a525-b5121a0a85b9",
    "images": [
      "images/artwork_282_01.jpg"
    ],
    "primaryImage": "images/artwork_282_01.jpg"
  },
  {
    "arcgisGlobalId": "{62AF9F24-C25D-493B-B870-1FF20A343BD8}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43569413300003,
    "longitude": 12.334169297000074,
    "properties": {
      "globalid": "{62AF9F24-C25D-493B-B870-1FF20A343BD8}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 22:10:54+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:49:08+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": null
    },
    "id": "62af9f24-c25d-493b-b870-1ff20a343bd8",
    "images": [
      "images/artwork_283_01.jpg"
    ],
    "primaryImage": "images/artwork_283_01.jpg"
  },
  {
    "arcgisGlobalId": "{62D6674C-BAEC-4F8E-8B3D-AD4D575FF663}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.42907303900006,
    "longitude": 12.356290401000024,
    "properties": {
      "globalid": "{62D6674C-BAEC-4F8E-8B3D-AD4D575FF663}",
      "what_type_of_artwork_are_you_lo": "Monuments",
      "artist": null,
      "artworks_date": null,
      "general_notes": "Giosuè Carducci",
      "_3d_model_captured": "Yes",
      "CreationDate": "2026/11/18 13:53:02+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/24 10:55:12+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS_PUB_S"
    },
    "id": "62d6674c-baec-4f8e-8b3d-ad4d575ff663",
    "images": [
      "images/artwork_284_01.jpg"
    ],
    "primaryImage": "images/artwork_284_01.jpg"
  },
  {
    "arcgisGlobalId": "{63212D9B-3475-4933-A4A9-6B6871C0CF74}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43729720700003,
    "longitude": 12.329906969000035,
    "properties": {
      "globalid": "{63212D9B-3475-4933-A4A9-6B6871C0CF74}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:26:06+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:26:06+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Polo",
      "monument_code": "SP235"
    },
    "id": "63212d9b-3475-4933-a4a9-6b6871c0cf74",
    "images": [
      "images/artwork_285_01.jpg"
    ],
    "primaryImage": "images/artwork_285_01.jpg"
  },
  {
    "arcgisGlobalId": "{6362FB22-B420-4CF7-B18D-3F6F72303974}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43518843500004,
    "longitude": 12.33662739600004,
    "properties": {
      "globalid": "{6362FB22-B420-4CF7-B18D-3F6F72303974}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/02 17:33:09+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/02 17:33:09+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM061A"
    },
    "id": "6362fb22-b420-4cf7-b18d-3f6f72303974",
    "images": [
      "images/artwork_286_01.jpg"
    ],
    "primaryImage": "images/artwork_286_01.jpg"
  },
  {
    "arcgisGlobalId": "{63AE7383-C54E-4380-B03E-34BB265A7DA5}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44158409800008,
    "longitude": 12.328769127000044,
    "properties": {
      "globalid": "{63AE7383-C54E-4380-B03E-34BB265A7DA5}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": "Gated off",
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:26:37+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:26:37+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Santa Croce",
      "monument_code": "SC159"
    },
    "id": "63ae7383-c54e-4380-b03e-34bb265a7da5",
    "images": [
      "images/artwork_287_01.jpg"
    ],
    "primaryImage": "images/artwork_287_01.jpg"
  },
  {
    "arcgisGlobalId": "{63C964B8-B4DA-4EAA-B0B1-686DB8EB8CBC}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.45836976000004,
    "longitude": 12.348565930000063,
    "properties": {
      "globalid": "{63C964B8-B4DA-4EAA-B0B1-686DB8EB8CBC}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/03 15:18:27+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:30:55+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Murano",
      "monument_code": null
    },
    "id": "63c964b8-b4da-4eaa-b0b1-686db8eb8cbc",
    "images": [
      "images/artwork_288_01.jpg"
    ],
    "primaryImage": "images/artwork_288_01.jpg"
  },
  {
    "arcgisGlobalId": "{64181AF6-A51A-4D34-AE37-EB89A1B96989}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43545951900006,
    "longitude": 12.347179657000027,
    "properties": {
      "globalid": "{64181AF6-A51A-4D34-AE37-EB89A1B96989}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 20:34:58+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 10:38:59+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS212"
    },
    "id": "64181af6-a51a-4d34-ae37-eb89a1b96989",
    "images": [
      "images/artwork_289_01.jpg"
    ],
    "primaryImage": "images/artwork_289_01.jpg"
  },
  {
    "arcgisGlobalId": "{643CD7AF-7CDA-4F79-BEB1-28444F2F93D0}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.42969897000006,
    "longitude": 12.356055190000063,
    "properties": {
      "globalid": "{643CD7AF-7CDA-4F79-BEB1-28444F2F93D0}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": "Come back to this",
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/11 13:41:43+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 15:26:39+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": null
    },
    "id": "643cd7af-7cda-4f79-beb1-28444f2f93d0",
    "images": [
      "images/artwork_290_01.jpg",
      "images/artwork_290_02.jpg",
      "images/artwork_290_03.jpg",
      "images/artwork_290_04.jpg"
    ],
    "primaryImage": "images/artwork_290_01.jpg"
  },
  {
    "arcgisGlobalId": "{65A280D8-BCFE-4D65-926A-540AD2D3C4FF}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43877690000005,
    "longitude": 12.339822410000068,
    "properties": {
      "globalid": "{65A280D8-BCFE-4D65-926A-540AD2D3C4FF}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:46:04+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 14:46:39+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS366"
    },
    "id": "65a280d8-bcfe-4d65-926a-540ad2d3c4ff",
    "images": [
      "images/artwork_291_01.jpg"
    ],
    "primaryImage": "images/artwork_291_01.jpg"
  },
  {
    "arcgisGlobalId": "{65F6B704-974A-41A0-ACCF-14851EF644BA}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.433784530000025,
    "longitude": 12.358505370000046,
    "properties": {
      "globalid": "{65F6B704-974A-41A0-ACCF-14851EF644BA}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 17:40:23+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 10:04:15+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS006"
    },
    "id": "65f6b704-974a-41a0-accf-14851ef644ba",
    "images": [
      "images/artwork_292_01.jpg"
    ],
    "primaryImage": "images/artwork_292_01.jpg"
  },
  {
    "arcgisGlobalId": "{660840D4-AA6D-49D3-A15D-BD0227114587}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.438335402000064,
    "longitude": 12.323085598000034,
    "properties": {
      "globalid": "{660840D4-AA6D-49D3-A15D-BD0227114587}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 13:41:16+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 15:40:38+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Santa Croce",
      "monument_code": "SC056A"
    },
    "id": "660840d4-aa6d-49d3-a15d-bd0227114587",
    "images": [
      "images/artwork_293_01.jpg"
    ],
    "primaryImage": "images/artwork_293_01.jpg"
  },
  {
    "arcgisGlobalId": "{661743A8-DC7D-41BA-B30E-4D01F1884312}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.436097533000066,
    "longitude": 12.32026972500006,
    "properties": {
      "globalid": "{661743A8-DC7D-41BA-B30E-4D01F1884312}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/18 11:03:23+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/18 11:03:23+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Santa Croce",
      "monument_code": null
    },
    "id": "661743a8-dc7d-41ba-b30e-4d01f1884312",
    "images": [
      "images/artwork_294_01.jpg"
    ],
    "primaryImage": "images/artwork_294_01.jpg"
  },
  {
    "arcgisGlobalId": "{663AE99F-1B43-4A72-B67E-530B88109485}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43561121000005,
    "longitude": 12.32494198300003,
    "properties": {
      "globalid": "{663AE99F-1B43-4A72-B67E-530B88109485}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:27:42+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:27:42+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": null
    },
    "id": "663ae99f-1b43-4a72-b67e-530b88109485",
    "images": [
      "images/artwork_295_01.jpg"
    ],
    "primaryImage": "images/artwork_295_01.jpg"
  },
  {
    "arcgisGlobalId": "{66629399-B0BC-43B3-8A41-D0A16026905E}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.42992156500003,
    "longitude": 12.355475667000064,
    "properties": {
      "globalid": "{66629399-B0BC-43B3-8A41-D0A16026905E}",
      "what_type_of_artwork_are_you_lo": "Monuments",
      "artist": null,
      "artworks_date": null,
      "general_notes": "Francesco Querini ",
      "_3d_model_captured": "Yes",
      "CreationDate": "2026/11/18 13:42:18+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/24 11:11:02+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS_PUB_D"
    },
    "id": "66629399-b0bc-43b3-8a41-d0a16026905e",
    "images": [
      "images/artwork_296_01.jpg"
    ],
    "primaryImage": "images/artwork_296_01.jpg"
  },
  {
    "arcgisGlobalId": "{6667C795-3EF7-4274-BD03-F6F80BF55C5D}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.430397904000074,
    "longitude": 12.355967984000074,
    "properties": {
      "globalid": "{6667C795-3EF7-4274-BD03-F6F80BF55C5D}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/02 17:25:25+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/02 17:25:25+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Castello",
      "monument_code": "CS053"
    },
    "id": "6667c795-3ef7-4274-bd03-f6f80bf55c5d",
    "images": [
      "images/artwork_297_01.jpg"
    ],
    "primaryImage": "images/artwork_297_01.jpg"
  },
  {
    "arcgisGlobalId": "{66B37518-5583-4388-8E59-DED759974C56}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.429223953000076,
    "longitude": 12.33381855500005,
    "properties": {
      "globalid": "{66B37518-5583-4388-8E59-DED759974C56}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": "maybe? no image so lowk don’t know",
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:32:42+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:32:42+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD004"
    },
    "id": "66b37518-5583-4388-8e59-ded759974c56",
    "images": [
      "images/artwork_298_01.jpg"
    ],
    "primaryImage": "images/artwork_298_01.jpg"
  },
  {
    "arcgisGlobalId": "{68BB9354-7363-49AE-A7B1-C1D4D1C81269}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.438212270000065,
    "longitude": 12.331878140000072,
    "properties": {
      "globalid": "{68BB9354-7363-49AE-A7B1-C1D4D1C81269}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": "2 statues\n2 big reliefs\nMany small reliefs",
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/11 13:42:18+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 15:51:00+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": "SP168A"
    },
    "id": "68bb9354-7363-49ae-a7b1-c1d4d1c81269",
    "images": [
      "images/artwork_299_01.jpg"
    ],
    "primaryImage": "images/artwork_299_01.jpg"
  },
  {
    "arcgisGlobalId": "{68C21C81-2E17-4BA0-8369-B0D29680C429}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.433751537000035,
    "longitude": 12.349809708000066,
    "properties": {
      "globalid": "{68C21C81-2E17-4BA0-8369-B0D29680C429}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 20:34:53+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 10:16:36+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS116"
    },
    "id": "68c21c81-2e17-4ba0-8369-b0d29680c429",
    "images": [
      "images/artwork_300_01.jpg"
    ],
    "primaryImage": "images/artwork_300_01.jpg"
  },
  {
    "arcgisGlobalId": "{694130CE-440F-4F9E-9A70-FD2FCBA7862F}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43509684800006,
    "longitude": 12.334964884000044,
    "properties": {
      "globalid": "{694130CE-440F-4F9E-9A70-FD2FCBA7862F}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 22:11:00+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:49:18+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": null
    },
    "id": "694130ce-440f-4f9e-9a70-fd2fcba7862f",
    "images": [
      "images/artwork_301_01.jpg"
    ],
    "primaryImage": "images/artwork_301_01.jpg"
  },
  {
    "arcgisGlobalId": "{69660F78-2039-460A-9F7A-96E486E0AB5F}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43419097800006,
    "longitude": 12.359002867000072,
    "properties": {
      "globalid": "{69660F78-2039-460A-9F7A-96E486E0AB5F}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 20:34:31+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 14:25:30+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS007B"
    },
    "id": "69660f78-2039-460a-9f7a-96e486e0ab5f",
    "images": [
      "images/artwork_302_01.jpg"
    ],
    "primaryImage": "images/artwork_302_01.jpg"
  },
  {
    "arcgisGlobalId": "{69B7C9E7-6675-4BF1-AA42-70688B0C977E}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44587437500007,
    "longitude": 12.33281015800003,
    "properties": {
      "globalid": "{69B7C9E7-6675-4BF1-AA42-70688B0C977E}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:46:42+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 13:16:41+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN174"
    },
    "id": "69b7c9e7-6675-4bf1-aa42-70688b0c977e",
    "images": [
      "images/artwork_303_01.jpg"
    ],
    "primaryImage": "images/artwork_303_01.jpg"
  },
  {
    "arcgisGlobalId": "{69F90DD0-C5AD-4703-9F2F-C60CA755507E}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43364431800006,
    "longitude": 12.320671704000063,
    "properties": {
      "globalid": "{69F90DD0-C5AD-4703-9F2F-C60CA755507E}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 16:04:46+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 16:04:46+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD232"
    },
    "id": "69f90dd0-c5ad-4703-9f2f-c60ca755507e",
    "images": [
      "images/artwork_304_01.jpg"
    ],
    "primaryImage": "images/artwork_304_01.jpg"
  },
  {
    "arcgisGlobalId": "{6A11ACB8-8FAF-41F3-9C4A-2D07B954743C}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43846370000006,
    "longitude": 12.34498054200003,
    "properties": {
      "globalid": "{6A11ACB8-8FAF-41F3-9C4A-2D07B954743C}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/20 14:59:48+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 10:48:08+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS390"
    },
    "id": "6a11acb8-8faf-41f3-9c4a-2d07b954743c",
    "images": [
      "images/artwork_305_01.jpg"
    ],
    "primaryImage": "images/artwork_305_01.jpg"
  },
  {
    "arcgisGlobalId": "{6A128087-61D6-4256-80FE-92865478196B}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43622919200004,
    "longitude": 12.345807645000036,
    "properties": {
      "globalid": "{6A128087-61D6-4256-80FE-92865478196B}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/02 17:03:54+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/02 17:03:54+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Castello",
      "monument_code": "CS192"
    },
    "id": "6a128087-61d6-4256-80fe-92865478196b",
    "images": [
      "images/artwork_306_01.jpg"
    ],
    "primaryImage": "images/artwork_306_01.jpg"
  },
  {
    "arcgisGlobalId": "{6A3B182A-7961-4C9D-B414-71B23BF454A7}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43553221800005,
    "longitude": 12.338277387000062,
    "properties": {
      "globalid": "{6A3B182A-7961-4C9D-B414-71B23BF454A7}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/02 14:54:37+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/02 14:54:37+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM013"
    },
    "id": "6a3b182a-7961-4c9d-b414-71b23bf454a7",
    "images": [
      "images/artwork_307_01.jpg"
    ],
    "primaryImage": "images/artwork_307_01.jpg"
  },
  {
    "arcgisGlobalId": "{6A42E0E2-92CC-4426-AB5D-FB251BBF647A}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.49850081400007,
    "longitude": 12.418536302000064,
    "properties": {
      "globalid": "{6A42E0E2-92CC-4426-AB5D-FB251BBF647A}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/17 18:58:05+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:26:04+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Torcello",
      "monument_code": null
    },
    "id": "6a42e0e2-92cc-4426-ab5d-fb251bbf647a",
    "images": [
      "images/artwork_308_01.jpg"
    ],
    "primaryImage": "images/artwork_308_01.jpg"
  },
  {
    "arcgisGlobalId": "{6A7DC523-717D-4CD9-84BA-D1E17CD6C042}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43344985500005,
    "longitude": 12.34027797300007,
    "properties": {
      "globalid": "{6A7DC523-717D-4CD9-84BA-D1E17CD6C042}",
      "what_type_of_artwork_are_you_lo": "Monuments",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/24 10:07:08+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/27 15:59:14+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM1B"
    },
    "id": "6a7dc523-717d-4cd9-84ba-d1e17cd6c042",
    "images": [
      "images/artwork_309_01.jpg",
      "images/artwork_309_02.jpg"
    ],
    "primaryImage": "images/artwork_309_01.jpg"
  },
  {
    "arcgisGlobalId": "{6A86FA87-5F4B-4739-952F-0EF1DBC9D671}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.45733419000004,
    "longitude": 12.357571590000077,
    "properties": {
      "globalid": "{6A86FA87-5F4B-4739-952F-0EF1DBC9D671}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/03 15:18:33+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:27:43+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Murano",
      "monument_code": null
    },
    "id": "6a86fa87-5f4b-4739-952f-0ef1dbc9d671",
    "images": [
      "images/artwork_310_01.jpg"
    ],
    "primaryImage": "images/artwork_310_01.jpg"
  },
  {
    "arcgisGlobalId": "{6AB134E8-EC1C-45FD-A649-8DD2B63C546F}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.42928260900004,
    "longitude": 12.344955894000066,
    "properties": {
      "globalid": "{6AB134E8-EC1C-45FD-A649-8DD2B63C546F}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/12 14:16:50+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:58:38+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Guidecca",
      "monument_code": null
    },
    "id": "6ab134e8-ec1c-45fd-a649-8dd2b63c546f",
    "images": [
      "images/artwork_311_01.jpg"
    ],
    "primaryImage": "images/artwork_311_01.jpg"
  },
  {
    "arcgisGlobalId": "{6AFC7F0A-652F-4E8B-9798-F71FA66C5816}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43966196000008,
    "longitude": 12.330549890000043,
    "properties": {
      "globalid": "{6AFC7F0A-652F-4E8B-9798-F71FA66C5816}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/11 13:42:45+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 20:03:01+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": null
    },
    "id": "6afc7f0a-652f-4e8b-9798-f71fa66c5816",
    "images": [
      "images/artwork_312_01.jpg"
    ],
    "primaryImage": "images/artwork_312_01.jpg"
  },
  {
    "arcgisGlobalId": "{6B077242-263F-4A17-BCB2-B82390DE2DE7}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.42960897300003,
    "longitude": 12.330940502000033,
    "properties": {
      "globalid": "{6B077242-263F-4A17-BCB2-B82390DE2DE7}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:32:51+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:32:51+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD046A"
    },
    "id": "6b077242-263f-4a17-bcb2-b82390de2de7",
    "images": [
      "images/artwork_313_01.jpg"
    ],
    "primaryImage": "images/artwork_313_01.jpg"
  },
  {
    "arcgisGlobalId": "{6B46AB3B-B00D-4016-9DA2-EFF32F3816B5}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43827102000006,
    "longitude": 12.335287770000036,
    "properties": {
      "globalid": "{6B46AB3B-B00D-4016-9DA2-EFF32F3816B5}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/11 13:42:29+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 14:01:08+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": "SP054"
    },
    "id": "6b46ab3b-b00d-4016-9da2-eff32f3816b5",
    "images": [
      "images/artwork_314_01.jpg"
    ],
    "primaryImage": "images/artwork_314_01.jpg"
  },
  {
    "arcgisGlobalId": "{6B50BD05-FA9A-4459-AA37-5D3C59BC9AD7}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.435828032000074,
    "longitude": 12.327674041000023,
    "properties": {
      "globalid": "{6B50BD05-FA9A-4459-AA37-5D3C59BC9AD7}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 11:54:58+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 11:54:58+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Polo",
      "monument_code": "SP330B"
    },
    "id": "6b50bd05-fa9a-4459-aa37-5d3c59bc9ad7",
    "images": [
      "images/artwork_315_01.jpg"
    ],
    "primaryImage": "images/artwork_315_01.jpg"
  },
  {
    "arcgisGlobalId": "{6BC06D26-D8D0-4176-B739-E187B72B3706}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43430936300007,
    "longitude": 12.339295469000035,
    "properties": {
      "globalid": "{6BC06D26-D8D0-4176-B739-E187B72B3706}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 22:09:38+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:40:53+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": null
    },
    "id": "6bc06d26-d8d0-4176-b739-e187b72b3706",
    "images": [
      "images/artwork_316_01.jpg"
    ],
    "primaryImage": "images/artwork_316_01.jpg"
  },
  {
    "arcgisGlobalId": "{6BE387DA-04EB-4324-B5C0-B6F1174EE649}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43448100000006,
    "longitude": 12.330642730000022,
    "properties": {
      "globalid": "{6BE387DA-04EB-4324-B5C0-B6F1174EE649}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 15:29:06+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:48:14+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": null
    },
    "id": "6be387da-04eb-4324-b5c0-b6f1174ee649",
    "images": [
      "images/artwork_317_01.jpg"
    ],
    "primaryImage": "images/artwork_317_01.jpg"
  },
  {
    "arcgisGlobalId": "{6C3606D1-B71F-4F20-9423-AFEF4ED80F4C}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43218164100006,
    "longitude": 12.352219103000039,
    "properties": {
      "globalid": "{6C3606D1-B71F-4F20-9423-AFEF4ED80F4C}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 20:34:13+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 14:29:11+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS076"
    },
    "id": "6c3606d1-b71f-4f20-9423-afef4ed80f4c",
    "images": [
      "images/artwork_318_01.jpg"
    ],
    "primaryImage": "images/artwork_318_01.jpg"
  },
  {
    "arcgisGlobalId": "{6D353C2B-923D-4F1A-ABC8-E9FFC8341CFF}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44223871200006,
    "longitude": 12.33732218700004,
    "properties": {
      "globalid": "{6D353C2B-923D-4F1A-ABC8-E9FFC8341CFF}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:47:22+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 14:18:33+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN313"
    },
    "id": "6d353c2b-923d-4f1a-abc8-e9ffc8341cff",
    "images": [
      "images/artwork_319_01.jpg"
    ],
    "primaryImage": "images/artwork_319_01.jpg"
  },
  {
    "arcgisGlobalId": "{6D720D6D-5962-4E7A-BBA7-254876333BFA}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44310952300003,
    "longitude": 12.330980558000022,
    "properties": {
      "globalid": "{6D720D6D-5962-4E7A-BBA7-254876333BFA}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:45:56+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/23 17:45:56+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Cannaregio",
      "monument_code": null
    },
    "id": "6d720d6d-5962-4e7a-bba7-254876333bfa",
    "images": [
      "images/artwork_320_01.jpg"
    ],
    "primaryImage": "images/artwork_320_01.jpg"
  },
  {
    "arcgisGlobalId": "{6E2B53A2-A7C3-4636-B12E-AD07103EA905}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43798856800004,
    "longitude": 12.336601658000063,
    "properties": {
      "globalid": "{6E2B53A2-A7C3-4636-B12E-AD07103EA905}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 22:10:22+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 13:50:49+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM373"
    },
    "id": "6e2b53a2-a7c3-4636-b12e-ad07103ea905",
    "images": [
      "images/artwork_321_01.jpg"
    ],
    "primaryImage": "images/artwork_321_01.jpg"
  },
  {
    "arcgisGlobalId": "{6E2F2BA1-E7FE-4C46-87A5-AE39B2C21286}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43478246500007,
    "longitude": 12.349876777000077,
    "properties": {
      "globalid": "{6E2F2BA1-E7FE-4C46-87A5-AE39B2C21286}",
      "what_type_of_artwork_are_you_lo": "Monuments",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 18:28:58+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 18:28:58+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Castello",
      "monument_code": "CS2380A"
    },
    "id": "6e2f2ba1-e7fe-4c46-87a5-ae39b2c21286",
    "images": [
      "images/artwork_322_01.jpg"
    ],
    "primaryImage": "images/artwork_322_01.jpg"
  },
  {
    "arcgisGlobalId": "{6EC7B73F-E6D4-4E2F-A8B0-A14EE89CE270}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44388863100005,
    "longitude": 12.33018873800006,
    "properties": {
      "globalid": "{6EC7B73F-E6D4-4E2F-A8B0-A14EE89CE270}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:46:04+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/23 17:46:04+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Cannaregio",
      "monument_code": null
    },
    "id": "6ec7b73f-e6d4-4e2f-a8b0-a14ee89ce270",
    "images": [
      "images/artwork_323_01.jpg"
    ],
    "primaryImage": "images/artwork_323_01.jpg"
  },
  {
    "arcgisGlobalId": "{6F501FF7-0021-42C6-88A1-F58D48C1A88D}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44514470000007,
    "longitude": 12.330021110000075,
    "properties": {
      "globalid": "{6F501FF7-0021-42C6-88A1-F58D48C1A88D}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/01 16:03:28+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 16:03:28+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN137"
    },
    "id": "6f501ff7-0021-42c6-88a1-f58d48c1a88d",
    "images": [
      "images/artwork_324_01.jpg"
    ],
    "primaryImage": "images/artwork_324_01.jpg"
  },
  {
    "arcgisGlobalId": "{700DA2DC-D949-4A84-A4C1-7D57CBE13556}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43561103900004,
    "longitude": 12.346185766000076,
    "properties": {
      "globalid": "{700DA2DC-D949-4A84-A4C1-7D57CBE13556}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": "This one us under CS196A in the old data",
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 20:35:07+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 10:38:13+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS196"
    },
    "id": "700da2dc-d949-4a84-a4c1-7d57cbe13556",
    "images": [
      "images/artwork_325_01.jpg"
    ],
    "primaryImage": "images/artwork_325_01.jpg"
  },
  {
    "arcgisGlobalId": "{70BEFBBC-31FE-4A29-ABF5-457C7E447884}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.443883827000036,
    "longitude": 12.330220186000076,
    "properties": {
      "globalid": "{70BEFBBC-31FE-4A29-ABF5-457C7E447884}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:45:59+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/23 17:45:59+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Cannaregio",
      "monument_code": null
    },
    "id": "70befbbc-31fe-4a29-abf5-457c7e447884",
    "images": [
      "images/artwork_326_01.jpg"
    ],
    "primaryImage": "images/artwork_326_01.jpg"
  },
  {
    "arcgisGlobalId": "{70ED2BA8-F459-45B4-8C98-07FCC4AB04D0}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43567854400004,
    "longitude": 12.343722253000067,
    "properties": {
      "globalid": "{70ED2BA8-F459-45B4-8C98-07FCC4AB04D0}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/20 15:00:37+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 11:05:00+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS290"
    },
    "id": "70ed2ba8-f459-45b4-8c98-07fcc4ab04d0",
    "images": [
      "images/artwork_327_01.jpg"
    ],
    "primaryImage": "images/artwork_327_01.jpg"
  },
  {
    "arcgisGlobalId": "{7153C2E8-87EA-4FEB-B562-9845D89DE87C}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.45759867000004,
    "longitude": 12.356888680000054,
    "properties": {
      "globalid": "{7153C2E8-87EA-4FEB-B562-9845D89DE87C}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": "George Bartati",
      "artworks_date": null,
      "general_notes": "Date: 1901",
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/03 15:18:36+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:28:35+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Murano",
      "monument_code": null
    },
    "id": "7153c2e8-87ea-4feb-b562-9845d89de87c",
    "images": [
      "images/artwork_328_01.jpg"
    ],
    "primaryImage": "images/artwork_328_01.jpg"
  },
  {
    "arcgisGlobalId": "{71E0793C-3358-414E-8214-531736123F1C}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43780454600005,
    "longitude": 12.336044488000027,
    "properties": {
      "globalid": "{71E0793C-3358-414E-8214-531736123F1C}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/02 14:55:59+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/02 14:55:59+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM362B"
    },
    "id": "71e0793c-3358-414e-8214-531736123f1c",
    "images": [
      "images/artwork_329_01.jpg"
    ],
    "primaryImage": "images/artwork_329_01.jpg"
  },
  {
    "arcgisGlobalId": "{71E0FC90-9890-4863-A04C-C68E3400D485}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43711542900007,
    "longitude": 12.33037181700007,
    "properties": {
      "globalid": "{71E0FC90-9890-4863-A04C-C68E3400D485}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/11 13:14:41+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 17:01:17+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": "SP218"
    },
    "id": "71e0fc90-9890-4863-a04c-c68e3400d485",
    "images": [
      "images/artwork_330_01.jpg"
    ],
    "primaryImage": "images/artwork_330_01.jpg"
  },
  {
    "arcgisGlobalId": "{7214C197-20DD-4A21-9F5A-424696A94D84}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.42995466900004,
    "longitude": 12.334106807000069,
    "properties": {
      "globalid": "{7214C197-20DD-4A21-9F5A-424696A94D84}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:32:40+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:32:40+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD002"
    },
    "id": "7214c197-20dd-4a21-9f5a-424696a94d84",
    "images": [
      "images/artwork_331_01.jpg"
    ],
    "primaryImage": "images/artwork_331_01.jpg"
  },
  {
    "arcgisGlobalId": "{7254A027-90D9-4B8B-8480-C94F1B4E837C}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43685830100003,
    "longitude": 12.334776314000067,
    "properties": {
      "globalid": "{7254A027-90D9-4B8B-8480-C94F1B4E837C}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/02 14:57:06+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/02 14:57:06+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM314C"
    },
    "id": "7254a027-90d9-4b8b-8480-c94f1b4e837c",
    "images": [
      "images/artwork_332_01.jpg"
    ],
    "primaryImage": "images/artwork_332_01.jpg"
  },
  {
    "arcgisGlobalId": "{72585653-F8B7-4A71-BDB0-A716FADD5896}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.440040993000025,
    "longitude": 12.327965726000059,
    "properties": {
      "globalid": "{72585653-F8B7-4A71-BDB0-A716FADD5896}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:27:15+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:27:15+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Santa Croce",
      "monument_code": "SC133_1"
    },
    "id": "72585653-f8b7-4a71-bdb0-a716fadd5896",
    "images": [
      "images/artwork_333_01.jpg"
    ],
    "primaryImage": "images/artwork_333_01.jpg"
  },
  {
    "arcgisGlobalId": "{734980F1-97EA-4757-89C8-F15E702E647A}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43615953400007,
    "longitude": 12.345957332000069,
    "properties": {
      "globalid": "{734980F1-97EA-4757-89C8-F15E702E647A}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/02 17:24:40+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/02 17:24:40+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Castello",
      "monument_code": "CS190A"
    },
    "id": "734980f1-97ea-4757-89c8-f15e702e647a",
    "images": [
      "images/artwork_334_01.jpg"
    ],
    "primaryImage": "images/artwork_334_01.jpg"
  },
  {
    "arcgisGlobalId": "{735EC671-68EA-4116-B436-01DF08A48A4A}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43364050000008,
    "longitude": 12.330551640000067,
    "properties": {
      "globalid": "{735EC671-68EA-4116-B436-01DF08A48A4A}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 15:25:52+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 12:59:05+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM169"
    },
    "id": "735ec671-68ea-4116-b436-01df08a48a4a",
    "images": [
      "images/artwork_335_01.jpg"
    ],
    "primaryImage": "images/artwork_335_01.jpg"
  },
  {
    "arcgisGlobalId": "{736A6482-A1BB-4BE5-8823-DBB2DFAB8FDB}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43823676900007,
    "longitude": 12.331897828000024,
    "properties": {
      "globalid": "{736A6482-A1BB-4BE5-8823-DBB2DFAB8FDB}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/29 15:47:50+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 15:47:50+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Polo",
      "monument_code": "SP166A"
    },
    "id": "736a6482-a1bb-4be5-8823-dbb2dfab8fdb",
    "images": [
      "images/artwork_336_01.jpg"
    ],
    "primaryImage": "images/artwork_336_01.jpg"
  },
  {
    "arcgisGlobalId": "{7402A14E-43BF-4E9A-8A60-E8CB8FAE916B}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43689061600003,
    "longitude": 12.319662760000028,
    "properties": {
      "globalid": "{7402A14E-43BF-4E9A-8A60-E8CB8FAE916B}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 13:33:07+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 14:29:38+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Santa Croce",
      "monument_code": "SC046"
    },
    "id": "7402a14e-43bf-4e9a-8a60-e8cb8fae916b",
    "images": [
      "images/artwork_337_01.jpg"
    ],
    "primaryImage": "images/artwork_337_01.jpg"
  },
  {
    "arcgisGlobalId": "{7438FA48-0D92-4E85-B79E-9FDE9AB15496}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.442824580000035,
    "longitude": 12.331624058000045,
    "properties": {
      "globalid": "{7438FA48-0D92-4E85-B79E-9FDE9AB15496}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:45:55+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/23 17:45:55+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Cannaregio",
      "monument_code": null
    },
    "id": "7438fa48-0d92-4e85-b79e-9fde9ab15496",
    "images": [
      "images/artwork_338_01.jpg"
    ],
    "primaryImage": "images/artwork_338_01.jpg"
  },
  {
    "arcgisGlobalId": "{745DF833-BD30-4517-B4AD-8824A52D1A0A}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43877073600004,
    "longitude": 12.334368085000051,
    "properties": {
      "globalid": "{745DF833-BD30-4517-B4AD-8824A52D1A0A}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/29 14:15:18+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 14:15:18+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Polo",
      "monument_code": "SP049"
    },
    "id": "745df833-bd30-4517-b4ad-8824a52d1a0a",
    "images": [
      "images/artwork_339_01.jpg"
    ],
    "primaryImage": "images/artwork_339_01.jpg"
  },
  {
    "arcgisGlobalId": "{74745000-12A2-4549-ABE1-7D8EC01FA18D}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43561946800003,
    "longitude": 12.338330684000027,
    "properties": {
      "globalid": "{74745000-12A2-4549-ABE1-7D8EC01FA18D}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 22:09:58+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 13:28:35+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM049"
    },
    "id": "74745000-12a2-4549-abe1-7d8ec01fa18d",
    "images": [
      "images/artwork_340_01.jpg"
    ],
    "primaryImage": "images/artwork_340_01.jpg"
  },
  {
    "arcgisGlobalId": "{74BB1C21-8299-46F1-946A-0D1D1948185A}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.452457896000055,
    "longitude": 12.350927396000031,
    "properties": {
      "globalid": "{74BB1C21-8299-46F1-946A-0D1D1948185A}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/03 17:22:49+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:25:03+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Murano",
      "monument_code": null
    },
    "id": "74bb1c21-8299-46f1-946a-0d1d1948185a",
    "images": [
      "images/artwork_341_01.jpg"
    ],
    "primaryImage": "images/artwork_341_01.jpg"
  },
  {
    "arcgisGlobalId": "{74CE24A5-507A-41B5-81ED-6BBADFB461AE}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43910961000006,
    "longitude": 12.334362510000062,
    "properties": {
      "globalid": "{74CE24A5-507A-41B5-81ED-6BBADFB461AE}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": "There's many on the same wall, just analyze them since they're in the same condition regardless",
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/11 13:42:39+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 14:19:30+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": "SP033"
    },
    "id": "74ce24a5-507a-41b5-81ed-6bbadfb461ae",
    "images": [
      "images/artwork_342_01.jpg",
      "images/artwork_342_02.jpg"
    ],
    "primaryImage": "images/artwork_342_01.jpg"
  },
  {
    "arcgisGlobalId": "{75562597-35E4-4F12-977C-40C8446E77AC}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43739589000006,
    "longitude": 12.333020110000064,
    "properties": {
      "globalid": "{75562597-35E4-4F12-977C-40C8446E77AC}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/11 13:42:10+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:54:39+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": null
    },
    "id": "75562597-35e4-4f12-977c-40c8446e77ac",
    "images": [
      "images/artwork_343_01.jpg"
    ],
    "primaryImage": "images/artwork_343_01.jpg"
  },
  {
    "arcgisGlobalId": "{758765FB-CA18-449C-9B05-D653C650B7B9}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.45473580000004,
    "longitude": 12.356665620000058,
    "properties": {
      "globalid": "{758765FB-CA18-449C-9B05-D653C650B7B9}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 16:02:50+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 16:02:50+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Murano",
      "monument_code": "LA57"
    },
    "id": "758765fb-ca18-449c-9b05-d653c650b7b9",
    "images": [
      "images/artwork_344_01.jpg"
    ],
    "primaryImage": "images/artwork_344_01.jpg"
  },
  {
    "arcgisGlobalId": "{75D63D0D-7B75-4658-9512-76EE0C3AAD4C}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44049227100004,
    "longitude": 12.321068421000064,
    "properties": {
      "globalid": "{75D63D0D-7B75-4658-9512-76EE0C3AAD4C}",
      "what_type_of_artwork_are_you_lo": "Monuments",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/25 13:36:09+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/25 14:25:50+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN20"
    },
    "id": "75d63d0d-7b75-4658-9512-76ee0c3aad4c",
    "images": [
      "images/artwork_345_01.jpg",
      "images/artwork_345_02.jpg",
      "images/artwork_345_03.jpg",
      "images/artwork_345_04.jpg",
      "images/artwork_345_05.jpg"
    ],
    "primaryImage": "images/artwork_345_01.jpg"
  },
  {
    "arcgisGlobalId": "{764188BA-4CF3-42D4-AA07-3C1B44BB0BA4}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.267501450000054,
    "longitude": 12.300295180000035,
    "properties": {
      "globalid": "{764188BA-4CF3-42D4-AA07-3C1B44BB0BA4}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 16:57:46+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 17:10:06+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Pellestrina",
      "monument_code": "LA148"
    },
    "id": "764188ba-4cf3-42d4-aa07-3c1b44bb0ba4",
    "images": [
      "images/artwork_346_01.jpg"
    ],
    "primaryImage": "images/artwork_346_01.jpg"
  },
  {
    "arcgisGlobalId": "{767E6335-579C-4D40-AEEB-9B031D0A6110}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.424084253000046,
    "longitude": 12.339270804000023,
    "properties": {
      "globalid": "{767E6335-579C-4D40-AEEB-9B031D0A6110}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": "all over walls",
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/12 14:16:46+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:58:32+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Guidecca",
      "monument_code": null
    },
    "id": "767e6335-579c-4d40-aeeb-9b031d0a6110",
    "images": [
      "images/artwork_347_01.jpg"
    ],
    "primaryImage": "images/artwork_347_01.jpg"
  },
  {
    "arcgisGlobalId": "{76FAD34A-6D3A-4572-BCC2-3958C9E52153}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44265498000004,
    "longitude": 12.334806050000054,
    "properties": {
      "globalid": "{76FAD34A-6D3A-4572-BCC2-3958C9E52153}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:45:52+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 13:46:43+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN216"
    },
    "id": "76fad34a-6d3a-4572-bcc2-3958c9e52153",
    "images": [
      "images/artwork_348_01.jpg"
    ],
    "primaryImage": "images/artwork_348_01.jpg"
  },
  {
    "arcgisGlobalId": "{77A3E50B-9245-4F7C-8FF0-B4EBD72608C3}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43507056000004,
    "longitude": 12.320367930000032,
    "properties": {
      "globalid": "{77A3E50B-9245-4F7C-8FF0-B4EBD72608C3}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/10/27 16:35:13+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 12:50:32+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD226"
    },
    "id": "77a3e50b-9245-4f7c-8ff0-b4ebd72608c3",
    "images": [
      "images/artwork_349_01.jpg"
    ],
    "primaryImage": "images/artwork_349_01.jpg"
  },
  {
    "arcgisGlobalId": "{77A86955-5CEE-46E2-9552-9D86F6415777}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44721766300006,
    "longitude": 12.328973817000076,
    "properties": {
      "globalid": "{77A86955-5CEE-46E2-9552-9D86F6415777}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/18 11:04:54+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 12:49:08+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN162"
    },
    "id": "77a86955-5cee-46e2-9552-9d86f6415777",
    "images": [
      "images/artwork_350_01.jpg"
    ],
    "primaryImage": "images/artwork_350_01.jpg"
  },
  {
    "arcgisGlobalId": "{77AB94B1-62A5-4F90-A860-E8F45CAE4BD4}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.432285300000046,
    "longitude": 12.315915910000058,
    "properties": {
      "globalid": "{77AB94B1-62A5-4F90-A860-E8F45CAE4BD4}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": "2 reliefs\nOnly Cup relief is in old data",
      "_3d_model_captured": "No",
      "CreationDate": "2026/10/27 15:06:36+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 11:28:03+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD188"
    },
    "id": "77ab94b1-62a5-4f90-a860-e8f45cae4bd4",
    "images": [
      "images/artwork_351_01.jpg",
      "images/artwork_351_02.jpg"
    ],
    "primaryImage": "images/artwork_351_01.jpg"
  },
  {
    "arcgisGlobalId": "{77B2D742-0AB0-4EC6-88CB-1FCD93FE3F38}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43409685000006,
    "longitude": 12.329210540000076,
    "properties": {
      "globalid": "{77B2D742-0AB0-4EC6-88CB-1FCD93FE3F38}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 15:26:35+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:47:24+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": null
    },
    "id": "77b2d742-0ab0-4ec6-88cb-1fcd93fe3f38",
    "images": [
      "images/artwork_352_01.jpg"
    ],
    "primaryImage": "images/artwork_352_01.jpg"
  },
  {
    "arcgisGlobalId": "{77D1E7DB-95C2-46C2-AFB3-83EF6E772B35}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.435174379000046,
    "longitude": 12.336619273000053,
    "properties": {
      "globalid": "{77D1E7DB-95C2-46C2-AFB3-83EF6E772B35}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/02 17:33:12+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/02 17:33:12+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM062"
    },
    "id": "77d1e7db-95c2-46c2-afb3-83ef6e772b35",
    "images": [
      "images/artwork_353_01.jpg"
    ],
    "primaryImage": "images/artwork_353_01.jpg"
  },
  {
    "arcgisGlobalId": "{7892E839-B81D-456A-BDEC-8C58649E0A18}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43591924700007,
    "longitude": 12.32791678700005,
    "properties": {
      "globalid": "{7892E839-B81D-456A-BDEC-8C58649E0A18}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:25:42+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:25:42+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Polo",
      "monument_code": "SP321"
    },
    "id": "7892e839-b81d-456a-bdec-8c58649e0a18",
    "images": [
      "images/artwork_354_01.jpg"
    ],
    "primaryImage": "images/artwork_354_01.jpg"
  },
  {
    "arcgisGlobalId": "{78F53B42-46C1-432F-A75E-9230D94C0533}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.42550607000004,
    "longitude": 12.32790349000004,
    "properties": {
      "globalid": "{78F53B42-46C1-432F-A75E-9230D94C0533}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/05 12:46:04+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:47:22+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Guidecca",
      "monument_code": null
    },
    "id": "78f53b42-46c1-432f-a75e-9230d94c0533",
    "images": [
      "images/artwork_355_01.jpg"
    ],
    "primaryImage": "images/artwork_355_01.jpg"
  },
  {
    "arcgisGlobalId": "{79474CB6-C24C-43CF-BFF2-9D8856D75C6F}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43229585000006,
    "longitude": 12.32934603900003,
    "properties": {
      "globalid": "{79474CB6-C24C-43CF-BFF2-9D8856D75C6F}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/02 17:33:28+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/02 17:33:28+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM158A"
    },
    "id": "79474cb6-c24c-43cf-bff2-9d8856d75c6f",
    "images": [
      "images/artwork_356_01.jpg"
    ],
    "primaryImage": "images/artwork_356_01.jpg"
  },
  {
    "arcgisGlobalId": "{7962461F-712D-40C9-B863-C51E5F6ABD71}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44047134300007,
    "longitude": 12.337082980000048,
    "properties": {
      "globalid": "{7962461F-712D-40C9-B863-C51E5F6ABD71}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/01 15:16:54+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/01 15:16:54+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN284"
    },
    "id": "7962461f-712d-40c9-b863-c51e5f6abd71",
    "images": [
      "images/artwork_357_01.jpg"
    ],
    "primaryImage": "images/artwork_357_01.jpg"
  },
  {
    "arcgisGlobalId": "{796363EF-ABF6-4C4A-B1E1-1456E38E0DE7}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.437907084000074,
    "longitude": 12.332383349000054,
    "properties": {
      "globalid": "{796363EF-ABF6-4C4A-B1E1-1456E38E0DE7}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:25:58+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:25:58+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Polo",
      "monument_code": "SP119"
    },
    "id": "796363ef-abf6-4c4a-b1e1-1456e38e0de7",
    "images": [
      "images/artwork_358_01.jpg"
    ],
    "primaryImage": "images/artwork_358_01.jpg"
  },
  {
    "arcgisGlobalId": "{79AFE4C1-71B5-4ABC-80CF-983377911345}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.435798394000074,
    "longitude": 12.33525178800005,
    "properties": {
      "globalid": "{79AFE4C1-71B5-4ABC-80CF-983377911345}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 22:10:48+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:48:49+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": null
    },
    "id": "79afe4c1-71b5-4abc-80cf-983377911345",
    "images": [
      "images/artwork_359_01.jpg"
    ],
    "primaryImage": "images/artwork_359_01.jpg"
  },
  {
    "arcgisGlobalId": "{79CAF5F1-4674-499E-AC3D-A149E8FB9BC8}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.434433385000034,
    "longitude": 12.324581935000026,
    "properties": {
      "globalid": "{79CAF5F1-4674-499E-AC3D-A149E8FB9BC8}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:34:32+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:34:32+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD318"
    },
    "id": "79caf5f1-4674-499e-ac3d-a149e8fb9bc8",
    "images": [
      "images/artwork_360_01.jpg"
    ],
    "primaryImage": "images/artwork_360_01.jpg"
  },
  {
    "arcgisGlobalId": "{79D32EA7-76D2-495F-9C3B-4B6886BA96E6}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.430208994000054,
    "longitude": 12.333740394000074,
    "properties": {
      "globalid": "{79D32EA7-76D2-495F-9C3B-4B6886BA96E6}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/10/27 16:54:01+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 11:45:43+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD008"
    },
    "id": "79d32ea7-76d2-495f-9c3b-4b6886ba96e6",
    "images": [
      "images/artwork_361_01.jpg"
    ],
    "primaryImage": "images/artwork_361_01.jpg"
  },
  {
    "arcgisGlobalId": "{7A088992-36F1-4AD2-AA6A-6395A16D23AC}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43715253500005,
    "longitude": 12.346971193000059,
    "properties": {
      "globalid": "{7A088992-36F1-4AD2-AA6A-6395A16D23AC}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/20 15:00:02+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 10:31:27+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS164"
    },
    "id": "7a088992-36f1-4ad2-aa6a-6395a16d23ac",
    "images": [
      "images/artwork_362_01.jpg"
    ],
    "primaryImage": "images/artwork_362_01.jpg"
  },
  {
    "arcgisGlobalId": "{7B2E095B-02BD-4609-901B-5F1AD9D85CF7}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43779359600006,
    "longitude": 12.335961868000027,
    "properties": {
      "globalid": "{7B2E095B-02BD-4609-901B-5F1AD9D85CF7}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 22:10:29+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:42:52+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": null
    },
    "id": "7b2e095b-02bd-4609-901b-5f1ad9d85cf7",
    "images": [
      "images/artwork_363_01.jpg"
    ],
    "primaryImage": "images/artwork_363_01.jpg"
  },
  {
    "arcgisGlobalId": "{7B6733A7-83D3-4C8A-88EB-56CAC070DB94}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.444564170000035,
    "longitude": 12.336493780000069,
    "properties": {
      "globalid": "{7B6733A7-83D3-4C8A-88EB-56CAC070DB94}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:45:53+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 13:44:21+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN339"
    },
    "id": "7b6733a7-83d3-4c8a-88eb-56cac070db94",
    "images": [
      "images/artwork_364_01.jpg"
    ],
    "primaryImage": "images/artwork_364_01.jpg"
  },
  {
    "arcgisGlobalId": "{7BAF4FE1-F1B7-4BD0-907F-68946F5FF7B8}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43672168000006,
    "longitude": 12.33414168400003,
    "properties": {
      "globalid": "{7BAF4FE1-F1B7-4BD0-907F-68946F5FF7B8}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/02 14:57:17+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/02 14:57:17+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM280"
    },
    "id": "7baf4fe1-f1b7-4bd0-907f-68946f5ff7b8",
    "images": [
      "images/artwork_365_01.jpg"
    ],
    "primaryImage": "images/artwork_365_01.jpg"
  },
  {
    "arcgisGlobalId": "{7BBB1F2C-F660-4767-8AE5-17F9731225C4}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43094998600003,
    "longitude": 12.326311063000048,
    "properties": {
      "globalid": "{7BBB1F2C-F660-4767-8AE5-17F9731225C4}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:33:24+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:33:24+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD125"
    },
    "id": "7bbb1f2c-f660-4767-8ae5-17f9731225c4",
    "images": [
      "images/artwork_366_01.jpg"
    ],
    "primaryImage": "images/artwork_366_01.jpg"
  },
  {
    "arcgisGlobalId": "{7BEADDDB-465B-4051-A057-25CA5FE5ED14}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.434114358000045,
    "longitude": 12.359016747000055,
    "properties": {
      "globalid": "{7BEADDDB-465B-4051-A057-25CA5FE5ED14}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 20:34:28+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 14:24:55+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS007C"
    },
    "id": "7beadddb-465b-4051-a057-25ca5fe5ed14",
    "images": [
      "images/artwork_367_01.jpg"
    ],
    "primaryImage": "images/artwork_367_01.jpg"
  },
  {
    "arcgisGlobalId": "{7BF627E0-37EF-4FF5-9D59-4E573CD80A09}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.438082347000034,
    "longitude": 12.33510000800004,
    "properties": {
      "globalid": "{7BF627E0-37EF-4FF5-9D59-4E573CD80A09}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/29 13:24:29+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 13:24:29+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Polo",
      "monument_code": "SP059A"
    },
    "id": "7bf627e0-37ef-4ff5-9d59-4e573cd80a09",
    "images": [
      "images/artwork_368_01.jpg"
    ],
    "primaryImage": "images/artwork_368_01.jpg"
  },
  {
    "arcgisGlobalId": "{7C1829CD-7E94-43CE-AF5F-BC89115D0D64}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.42525877200006,
    "longitude": 12.363616512000021,
    "properties": {
      "globalid": "{7C1829CD-7E94-43CE-AF5F-BC89115D0D64}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/12 14:16:53+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:58:42+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": null
    },
    "id": "7c1829cd-7e94-43ce-af5f-bc89115d0d64",
    "images": [
      "images/artwork_369_01.jpg"
    ],
    "primaryImage": "images/artwork_369_01.jpg"
  },
  {
    "arcgisGlobalId": "{7C47ADFA-A044-4E47-BF01-BACC6997E152}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.45292735400005,
    "longitude": 12.353972056000032,
    "properties": {
      "globalid": "{7C47ADFA-A044-4E47-BF01-BACC6997E152}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/03 13:16:04+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:22:40+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Murano",
      "monument_code": null
    },
    "id": "7c47adfa-a044-4e47-bf01-bacc6997e152",
    "images": [
      "images/artwork_370_01.jpg"
    ],
    "primaryImage": "images/artwork_370_01.jpg"
  },
  {
    "arcgisGlobalId": "{7CA5EDD0-BAD2-45B8-9AE5-E5E1032A4C37}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.454535186000044,
    "longitude": 12.353212349000046,
    "properties": {
      "globalid": "{7CA5EDD0-BAD2-45B8-9AE5-E5E1032A4C37}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/03 17:22:39+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:26:14+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Murano",
      "monument_code": null
    },
    "id": "7ca5edd0-bad2-45b8-9ae5-e5e1032a4c37",
    "images": [
      "images/artwork_371_01.jpg"
    ],
    "primaryImage": "images/artwork_371_01.jpg"
  },
  {
    "arcgisGlobalId": "{7CA9648E-B312-47C9-9656-5BD4D220EE3E}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.443857612000045,
    "longitude": 12.330198473000053,
    "properties": {
      "globalid": "{7CA9648E-B312-47C9-9656-5BD4D220EE3E}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:46:00+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 15:47:38+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN072"
    },
    "id": "7ca9648e-b312-47c9-9656-5bd4d220ee3e",
    "images": [
      "images/artwork_372_01.jpg"
    ],
    "primaryImage": "images/artwork_372_01.jpg"
  },
  {
    "arcgisGlobalId": "{7CE19088-6DD9-4630-B976-06D6DF97BE37}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.435485690000064,
    "longitude": 12.324202222000054,
    "properties": {
      "globalid": "{7CE19088-6DD9-4630-B976-06D6DF97BE37}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 13:38:45+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/18 13:38:45+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Santa Croce",
      "monument_code": null
    },
    "id": "7ce19088-6dd9-4630-b976-06d6df97be37",
    "images": [
      "images/artwork_373_01.jpg"
    ],
    "primaryImage": "images/artwork_373_01.jpg"
  },
  {
    "arcgisGlobalId": "{7D2078C3-6E7B-425F-B2FC-937AF24B5490}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43777770400004,
    "longitude": 12.330266312000049,
    "properties": {
      "globalid": "{7D2078C3-6E7B-425F-B2FC-937AF24B5490}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/29 16:58:46+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 16:58:46+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Polo",
      "monument_code": "SP246_1"
    },
    "id": "7d2078c3-6e7b-425f-b2fc-937af24b5490",
    "images": [
      "images/artwork_374_01.jpg"
    ],
    "primaryImage": "images/artwork_374_01.jpg"
  },
  {
    "arcgisGlobalId": "{7D8A7202-89BC-4199-81DD-80870D29E688}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43631910600004,
    "longitude": 12.334918048000077,
    "properties": {
      "globalid": "{7D8A7202-89BC-4199-81DD-80870D29E688}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 22:10:40+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:43:12+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": null
    },
    "id": "7d8a7202-89bc-4199-81dd-80870d29e688",
    "images": [
      "images/artwork_375_01.jpg"
    ],
    "primaryImage": "images/artwork_375_01.jpg"
  },
  {
    "arcgisGlobalId": "{7D9EFB8F-7219-4BBF-8A4A-17A338C78DEE}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43985210200003,
    "longitude": 12.327374177000024,
    "properties": {
      "globalid": "{7D9EFB8F-7219-4BBF-8A4A-17A338C78DEE}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 13:47:39+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 15:50:49+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Santa Croce",
      "monument_code": "SC131"
    },
    "id": "7d9efb8f-7219-4bbf-8a4a-17a338c78dee",
    "images": [
      "images/artwork_376_01.jpg"
    ],
    "primaryImage": "images/artwork_376_01.jpg"
  },
  {
    "arcgisGlobalId": "{7E1920B7-6C6E-4CD6-A680-FFBBB0B65C80}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44004685700003,
    "longitude": 12.325645611000027,
    "properties": {
      "globalid": "{7E1920B7-6C6E-4CD6-A680-FFBBB0B65C80}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 13:46:39+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/18 13:46:39+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Santa Croce",
      "monument_code": null
    },
    "id": "7e1920b7-6c6e-4cd6-a680-ffbbb0b65c80",
    "images": [
      "images/artwork_377_01.jpg",
      "images/artwork_377_02.jpg"
    ],
    "primaryImage": "images/artwork_377_01.jpg"
  },
  {
    "arcgisGlobalId": "{7E208272-05F8-4AA9-97E1-C44C945C3DE1}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.425565480000046,
    "longitude": 12.322771040000077,
    "properties": {
      "globalid": "{7E208272-05F8-4AA9-97E1-C44C945C3DE1}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/05 12:46:15+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:51:12+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Guidecca",
      "monument_code": null
    },
    "id": "7e208272-05f8-4aa9-97e1-c44c945c3de1",
    "images": [
      "images/artwork_378_01.jpg"
    ],
    "primaryImage": "images/artwork_378_01.jpg"
  },
  {
    "arcgisGlobalId": "{7E6D614E-91A8-4BB1-85BC-32D95A42A9FF}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43049384100004,
    "longitude": 12.33344900000003,
    "properties": {
      "globalid": "{7E6D614E-91A8-4BB1-85BC-32D95A42A9FF}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/10/27 16:54:12+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 11:46:55+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD012"
    },
    "id": "7e6d614e-91a8-4bb1-85bc-32d95a42a9ff",
    "images": [
      "images/artwork_379_01.jpg"
    ],
    "primaryImage": "images/artwork_379_01.jpg"
  },
  {
    "arcgisGlobalId": "{7FC145BB-58C8-4CE6-9947-73F117949ABC}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43536081700006,
    "longitude": 12.327905165000061,
    "properties": {
      "globalid": "{7FC145BB-58C8-4CE6-9947-73F117949ABC}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/11 13:00:28+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:58:01+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": null
    },
    "id": "7fc145bb-58c8-4ce6-9947-73f117949abc",
    "images": [
      "images/artwork_380_01.jpg"
    ],
    "primaryImage": "images/artwork_380_01.jpg"
  },
  {
    "arcgisGlobalId": "{7FFDECD6-70AB-40CB-AC58-0AB2F8059C3B}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43201717000005,
    "longitude": 12.320442980000053,
    "properties": {
      "globalid": "{7FFDECD6-70AB-40CB-AC58-0AB2F8059C3B}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/10/26 14:20:38+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 11:34:48+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD181"
    },
    "id": "7ffdecd6-70ab-40cb-ac58-0ab2f8059c3b",
    "images": [
      "images/artwork_381_01.jpg"
    ],
    "primaryImage": "images/artwork_381_01.jpg"
  },
  {
    "arcgisGlobalId": "{8093FF1C-2CF2-42DE-AC57-1DF2A9190C4E}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.45606389000005,
    "longitude": 12.355976130000045,
    "properties": {
      "globalid": "{8093FF1C-2CF2-42DE-AC57-1DF2A9190C4E}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/03 15:18:31+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:26:36+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Murano",
      "monument_code": null
    },
    "id": "8093ff1c-2cf2-42de-ac57-1df2a9190c4e",
    "images": [
      "images/artwork_382_01.jpg",
      "images/artwork_382_02.jpg",
      "images/artwork_382_03.jpg"
    ],
    "primaryImage": "images/artwork_382_01.jpg"
  },
  {
    "arcgisGlobalId": "{8111A0EB-439C-443B-86B8-D6BE26A740DC}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44522910500007,
    "longitude": 12.332271148000075,
    "properties": {
      "globalid": "{8111A0EB-439C-443B-86B8-D6BE26A740DC}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:46:28+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 13:20:32+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN178"
    },
    "id": "8111a0eb-439c-443b-86b8-d6be26a740dc",
    "images": [
      "images/artwork_383_01.jpg"
    ],
    "primaryImage": "images/artwork_383_01.jpg"
  },
  {
    "arcgisGlobalId": "{81BD8B1E-2FD4-4A26-BD35-1B4273C20718}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43363852400006,
    "longitude": 12.335384902000044,
    "properties": {
      "globalid": "{81BD8B1E-2FD4-4A26-BD35-1B4273C20718}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/02 17:33:19+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/02 17:33:19+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM093"
    },
    "id": "81bd8b1e-2fd4-4a26-bd35-1b4273c20718",
    "images": [
      "images/artwork_384_01.jpg"
    ],
    "primaryImage": "images/artwork_384_01.jpg"
  },
  {
    "arcgisGlobalId": "{81BE0781-45FA-4910-86C2-6D2861F85BA5}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.433121913000036,
    "longitude": 12.355788142000051,
    "properties": {
      "globalid": "{81BE0781-45FA-4910-86C2-6D2861F85BA5}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/02 17:25:16+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/02 17:25:16+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Castello",
      "monument_code": "CS087"
    },
    "id": "81be0781-45fa-4910-86c2-6d2861f85ba5",
    "images": [
      "images/artwork_385_01.jpg"
    ],
    "primaryImage": "images/artwork_385_01.jpg"
  },
  {
    "arcgisGlobalId": "{820E8FD7-367C-4ACE-B923-8C23DB931311}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.439466855000035,
    "longitude": 12.334656683000048,
    "properties": {
      "globalid": "{820E8FD7-367C-4ACE-B923-8C23DB931311}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:26:21+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 21:35:50+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": "SP018"
    },
    "id": "820e8fd7-367c-4ace-b923-8c23db931311",
    "images": [
      "images/artwork_386_01.jpg"
    ],
    "primaryImage": "images/artwork_386_01.jpg"
  },
  {
    "arcgisGlobalId": "{822815DC-0586-45D0-93AA-D7B7496CD25F}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43253685500008,
    "longitude": 12.356889654000042,
    "properties": {
      "globalid": "{822815DC-0586-45D0-93AA-D7B7496CD25F}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 20:34:20+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 09:55:48+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS042"
    },
    "id": "822815dc-0586-45d0-93aa-d7b7496cd25f",
    "images": [
      "images/artwork_387_01.jpg"
    ],
    "primaryImage": "images/artwork_387_01.jpg"
  },
  {
    "arcgisGlobalId": "{822D885E-D8AE-45A1-9960-D7E5352C2CE7}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43626566800003,
    "longitude": 12.328042587000027,
    "properties": {
      "globalid": "{822D885E-D8AE-45A1-9960-D7E5352C2CE7}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/11 13:01:06+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:59:51+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": null
    },
    "id": "822d885e-d8ae-45a1-9960-d7e5352c2ce7",
    "images": [
      "images/artwork_388_01.jpg"
    ],
    "primaryImage": "images/artwork_388_01.jpg"
  },
  {
    "arcgisGlobalId": "{82649B88-E7CA-4637-8A9F-0F2A1C1B1ADE}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44387831000006,
    "longitude": 12.329124930000035,
    "properties": {
      "globalid": "{82649B88-E7CA-4637-8A9F-0F2A1C1B1ADE}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/01 16:03:24+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 16:03:24+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN073"
    },
    "id": "82649b88-e7ca-4637-8a9f-0f2a1c1b1ade",
    "images": [
      "images/artwork_389_01.jpg"
    ],
    "primaryImage": "images/artwork_389_01.jpg"
  },
  {
    "arcgisGlobalId": "{8316DDEC-F829-468C-94DD-94D800EF2D2E}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44018367000007,
    "longitude": 12.332573050000065,
    "properties": {
      "globalid": "{8316DDEC-F829-468C-94DD-94D800EF2D2E}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/11 13:42:42+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 15:31:00+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": "SP205"
    },
    "id": "8316ddec-f829-468c-94dd-94d800ef2d2e",
    "images": [
      "images/artwork_390_01.jpg"
    ],
    "primaryImage": "images/artwork_390_01.jpg"
  },
  {
    "arcgisGlobalId": "{833F1918-30BB-464D-AD6C-72C6172C8447}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44130589700006,
    "longitude": 12.333963570000037,
    "properties": {
      "globalid": "{833F1918-30BB-464D-AD6C-72C6172C8447}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:45:47+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 15:32:30+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN229"
    },
    "id": "833f1918-30bb-464d-ad6c-72c6172c8447",
    "images": [
      "images/artwork_391_01.jpg"
    ],
    "primaryImage": "images/artwork_391_01.jpg"
  },
  {
    "arcgisGlobalId": "{83B1D0D5-7490-4B24-A1C6-2D9F537837A3}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.435743788000025,
    "longitude": 12.316402090000054,
    "properties": {
      "globalid": "{83B1D0D5-7490-4B24-A1C6-2D9F537837A3}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 13:31:43+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/18 13:31:43+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Santa Croce",
      "monument_code": null
    },
    "id": "83b1d0d5-7490-4b24-a1c6-2d9f537837a3",
    "images": [
      "images/artwork_392_01.jpg"
    ],
    "primaryImage": "images/artwork_392_01.jpg"
  },
  {
    "arcgisGlobalId": "{843C5E18-BA56-424F-8CC9-BEC1D3C24056}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43498544900007,
    "longitude": 12.345418794000068,
    "properties": {
      "globalid": "{843C5E18-BA56-424F-8CC9-BEC1D3C24056}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": "Only have old data on the reliefs with the animal",
      "_3d_model_captured": null,
      "CreationDate": "2026/11/20 15:00:34+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 10:47:23+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS225"
    },
    "id": "843c5e18-ba56-424f-8cc9-bec1d3c24056",
    "images": [
      "images/artwork_393_01.jpg",
      "images/artwork_393_02.jpg"
    ],
    "primaryImage": "images/artwork_393_01.jpg"
  },
  {
    "arcgisGlobalId": "{8450CB6A-2B9C-4F4B-820D-C09D94E561DF}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43255583300004,
    "longitude": 12.357084976000067,
    "properties": {
      "globalid": "{8450CB6A-2B9C-4F4B-820D-C09D94E561DF}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 20:34:23+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 09:54:19+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS041"
    },
    "id": "8450cb6a-2b9c-4f4b-820d-c09d94e561df",
    "images": [
      "images/artwork_394_01.jpg"
    ],
    "primaryImage": "images/artwork_394_01.jpg"
  },
  {
    "arcgisGlobalId": "{8450E147-F002-40E5-BA89-240084641890}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.42610393800004,
    "longitude": 12.327829683000061,
    "properties": {
      "globalid": "{8450E147-F002-40E5-BA89-240084641890}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/12 14:16:15+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:55:44+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Guidecca",
      "monument_code": null
    },
    "id": "8450e147-f002-40e5-ba89-240084641890",
    "images": [
      "images/artwork_395_01.jpg"
    ],
    "primaryImage": "images/artwork_395_01.jpg"
  },
  {
    "arcgisGlobalId": "{84517065-C8D0-44C8-B3D8-B42AFC874016}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43648538600007,
    "longitude": 12.335671534000028,
    "properties": {
      "globalid": "{84517065-C8D0-44C8-B3D8-B42AFC874016}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 22:10:35+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:43:05+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": null
    },
    "id": "84517065-c8d0-44c8-b3d8-b42afc874016",
    "images": [
      "images/artwork_396_01.jpg"
    ],
    "primaryImage": "images/artwork_396_01.jpg"
  },
  {
    "arcgisGlobalId": "{84A550BA-B718-402B-B334-BC71BFE7615D}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44099676400003,
    "longitude": 12.33662322300006,
    "properties": {
      "globalid": "{84A550BA-B718-402B-B334-BC71BFE7615D}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:45:31+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/23 17:45:31+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Cannaregio",
      "monument_code": null
    },
    "id": "84a550ba-b718-402b-b334-bc71bfe7615d",
    "images": [
      "images/artwork_397_01.jpg"
    ],
    "primaryImage": "images/artwork_397_01.jpg"
  },
  {
    "arcgisGlobalId": "{84DFA278-0F91-4B9A-B95D-BBF1A5CD932D}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.434198726000034,
    "longitude": 12.320664984000075,
    "properties": {
      "globalid": "{84DFA278-0F91-4B9A-B95D-BBF1A5CD932D}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": "sun",
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:34:11+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:34:11+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD236"
    },
    "id": "84dfa278-0f91-4b9a-b95d-bbf1a5cd932d",
    "images": [
      "images/artwork_398_01.jpg"
    ],
    "primaryImage": "images/artwork_398_01.jpg"
  },
  {
    "arcgisGlobalId": "{851E75E5-A465-48D8-89D0-C43C007DAAE6}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44661010800007,
    "longitude": 12.324971786000049,
    "properties": {
      "globalid": "{851E75E5-A465-48D8-89D0-C43C007DAAE6}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/18 11:04:47+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 12:42:40+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN153"
    },
    "id": "851e75e5-a465-48d8-89d0-c43c007daae6",
    "images": [
      "images/artwork_399_01.jpg"
    ],
    "primaryImage": "images/artwork_399_01.jpg"
  },
  {
    "arcgisGlobalId": "{854D099A-53CE-4ED7-A5D7-E649308BB753}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43524890300006,
    "longitude": 12.336313436000069,
    "properties": {
      "globalid": "{854D099A-53CE-4ED7-A5D7-E649308BB753}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 16:04:11+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:39:51+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": null
    },
    "id": "854d099a-53ce-4ed7-a5d7-e649308bb753",
    "images": [
      "images/artwork_400_01.jpg"
    ],
    "primaryImage": "images/artwork_400_01.jpg"
  },
  {
    "arcgisGlobalId": "{8558781C-8EC9-4AA9-B281-A24E689465F3}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43909395000003,
    "longitude": 12.334043734000034,
    "properties": {
      "globalid": "{8558781C-8EC9-4AA9-B281-A24E689465F3}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:26:26+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:26:26+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Polo",
      "monument_code": "SP041"
    },
    "id": "8558781c-8ec9-4aa9-b281-a24e689465f3",
    "images": [
      "images/artwork_401_01.jpg"
    ],
    "primaryImage": "images/artwork_401_01.jpg"
  },
  {
    "arcgisGlobalId": "{85BCF5D2-87FB-46C5-9780-27B76062CCFB}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.440146069000036,
    "longitude": 12.32419096500007,
    "properties": {
      "globalid": "{85BCF5D2-87FB-46C5-9780-27B76062CCFB}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 13:42:42+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/18 13:42:42+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Santa Croce",
      "monument_code": null
    },
    "id": "85bcf5d2-87fb-46c5-9780-27b76062ccfb",
    "images": [
      "images/artwork_402_01.jpg"
    ],
    "primaryImage": "images/artwork_402_01.jpg"
  },
  {
    "arcgisGlobalId": "{85C4ED78-9C75-432E-A9D8-417440BE39AC}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.430580890000044,
    "longitude": 12.355780410000023,
    "properties": {
      "globalid": "{85C4ED78-9C75-432E-A9D8-417440BE39AC}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/11 13:41:54+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:53:10+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": null
    },
    "id": "85c4ed78-9c75-432e-a9d8-417440be39ac",
    "images": [
      "images/artwork_403_01.jpg"
    ],
    "primaryImage": "images/artwork_403_01.jpg"
  },
  {
    "arcgisGlobalId": "{85E90F67-62C9-430D-A09E-722A7C973C14}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.432703840000045,
    "longitude": 12.331704030000026,
    "properties": {
      "globalid": "{85E90F67-62C9-430D-A09E-722A7C973C14}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 15:24:59+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:39:25+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": null
    },
    "id": "85e90f67-62c9-430d-a09e-722a7c973c14",
    "images": [
      "images/artwork_404_01.jpg"
    ],
    "primaryImage": "images/artwork_404_01.jpg"
  },
  {
    "arcgisGlobalId": "{85EE4E3D-2AD3-41D6-B9D2-60C58DAA20F5}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43622050000005,
    "longitude": 12.322612330000027,
    "properties": {
      "globalid": "{85EE4E3D-2AD3-41D6-B9D2-60C58DAA20F5}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/02 16:15:01+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/02 16:15:01+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD338"
    },
    "id": "85ee4e3d-2ad3-41d6-b9d2-60c58daa20f5",
    "images": [
      "images/artwork_405_01.jpg"
    ],
    "primaryImage": "images/artwork_405_01.jpg"
  },
  {
    "arcgisGlobalId": "{860F7559-9CDE-434C-810F-82A2C3AE2E3F}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43980850000003,
    "longitude": 12.339362470000026,
    "properties": {
      "globalid": "{860F7559-9CDE-434C-810F-82A2C3AE2E3F}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:45:59+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 14:44:40+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN443"
    },
    "id": "860f7559-9cde-434c-810f-82a2c3ae2e3f",
    "images": [
      "images/artwork_406_01.jpg"
    ],
    "primaryImage": "images/artwork_406_01.jpg"
  },
  {
    "arcgisGlobalId": "{86B50D43-558A-4069-9EA9-C53BCF0E3CAF}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.440346721000026,
    "longitude": 12.338283309000076,
    "properties": {
      "globalid": "{86B50D43-558A-4069-9EA9-C53BCF0E3CAF}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/01 15:16:35+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/01 20:29:44+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN281D"
    },
    "id": "86b50d43-558a-4069-9ea9-c53bcf0e3caf",
    "images": [
      "images/artwork_407_01.jpg"
    ],
    "primaryImage": "images/artwork_407_01.jpg"
  },
  {
    "arcgisGlobalId": "{8764B81B-A715-4119-9B5D-D7610BC6C374}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43947540800008,
    "longitude": 12.334900488000073,
    "properties": {
      "globalid": "{8764B81B-A715-4119-9B5D-D7610BC6C374}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:26:41+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:26:41+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Polo",
      "monument_code": "SP012"
    },
    "id": "8764b81b-a715-4119-9b5d-d7610bc6c374",
    "images": [
      "images/artwork_408_01.jpg"
    ],
    "primaryImage": "images/artwork_408_01.jpg"
  },
  {
    "arcgisGlobalId": "{87C9C2C6-4F0E-40CE-8A07-5614160FA926}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43816496200003,
    "longitude": 12.337393668000061,
    "properties": {
      "globalid": "{87C9C2C6-4F0E-40CE-8A07-5614160FA926}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 22:10:14+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:42:28+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": null
    },
    "id": "87c9c2c6-4f0e-40ce-8a07-5614160fa926",
    "images": [
      "images/artwork_409_01.jpg"
    ],
    "primaryImage": "images/artwork_409_01.jpg"
  },
  {
    "arcgisGlobalId": "{88458973-195F-4B89-A950-0C5483F78EB3}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.437116795000065,
    "longitude": 12.330034375000025,
    "properties": {
      "globalid": "{88458973-195F-4B89-A950-0C5483F78EB3}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:25:50+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:25:50+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Polo",
      "monument_code": "SP219"
    },
    "id": "88458973-195f-4b89-a950-0c5483f78eb3",
    "images": [
      "images/artwork_410_01.jpg"
    ],
    "primaryImage": "images/artwork_410_01.jpg"
  },
  {
    "arcgisGlobalId": "{88840959-ECD9-4A44-98A8-BD9DEC5A4774}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.434066890000054,
    "longitude": 12.327910460000055,
    "properties": {
      "globalid": "{88840959-ECD9-4A44-98A8-BD9DEC5A4774}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 15:27:50+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 12:57:40+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM190"
    },
    "id": "88840959-ecd9-4a44-98a8-bd9dec5a4774",
    "images": [
      "images/artwork_411_01.jpg"
    ],
    "primaryImage": "images/artwork_411_01.jpg"
  },
  {
    "arcgisGlobalId": "{88C6D3DA-538F-41D7-8B39-37494FB6E256}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.438327350000066,
    "longitude": 12.335050740000042,
    "properties": {
      "globalid": "{88C6D3DA-538F-41D7-8B39-37494FB6E256}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/11 13:42:23+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 14:03:20+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": "SP061"
    },
    "id": "88c6d3da-538f-41d7-8b39-37494fb6e256",
    "images": [
      "images/artwork_412_01.jpg"
    ],
    "primaryImage": "images/artwork_412_01.jpg"
  },
  {
    "arcgisGlobalId": "{890C3F24-27DB-4349-B755-601E5F21DA31}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44057311900008,
    "longitude": 12.33905065700003,
    "properties": {
      "globalid": "{890C3F24-27DB-4349-B755-601E5F21DA31}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:47:50+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 14:39:49+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN369"
    },
    "id": "890c3f24-27db-4349-b755-601e5f21da31",
    "images": [
      "images/artwork_413_01.jpg"
    ],
    "primaryImage": "images/artwork_413_01.jpg"
  },
  {
    "arcgisGlobalId": "{899D7BE6-3A6F-4280-93CD-473BCE96BD99}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.42936675300007,
    "longitude": 12.330420910000043,
    "properties": {
      "globalid": "{899D7BE6-3A6F-4280-93CD-473BCE96BD99}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:33:08+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:33:08+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD040"
    },
    "id": "899d7be6-3a6f-4280-93cd-473bce96bd99",
    "images": [
      "images/artwork_414_01.jpg"
    ],
    "primaryImage": "images/artwork_414_01.jpg"
  },
  {
    "arcgisGlobalId": "{8A43E09C-3F6E-46D0-BE48-095DEA3F5DF5}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.432683230000066,
    "longitude": 12.332559200000048,
    "properties": {
      "globalid": "{8A43E09C-3F6E-46D0-BE48-095DEA3F5DF5}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 15:24:39+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 13:31:15+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM130"
    },
    "id": "8a43e09c-3f6e-46d0-be48-095dea3f5df5",
    "images": [
      "images/artwork_415_01.jpg"
    ],
    "primaryImage": "images/artwork_415_01.jpg"
  },
  {
    "arcgisGlobalId": "{8A4BF66F-5762-407D-998F-55CD9EEF17BD}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43943545500008,
    "longitude": 12.324207594000029,
    "properties": {
      "globalid": "{8A4BF66F-5762-407D-998F-55CD9EEF17BD}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 13:41:58+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/18 13:41:58+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Santa Croce",
      "monument_code": null
    },
    "id": "8a4bf66f-5762-407d-998f-55cd9eef17bd",
    "images": [
      "images/artwork_416_01.jpg"
    ],
    "primaryImage": "images/artwork_416_01.jpg"
  },
  {
    "arcgisGlobalId": "{8A5930AA-1553-40BC-AAD6-563D413033A2}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.430627695000055,
    "longitude": 12.324277194000047,
    "properties": {
      "globalid": "{8A5930AA-1553-40BC-AAD6-563D413033A2}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": "Covered by construction",
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:33:34+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:33:34+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD158"
    },
    "id": "8a5930aa-1553-40bc-aad6-563d413033a2",
    "images": [
      "images/artwork_417_01.jpg"
    ],
    "primaryImage": "images/artwork_417_01.jpg"
  },
  {
    "arcgisGlobalId": "{8AD046F9-F0F4-429B-8328-7BC8529E9696}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43007967200003,
    "longitude": 12.355938851000076,
    "properties": {
      "globalid": "{8AD046F9-F0F4-429B-8328-7BC8529E9696}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/10 12:50:45+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 15:25:47+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS_PUB_G"
    },
    "id": "8ad046f9-f0f4-429b-8328-7bc8529e9696",
    "images": [
      "images/artwork_418_01.jpg"
    ],
    "primaryImage": "images/artwork_418_01.jpg"
  },
  {
    "arcgisGlobalId": "{8BF18373-877E-4964-9652-1BF466D82036}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.45605499800007,
    "longitude": 12.351862069000049,
    "properties": {
      "globalid": "{8BF18373-877E-4964-9652-1BF466D82036}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/01 15:15:18+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/01 15:15:18+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Murano",
      "monument_code": "LA14B"
    },
    "id": "8bf18373-877e-4964-9652-1bf466d82036",
    "images": [
      "images/artwork_419_01.jpg"
    ],
    "primaryImage": "images/artwork_419_01.jpg"
  },
  {
    "arcgisGlobalId": "{8C7281A0-7658-450F-AFCE-00767FC85A9F}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43905425100007,
    "longitude": 12.334404394000046,
    "properties": {
      "globalid": "{8C7281A0-7658-450F-AFCE-00767FC85A9F}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:26:44+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:26:44+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Polo",
      "monument_code": "SP017B"
    },
    "id": "8c7281a0-7658-450f-afce-00767fc85a9f",
    "images": [
      "images/artwork_420_01.jpg"
    ],
    "primaryImage": "images/artwork_420_01.jpg"
  },
  {
    "arcgisGlobalId": "{8CBA4031-9509-48DC-9E5C-C5BE035A4B30}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43707510300004,
    "longitude": 12.33359138000003,
    "properties": {
      "globalid": "{8CBA4031-9509-48DC-9E5C-C5BE035A4B30}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:26:30+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:26:30+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Polo",
      "monument_code": "SP100B"
    },
    "id": "8cba4031-9509-48dc-9e5c-c5be035a4b30",
    "images": [
      "images/artwork_421_01.jpg"
    ],
    "primaryImage": "images/artwork_421_01.jpg"
  },
  {
    "arcgisGlobalId": "{8D3D80D8-8033-492D-B11C-FE62F28EFB9D}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43981203000004,
    "longitude": 12.330502280000076,
    "properties": {
      "globalid": "{8D3D80D8-8033-492D-B11C-FE62F28EFB9D}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/11 13:42:46+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 15:41:44+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Santa Croce",
      "monument_code": "SC190C"
    },
    "id": "8d3d80d8-8033-492d-b11c-fe62f28efb9d",
    "images": [
      "images/artwork_422_01.jpg"
    ],
    "primaryImage": "images/artwork_422_01.jpg"
  },
  {
    "arcgisGlobalId": "{8DDF5798-83B2-49B9-9C37-E6A391DCBAF6}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44331715200008,
    "longitude": 12.327870447000066,
    "properties": {
      "globalid": "{8DDF5798-83B2-49B9-9C37-E6A391DCBAF6}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/18 11:45:39+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 12:55:56+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN059"
    },
    "id": "8ddf5798-83b2-49b9-9c37-e6a391dcbaf6",
    "images": [
      "images/artwork_423_01.jpg"
    ],
    "primaryImage": "images/artwork_423_01.jpg"
  },
  {
    "arcgisGlobalId": "{8E920099-8208-4615-9E62-FEB8577852CA}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.429552295000065,
    "longitude": 12.332049720000043,
    "properties": {
      "globalid": "{8E920099-8208-4615-9E62-FEB8577852CA}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:32:44+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:32:44+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD049"
    },
    "id": "8e920099-8208-4615-9e62-feb8577852ca",
    "images": [
      "images/artwork_424_01.jpg"
    ],
    "primaryImage": "images/artwork_424_01.jpg"
  },
  {
    "arcgisGlobalId": "{8F5DC6E9-21B5-4A3C-9291-D4B8F9E0A0F1}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44074763900005,
    "longitude": 12.336499307000054,
    "properties": {
      "globalid": "{8F5DC6E9-21B5-4A3C-9291-D4B8F9E0A0F1}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:45:29+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 14:30:45+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN287"
    },
    "id": "8f5dc6e9-21b5-4a3c-9291-d4b8f9e0a0f1",
    "images": [
      "images/artwork_425_01.jpg"
    ],
    "primaryImage": "images/artwork_425_01.jpg"
  },
  {
    "arcgisGlobalId": "{8FBBE644-17DA-45BD-933A-54D1AC6EB40A}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.42836863000008,
    "longitude": 12.360874544000069,
    "properties": {
      "globalid": "{8FBBE644-17DA-45BD-933A-54D1AC6EB40A}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/12 14:16:56+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:58:09+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": null
    },
    "id": "8fbbe644-17da-45bd-933a-54d1ac6eb40a",
    "images": [
      "images/artwork_426_01.jpg"
    ],
    "primaryImage": "images/artwork_426_01.jpg"
  },
  {
    "arcgisGlobalId": "{8FF6D082-2E60-4F78-9759-0840032F184F}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43888704200003,
    "longitude": 12.320290208000074,
    "properties": {
      "globalid": "{8FF6D082-2E60-4F78-9759-0840032F184F}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 13:34:56+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/18 13:34:56+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Santa Croce",
      "monument_code": null
    },
    "id": "8ff6d082-2e60-4f78-9759-0840032f184f",
    "images": [
      "images/artwork_427_01.jpg",
      "images/artwork_427_02.jpg"
    ],
    "primaryImage": "images/artwork_427_01.jpg"
  },
  {
    "arcgisGlobalId": "{905D8449-6570-4609-B863-111B6F1CB994}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43232494500006,
    "longitude": 12.32182530700004,
    "properties": {
      "globalid": "{905D8449-6570-4609-B863-111B6F1CB994}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:33:48+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:33:48+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD253"
    },
    "id": "905d8449-6570-4609-b863-111b6f1cb994",
    "images": [
      "images/artwork_428_01.jpg"
    ],
    "primaryImage": "images/artwork_428_01.jpg"
  },
  {
    "arcgisGlobalId": "{9097C0C8-972B-4961-A74F-8ACEFF485B44}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43830760000003,
    "longitude": 12.326719955000044,
    "properties": {
      "globalid": "{9097C0C8-972B-4961-A74F-8ACEFF485B44}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/11 13:00:50+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:59:43+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": null
    },
    "id": "9097c0c8-972b-4961-a74f-8aceff485b44",
    "images": [
      "images/artwork_429_01.jpg"
    ],
    "primaryImage": "images/artwork_429_01.jpg"
  },
  {
    "arcgisGlobalId": "{90CC3DFF-D7C8-40AA-AA99-5EE82806B096}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44091265000003,
    "longitude": 12.334712909000075,
    "properties": {
      "globalid": "{90CC3DFF-D7C8-40AA-AA99-5EE82806B096}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:45:45+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 14:00:51+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN260B"
    },
    "id": "90cc3dff-d7c8-40aa-aa99-5ee82806b096",
    "images": [
      "images/artwork_430_01.jpg"
    ],
    "primaryImage": "images/artwork_430_01.jpg"
  },
  {
    "arcgisGlobalId": "{9149A57B-278A-4348-A62F-1618AC4A7771}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43376765000005,
    "longitude": 12.32148705000003,
    "properties": {
      "globalid": "{9149A57B-278A-4348-A62F-1618AC4A7771}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/10/27 16:35:12+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 12:43:22+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD241"
    },
    "id": "9149a57b-278a-4348-a62f-1618ac4a7771",
    "images": [
      "images/artwork_431_01.jpg"
    ],
    "primaryImage": "images/artwork_431_01.jpg"
  },
  {
    "arcgisGlobalId": "{916A226D-F1C2-4252-9552-BEB45BFD5D5C}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.443098303000056,
    "longitude": 12.32845846300006,
    "properties": {
      "globalid": "{916A226D-F1C2-4252-9552-BEB45BFD5D5C}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/18 11:45:42+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 15:44:52+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN063"
    },
    "id": "916a226d-f1c2-4252-9552-beb45bfd5d5c",
    "images": [
      "images/artwork_432_01.jpg"
    ],
    "primaryImage": "images/artwork_432_01.jpg"
  },
  {
    "arcgisGlobalId": "{917401D4-3009-46D7-8740-D63727A99682}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43144801500006,
    "longitude": 12.328243960000066,
    "properties": {
      "globalid": "{917401D4-3009-46D7-8740-D63727A99682}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:33:18+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:33:18+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD107"
    },
    "id": "917401d4-3009-46d7-8740-d63727a99682",
    "images": [
      "images/artwork_433_01.jpg"
    ],
    "primaryImage": "images/artwork_433_01.jpg"
  },
  {
    "arcgisGlobalId": "{92080FF5-268B-48F6-9BEB-AA199DF58AB5}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43709888800004,
    "longitude": 12.342481707000047,
    "properties": {
      "globalid": "{92080FF5-268B-48F6-9BEB-AA199DF58AB5}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/20 15:00:46+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 11:07:10+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS297"
    },
    "id": "92080ff5-268b-48f6-9beb-aa199df58ab5",
    "images": [
      "images/artwork_434_01.jpg"
    ],
    "primaryImage": "images/artwork_434_01.jpg"
  },
  {
    "arcgisGlobalId": "{92976540-C905-4EB9-A29A-494491E64891}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.428676522000046,
    "longitude": 12.35709707500007,
    "properties": {
      "globalid": "{92976540-C905-4EB9-A29A-494491E64891}",
      "what_type_of_artwork_are_you_lo": "Monuments",
      "artist": null,
      "artworks_date": null,
      "general_notes": "Gustavo Modena ",
      "_3d_model_captured": "Yes",
      "CreationDate": "2026/11/18 13:58:26+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/24 10:45:47+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS_PUB_Z"
    },
    "id": "92976540-c905-4eb9-a29a-494491e64891",
    "images": [
      "images/artwork_435_01.jpg"
    ],
    "primaryImage": "images/artwork_435_01.jpg"
  },
  {
    "arcgisGlobalId": "{931DEDD7-D133-4AE8-B53E-3A8F3F81E2AF}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43738025000005,
    "longitude": 12.333237240000074,
    "properties": {
      "globalid": "{931DEDD7-D133-4AE8-B53E-3A8F3F81E2AF}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/11 13:42:12+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 16:03:03+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": "SP109"
    },
    "id": "931dedd7-d133-4ae8-b53e-3a8f3f81e2af",
    "images": [
      "images/artwork_436_01.jpg"
    ],
    "primaryImage": "images/artwork_436_01.jpg"
  },
  {
    "arcgisGlobalId": "{9369911D-1243-493C-9210-DA1388B5F73D}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43340588600006,
    "longitude": 12.340592338000022,
    "properties": {
      "globalid": "{9369911D-1243-493C-9210-DA1388B5F73D}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 22:09:42+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:41:00+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": null
    },
    "id": "9369911d-1243-493c-9210-da1388b5f73d",
    "images": [
      "images/artwork_437_01.jpg"
    ],
    "primaryImage": "images/artwork_437_01.jpg"
  },
  {
    "arcgisGlobalId": "{93913CC4-7246-44C1-AB94-D5AEA73C732D}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43627557900004,
    "longitude": 12.32563002300003,
    "properties": {
      "globalid": "{93913CC4-7246-44C1-AB94-D5AEA73C732D}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/12 14:17:36+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 20:00:57+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": null
    },
    "id": "93913cc4-7246-44c1-ab94-d5aea73c732d",
    "images": [
      "images/artwork_438_01.jpg"
    ],
    "primaryImage": "images/artwork_438_01.jpg"
  },
  {
    "arcgisGlobalId": "{939AE128-ED80-48D9-8620-9BBC8B8B842E}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43208295900007,
    "longitude": 12.32561335400004,
    "properties": {
      "globalid": "{939AE128-ED80-48D9-8620-9BBC8B8B842E}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": "2 in 1",
      "_3d_model_captured": "No",
      "CreationDate": "2026/10/27 16:52:33+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 12:20:13+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD137"
    },
    "id": "939ae128-ed80-48d9-8620-9bbc8b8b842e",
    "images": [
      "images/artwork_439_01.jpg"
    ],
    "primaryImage": "images/artwork_439_01.jpg"
  },
  {
    "arcgisGlobalId": "{954ECF83-ADE0-4A0F-8C37-1B28577A612C}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43467946700008,
    "longitude": 12.35033479200007,
    "properties": {
      "globalid": "{954ECF83-ADE0-4A0F-8C37-1B28577A612C}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 20:34:52+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 18:08:25+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS107"
    },
    "id": "954ecf83-ade0-4a0f-8c37-1b28577a612c",
    "images": [
      "images/artwork_440_01.jpg"
    ],
    "primaryImage": "images/artwork_440_01.jpg"
  },
  {
    "arcgisGlobalId": "{95C410EE-9993-4713-A4E3-8F6340D9E6EF}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.438982431000056,
    "longitude": 12.341975619000038,
    "properties": {
      "globalid": "{95C410EE-9993-4713-A4E3-8F6340D9E6EF}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/01 15:16:10+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/01 15:16:10+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CS401A"
    },
    "id": "95c410ee-9993-4713-a4e3-8f6340d9e6ef",
    "images": [
      "images/artwork_441_01.jpg"
    ],
    "primaryImage": "images/artwork_441_01.jpg"
  },
  {
    "arcgisGlobalId": "{95EAFDB8-B5B5-4E37-8CE3-321AE892DD25}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.42640424000007,
    "longitude": 12.323173040000029,
    "properties": {
      "globalid": "{95EAFDB8-B5B5-4E37-8CE3-321AE892DD25}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/05 12:46:12+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:48:05+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Guidecca",
      "monument_code": null
    },
    "id": "95eafdb8-b5b5-4e37-8ce3-321ae892dd25",
    "images": [
      "images/artwork_442_01.jpg",
      "images/artwork_442_02.jpg"
    ],
    "primaryImage": "images/artwork_442_01.jpg"
  },
  {
    "arcgisGlobalId": "{9619681E-57A2-4843-8678-6764F240278E}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43567084400007,
    "longitude": 12.324904962000062,
    "properties": {
      "globalid": "{9619681E-57A2-4843-8678-6764F240278E}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:27:46+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:27:46+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": null
    },
    "id": "9619681e-57a2-4843-8678-6764f240278e",
    "images": [
      "images/artwork_443_01.jpg"
    ],
    "primaryImage": "images/artwork_443_01.jpg"
  },
  {
    "arcgisGlobalId": "{965F0463-4FE5-43C4-BF16-9CD93640831C}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43580089100004,
    "longitude": 12.338725569000076,
    "properties": {
      "globalid": "{965F0463-4FE5-43C4-BF16-9CD93640831C}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/02 14:54:44+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/02 14:54:44+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM043"
    },
    "id": "965f0463-4fe5-43c4-bf16-9cd93640831c",
    "images": [
      "images/artwork_444_01.jpg"
    ],
    "primaryImage": "images/artwork_444_01.jpg"
  },
  {
    "arcgisGlobalId": "{966216E3-BD31-477D-A63F-81D09804DFFF}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43653085300008,
    "longitude": 12.338841225000067,
    "properties": {
      "globalid": "{966216E3-BD31-477D-A63F-81D09804DFFF}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/20 14:33:51+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 14:44:29+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS317"
    },
    "id": "966216e3-bd31-477d-a63f-81d09804dfff",
    "images": [
      "images/artwork_445_01.jpg"
    ],
    "primaryImage": "images/artwork_445_01.jpg"
  },
  {
    "arcgisGlobalId": "{96754920-043E-43E7-B3A6-7D91F10A1B1E}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43704787900003,
    "longitude": 12.330496942000025,
    "properties": {
      "globalid": "{96754920-043E-43E7-B3A6-7D91F10A1B1E}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/12 14:18:08+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 20:01:21+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": null
    },
    "id": "96754920-043e-43e7-b3a6-7d91f10a1b1e",
    "images": [
      "images/artwork_446_01.jpg"
    ],
    "primaryImage": "images/artwork_446_01.jpg"
  },
  {
    "arcgisGlobalId": "{970D162F-057D-43B1-9721-B68918281FD4}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43429065300006,
    "longitude": 12.358755162000023,
    "properties": {
      "globalid": "{970D162F-057D-43B1-9721-B68918281FD4}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/02 17:25:20+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/02 17:25:20+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Castello",
      "monument_code": "SC011B"
    },
    "id": "970d162f-057d-43b1-9721-b68918281fd4",
    "images": [
      "images/artwork_447_01.jpg"
    ],
    "primaryImage": "images/artwork_447_01.jpg"
  },
  {
    "arcgisGlobalId": "{973A1E69-1C9E-4768-9167-B7901C3C1BFD}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44540819000008,
    "longitude": 12.33207432000006,
    "properties": {
      "globalid": "{973A1E69-1C9E-4768-9167-B7901C3C1BFD}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:45:48+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 15:43:12+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN177B"
    },
    "id": "973a1e69-1c9e-4768-9167-b7901c3c1bfd",
    "images": [
      "images/artwork_448_01.jpg"
    ],
    "primaryImage": "images/artwork_448_01.jpg"
  },
  {
    "arcgisGlobalId": "{97695DE7-6C7A-414F-9754-0232462F75A9}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43753476000006,
    "longitude": 12.331696300000033,
    "properties": {
      "globalid": "{97695DE7-6C7A-414F-9754-0232462F75A9}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/11 13:42:02+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 16:06:00+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": "SP139"
    },
    "id": "97695de7-6c7a-414f-9754-0232462f75a9",
    "images": [
      "images/artwork_449_01.jpg"
    ],
    "primaryImage": "images/artwork_449_01.jpg"
  },
  {
    "arcgisGlobalId": "{97CD90B0-4BBF-421D-A6E9-F99FD3522C37}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43941731800004,
    "longitude": 12.333749070000067,
    "properties": {
      "globalid": "{97CD90B0-4BBF-421D-A6E9-F99FD3522C37}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:26:57+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:26:57+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Polo",
      "monument_code": "SP025"
    },
    "id": "97cd90b0-4bbf-421d-a6e9-f99fd3522c37",
    "images": [
      "images/artwork_450_01.jpg"
    ],
    "primaryImage": "images/artwork_450_01.jpg"
  },
  {
    "arcgisGlobalId": "{9887EB3E-DE41-421A-AE3C-B0ED224F9FD7}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43792097800008,
    "longitude": 12.332455904000028,
    "properties": {
      "globalid": "{9887EB3E-DE41-421A-AE3C-B0ED224F9FD7}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:26:09+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 20:54:04+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": "SP120C"
    },
    "id": "9887eb3e-de41-421a-ae3c-b0ed224f9fd7",
    "images": [
      "images/artwork_451_01.jpg"
    ],
    "primaryImage": "images/artwork_451_01.jpg"
  },
  {
    "arcgisGlobalId": "{98D5EF8A-A207-4D2A-B4C7-A92763C335AD}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43658516100004,
    "longitude": 12.322784484000067,
    "properties": {
      "globalid": "{98D5EF8A-A207-4D2A-B4C7-A92763C335AD}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 13:37:33+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/18 13:37:33+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Santa Croce",
      "monument_code": null
    },
    "id": "98d5ef8a-a207-4d2a-b4c7-a92763c335ad",
    "images": [
      "images/artwork_452_01.jpg",
      "images/artwork_452_02.jpg"
    ],
    "primaryImage": "images/artwork_452_01.jpg"
  },
  {
    "arcgisGlobalId": "{98F879DF-E1D1-4270-87AE-0D228907F938}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.439437301000055,
    "longitude": 12.326983003000066,
    "properties": {
      "globalid": "{98F879DF-E1D1-4270-87AE-0D228907F938}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:27:19+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:27:19+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Santa Croce",
      "monument_code": "SC130"
    },
    "id": "98f879df-e1d1-4270-87ae-0d228907f938",
    "images": [
      "images/artwork_453_01.jpg"
    ],
    "primaryImage": "images/artwork_453_01.jpg"
  },
  {
    "arcgisGlobalId": "{98FFF98C-2331-4E9A-8357-4A3FCE11B897}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43958649600006,
    "longitude": 12.341285399000071,
    "properties": {
      "globalid": "{98FFF98C-2331-4E9A-8357-4A3FCE11B897}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/20 14:35:55+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 10:54:40+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": null
    },
    "id": "98fff98c-2331-4e9a-8357-4a3fce11b897",
    "images": [
      "images/artwork_454_01.jpg",
      "images/artwork_454_02.jpg",
      "images/artwork_454_03.jpg",
      "images/artwork_454_04.jpg",
      "images/artwork_454_05.jpg",
      "images/artwork_454_06.jpg",
      "images/artwork_454_07.jpg"
    ],
    "primaryImage": "images/artwork_454_01.jpg"
  },
  {
    "arcgisGlobalId": "{992E9349-DFB9-4F98-9457-DFAD0CA703B0}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43635413000004,
    "longitude": 12.348763630000064,
    "properties": {
      "globalid": "{992E9349-DFB9-4F98-9457-DFAD0CA703B0}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 17:41:34+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 10:41:25+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS139"
    },
    "id": "992e9349-dfb9-4f98-9457-dfad0ca703b0",
    "images": [
      "images/artwork_455_01.jpg"
    ],
    "primaryImage": "images/artwork_455_01.jpg"
  },
  {
    "arcgisGlobalId": "{99BF8603-DDAA-4AA5-8617-E9963378B977}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43813817200004,
    "longitude": 12.336842856000032,
    "properties": {
      "globalid": "{99BF8603-DDAA-4AA5-8617-E9963378B977}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 22:10:21+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:42:37+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": null
    },
    "id": "99bf8603-ddaa-4aa5-8617-e9963378b977",
    "images": [
      "images/artwork_456_01.jpg"
    ],
    "primaryImage": "images/artwork_456_01.jpg"
  },
  {
    "arcgisGlobalId": "{99D55DD5-A4B5-49DF-8598-97ACD40F1611}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43264215500005,
    "longitude": 12.326237035000077,
    "properties": {
      "globalid": "{99D55DD5-A4B5-49DF-8598-97ACD40F1611}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:34:40+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:34:40+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD144"
    },
    "id": "99d55dd5-a4b5-49df-8598-97acd40f1611",
    "images": [
      "images/artwork_457_01.jpg"
    ],
    "primaryImage": "images/artwork_457_01.jpg"
  },
  {
    "arcgisGlobalId": "{9A8D8C46-DA5F-4E85-AC14-551C4663E761}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.439822004000064,
    "longitude": 12.330428354000048,
    "properties": {
      "globalid": "{9A8D8C46-DA5F-4E85-AC14-551C4663E761}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/29 15:39:20+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 15:42:47+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Santa Croce",
      "monument_code": "SC190B"
    },
    "id": "9a8d8c46-da5f-4e85-ac14-551c4663e761",
    "images": [
      "images/artwork_458_01.jpg"
    ],
    "primaryImage": "images/artwork_458_01.jpg"
  },
  {
    "arcgisGlobalId": "{9AEECB8D-37C2-42CD-B0DF-C7B4224769E0}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43642510600006,
    "longitude": 12.326417596000056,
    "properties": {
      "globalid": "{9AEECB8D-37C2-42CD-B0DF-C7B4224769E0}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/12 14:17:33+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 20:00:52+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": null
    },
    "id": "9aeecb8d-37c2-42cd-b0df-c7b4224769e0",
    "images": [
      "images/artwork_459_01.jpg"
    ],
    "primaryImage": "images/artwork_459_01.jpg"
  },
  {
    "arcgisGlobalId": "{9B1BA004-4BF5-41EE-8D71-F900D3B479EC}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44069821000005,
    "longitude": 12.322572340000022,
    "properties": {
      "globalid": "{9B1BA004-4BF5-41EE-8D71-F900D3B479EC}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/02 16:13:01+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/02 16:13:01+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Santa Croce",
      "monument_code": "SC069"
    },
    "id": "9b1ba004-4bf5-41ee-8d71-f900d3b479ec",
    "images": [
      "images/artwork_460_01.jpg"
    ],
    "primaryImage": "images/artwork_460_01.jpg"
  },
  {
    "arcgisGlobalId": "{9B6C359C-D9D4-4251-B439-3DB43B0F7F74}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43082188100004,
    "longitude": 12.326365829000054,
    "properties": {
      "globalid": "{9B6C359C-D9D4-4251-B439-3DB43B0F7F74}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:33:32+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:33:32+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD132"
    },
    "id": "9b6c359c-d9d4-4251-b439-3db43b0f7f74",
    "images": [
      "images/artwork_461_01.jpg"
    ],
    "primaryImage": "images/artwork_461_01.jpg"
  },
  {
    "arcgisGlobalId": "{9C23A397-19EF-4888-82F8-F1035CEE8BA2}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43829319500003,
    "longitude": 12.353000790000067,
    "properties": {
      "globalid": "{9C23A397-19EF-4888-82F8-F1035CEE8BA2}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/02 17:24:48+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/02 17:24:48+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Castello",
      "monument_code": "CS145A CS145B CS145C"
    },
    "id": "9c23a397-19ef-4888-82f8-f1035cee8ba2",
    "images": [
      "images/artwork_462_01.jpg"
    ],
    "primaryImage": "images/artwork_462_01.jpg"
  },
  {
    "arcgisGlobalId": "{9C71AE6B-E867-4145-99BE-00C77465C92F}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.439140192000025,
    "longitude": 12.334385052000073,
    "properties": {
      "globalid": "{9C71AE6B-E867-4145-99BE-00C77465C92F}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:26:25+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:26:25+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Polo",
      "monument_code": "SP017A"
    },
    "id": "9c71ae6b-e867-4145-99be-00c77465c92f",
    "images": [
      "images/artwork_463_01.jpg"
    ],
    "primaryImage": "images/artwork_463_01.jpg"
  },
  {
    "arcgisGlobalId": "{9CBA6499-F09B-4513-88FE-ABA95ADAC08F}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.441520823000076,
    "longitude": 12.335391969000057,
    "properties": {
      "globalid": "{9CBA6499-F09B-4513-88FE-ABA95ADAC08F}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:45:38+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 14:12:24+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN245"
    },
    "id": "9cba6499-f09b-4513-88fe-aba95adac08f",
    "images": [
      "images/artwork_464_01.jpg"
    ],
    "primaryImage": "images/artwork_464_01.jpg"
  },
  {
    "arcgisGlobalId": "{9CD4BF04-8E94-4EE1-A05C-63F90C16DEFF}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43627737400004,
    "longitude": 12.325752022000074,
    "properties": {
      "globalid": "{9CD4BF04-8E94-4EE1-A05C-63F90C16DEFF}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/12 14:17:34+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 20:00:54+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": null
    },
    "id": "9cd4bf04-8e94-4ee1-a05c-63f90c16deff",
    "images": [
      "images/artwork_465_01.jpg"
    ],
    "primaryImage": "images/artwork_465_01.jpg"
  },
  {
    "arcgisGlobalId": "{9CEA139D-210A-46FA-8AE6-D234F0E43F49}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.436754102000066,
    "longitude": 12.322493545000043,
    "properties": {
      "globalid": "{9CEA139D-210A-46FA-8AE6-D234F0E43F49}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 13:36:57+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 14:37:05+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Santa Croce",
      "monument_code": "SC017"
    },
    "id": "9cea139d-210a-46fa-8ae6-d234f0e43f49",
    "images": [
      "images/artwork_466_01.jpg"
    ],
    "primaryImage": "images/artwork_466_01.jpg"
  },
  {
    "arcgisGlobalId": "{9D43D4D7-EB03-4DB6-B0EC-198B96185FEB}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.434227218000046,
    "longitude": 12.338102544000037,
    "properties": {
      "globalid": "{9D43D4D7-EB03-4DB6-B0EC-198B96185FEB}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/02 14:54:23+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/02 14:54:23+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM006"
    },
    "id": "9d43d4d7-eb03-4db6-b0ec-198b96185feb",
    "images": [
      "images/artwork_467_01.jpg"
    ],
    "primaryImage": "images/artwork_467_01.jpg"
  },
  {
    "arcgisGlobalId": "{9D678F24-2DDA-46B2-948A-73A523AD98F9}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43719682700004,
    "longitude": 12.347049913000035,
    "properties": {
      "globalid": "{9D678F24-2DDA-46B2-948A-73A523AD98F9}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/02 17:24:44+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/02 17:24:44+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Castello",
      "monument_code": "CS163"
    },
    "id": "9d678f24-2dda-46b2-948a-73a523ad98f9",
    "images": [
      "images/artwork_468_01.jpg"
    ],
    "primaryImage": "images/artwork_468_01.jpg"
  },
  {
    "arcgisGlobalId": "{9D67B3BD-B380-48A2-BDE3-F5A526416549}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.427407206000055,
    "longitude": 12.358029096000053,
    "properties": {
      "globalid": "{9D67B3BD-B380-48A2-BDE3-F5A526416549}",
      "what_type_of_artwork_are_you_lo": "Monuments",
      "artist": null,
      "artworks_date": null,
      "general_notes": "Guglielmo Oberdan",
      "_3d_model_captured": "Yes",
      "CreationDate": "2026/11/18 14:03:57+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/24 10:37:14+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS_PUB_AF"
    },
    "id": "9d67b3bd-b380-48a2-bde3-f5a526416549",
    "images": [
      "images/artwork_469_01.jpg"
    ],
    "primaryImage": "images/artwork_469_01.jpg"
  },
  {
    "arcgisGlobalId": "{9E47A074-0593-4B3F-9EF3-029E01CF3B4E}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.42769404100005,
    "longitude": 12.36149565900007,
    "properties": {
      "globalid": "{9E47A074-0593-4B3F-9EF3-029E01CF3B4E}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/12 14:16:59+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:58:47+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": null
    },
    "id": "9e47a074-0593-4b3f-9ef3-029e01cf3b4e",
    "images": [
      "images/artwork_470_01.jpg"
    ],
    "primaryImage": "images/artwork_470_01.jpg"
  },
  {
    "arcgisGlobalId": "{9E663F8C-5EF8-43D4-A2AB-80F630B2D916}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.436498947000075,
    "longitude": 12.326387570000065,
    "properties": {
      "globalid": "{9E663F8C-5EF8-43D4-A2AB-80F630B2D916}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/12 14:17:29+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 20:00:48+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": null
    },
    "id": "9e663f8c-5ef8-43d4-a2ab-80f630b2d916",
    "images": [
      "images/artwork_471_01.jpg"
    ],
    "primaryImage": "images/artwork_471_01.jpg"
  },
  {
    "arcgisGlobalId": "{9E82BEEA-4780-4385-98F5-42E66D658392}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43481019400008,
    "longitude": 12.34893416400007,
    "properties": {
      "globalid": "{9E82BEEA-4780-4385-98F5-42E66D658392}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/02 17:24:57+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/02 17:24:57+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Castello",
      "monument_code": "CS125"
    },
    "id": "9e82beea-4780-4385-98f5-42e66d658392",
    "images": [
      "images/artwork_472_01.jpg"
    ],
    "primaryImage": "images/artwork_472_01.jpg"
  },
  {
    "arcgisGlobalId": "{9E987EFE-BCF7-4D4C-9D89-28CF0A895212}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.42845666100004,
    "longitude": 12.357210184000053,
    "properties": {
      "globalid": "{9E987EFE-BCF7-4D4C-9D89-28CF0A895212}",
      "what_type_of_artwork_are_you_lo": "Monuments",
      "artist": null,
      "artworks_date": null,
      "general_notes": "Monumento ai Caduti in Prigionia",
      "_3d_model_captured": "Yes",
      "CreationDate": "2026/11/18 13:56:01+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/02 18:51:19+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS_PUB_AB"
    },
    "id": "9e987efe-bcf7-4d4c-9d89-28cf0a895212",
    "images": [
      "images/artwork_473_01.jpg"
    ],
    "primaryImage": "images/artwork_473_01.jpg"
  },
  {
    "arcgisGlobalId": "{9EB5AD04-9124-4573-B599-9F4B01D583BF}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43243546400004,
    "longitude": 12.32227815300007,
    "properties": {
      "globalid": "{9EB5AD04-9124-4573-B599-9F4B01D583BF}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:33:49+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:33:49+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD254"
    },
    "id": "9eb5ad04-9124-4573-b599-9f4b01d583bf",
    "images": [
      "images/artwork_474_01.jpg"
    ],
    "primaryImage": "images/artwork_474_01.jpg"
  },
  {
    "arcgisGlobalId": "{9EF098D3-7154-4E47-8DB5-E249C21617D9}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43386243000003,
    "longitude": 12.319351740000059,
    "properties": {
      "globalid": "{9EF098D3-7154-4E47-8DB5-E249C21617D9}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/10/27 16:34:50+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 12:01:24+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD212"
    },
    "id": "9ef098d3-7154-4e47-8db5-e249c21617d9",
    "images": [
      "images/artwork_475_01.jpg"
    ],
    "primaryImage": "images/artwork_475_01.jpg"
  },
  {
    "arcgisGlobalId": "{9EF972C3-B6C8-4E1D-A383-2329DFBAC0CA}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.433856150000054,
    "longitude": 12.319396330000075,
    "properties": {
      "globalid": "{9EF972C3-B6C8-4E1D-A383-2329DFBAC0CA}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/10/27 16:34:52+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 12:01:44+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD213"
    },
    "id": "9ef972c3-b6c8-4e1d-a383-2329dfbac0ca",
    "images": [
      "images/artwork_476_01.jpg"
    ],
    "primaryImage": "images/artwork_476_01.jpg"
  },
  {
    "arcgisGlobalId": "{9F03BBF3-770F-493F-B41C-9538E2EABD60}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.425014160000046,
    "longitude": 12.333518771000058,
    "properties": {
      "globalid": "{9F03BBF3-770F-493F-B41C-9538E2EABD60}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/12 14:16:24+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:56:06+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Guidecca",
      "monument_code": null
    },
    "id": "9f03bbf3-770f-493f-b41c-9538e2eabd60",
    "images": [
      "images/artwork_477_01.jpg"
    ],
    "primaryImage": "images/artwork_477_01.jpg"
  },
  {
    "arcgisGlobalId": "{9F1A823B-FDFA-4B04-BCFB-E27E973573B1}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.45888739000003,
    "longitude": 12.353107650000027,
    "properties": {
      "globalid": "{9F1A823B-FDFA-4B04-BCFB-E27E973573B1}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/03 15:18:28+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:29:49+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Murano",
      "monument_code": null
    },
    "id": "9f1a823b-fdfa-4b04-bcfb-e27e973573b1",
    "images": [
      "images/artwork_478_01.jpg"
    ],
    "primaryImage": "images/artwork_478_01.jpg"
  },
  {
    "arcgisGlobalId": "{9FFDA6E2-0B0C-4C47-944C-918AE361D6F4}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43412894800008,
    "longitude": 12.323540939000054,
    "properties": {
      "globalid": "{9FFDA6E2-0B0C-4C47-944C-918AE361D6F4}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/10/26 13:20:41+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 12:09:30+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD303"
    },
    "id": "9ffda6e2-0b0c-4c47-944c-918ae361d6f4",
    "images": [
      "images/artwork_479_01.jpg"
    ],
    "primaryImage": "images/artwork_479_01.jpg"
  },
  {
    "arcgisGlobalId": "{9FFEB334-43BA-488E-9703-E89E8E569602}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44154710200007,
    "longitude": 12.338519215000076,
    "properties": {
      "globalid": "{9FFEB334-43BA-488E-9703-E89E8E569602}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:47:36+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 14:27:15+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN304"
    },
    "id": "9ffeb334-43ba-488e-9703-e89e8e569602",
    "images": [
      "images/artwork_480_01.jpg"
    ],
    "primaryImage": "images/artwork_480_01.jpg"
  },
  {
    "arcgisGlobalId": "{A010AB92-CEE9-4680-AAA5-90B0C48DCE3D}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.442756014000054,
    "longitude": 12.336902590000022,
    "properties": {
      "globalid": "{A010AB92-CEE9-4680-AAA5-90B0C48DCE3D}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:46:57+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 15:35:16+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN256"
    },
    "id": "a010ab92-cee9-4680-aaa5-90b0c48dce3d",
    "images": [
      "images/artwork_481_01.jpg"
    ],
    "primaryImage": "images/artwork_481_01.jpg"
  },
  {
    "arcgisGlobalId": "{A017BE2C-125D-42D8-A440-30D54EAC6CD4}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.433662164000054,
    "longitude": 12.358542971000077,
    "properties": {
      "globalid": "{A017BE2C-125D-42D8-A440-30D54EAC6CD4}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": "Across canal",
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 20:34:24+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 10:03:14+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS030"
    },
    "id": "a017be2c-125d-42d8-a440-30d54eac6cd4",
    "images": [
      "images/artwork_482_01.jpg"
    ],
    "primaryImage": "images/artwork_482_01.jpg"
  },
  {
    "arcgisGlobalId": "{A09BBD4A-7F9A-4940-878F-439082F7EC8C}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43709837700004,
    "longitude": 12.340509718000021,
    "properties": {
      "globalid": "{A09BBD4A-7F9A-4940-878F-439082F7EC8C}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/20 12:13:49+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 14:45:02+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS309"
    },
    "id": "a09bbd4a-7f9a-4940-878f-439082f7ec8c",
    "images": [
      "images/artwork_483_01.jpg"
    ],
    "primaryImage": "images/artwork_483_01.jpg"
  },
  {
    "arcgisGlobalId": "{A1173DA9-EDB1-4980-84D2-67B2D5B765C5}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43252446000008,
    "longitude": 12.355736333000038,
    "properties": {
      "globalid": "{A1173DA9-EDB1-4980-84D2-67B2D5B765C5}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 20:34:19+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 09:43:13+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS084"
    },
    "id": "a1173da9-edb1-4980-84d2-67b2d5b765c5",
    "images": [
      "images/artwork_484_01.jpg"
    ],
    "primaryImage": "images/artwork_484_01.jpg"
  },
  {
    "arcgisGlobalId": "{A13807B2-4AB0-4855-84D7-40C0B9E30040}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43670440600005,
    "longitude": 12.328984123000055,
    "properties": {
      "globalid": "{A13807B2-4AB0-4855-84D7-40C0B9E30040}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:25:45+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:25:45+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Polo",
      "monument_code": "SP310"
    },
    "id": "a13807b2-4ab0-4855-84d7-40c0b9e30040",
    "images": [
      "images/artwork_485_01.jpg"
    ],
    "primaryImage": "images/artwork_485_01.jpg"
  },
  {
    "arcgisGlobalId": "{A14C519E-3ECB-47A2-A4EA-E5DECB4DAD3C}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43264658000004,
    "longitude": 12.329571890000068,
    "properties": {
      "globalid": "{A14C519E-3ECB-47A2-A4EA-E5DECB4DAD3C}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 15:25:33+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 14:09:35+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM161"
    },
    "id": "a14c519e-3ecb-47a2-a4ea-e5decb4dad3c",
    "images": [
      "images/artwork_486_01.jpg"
    ],
    "primaryImage": "images/artwork_486_01.jpg"
  },
  {
    "arcgisGlobalId": "{A1E05A70-B3BF-46E6-8FF3-B111ED52D628}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.42562556400003,
    "longitude": 12.329983984000023,
    "properties": {
      "globalid": "{A1E05A70-B3BF-46E6-8FF3-B111ED52D628}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/12 14:16:21+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:55:49+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Guidecca",
      "monument_code": null
    },
    "id": "a1e05a70-b3bf-46e6-8ff3-b111ed52d628",
    "images": [
      "images/artwork_487_01.jpg"
    ],
    "primaryImage": "images/artwork_487_01.jpg"
  },
  {
    "arcgisGlobalId": "{A1E450AA-1C23-4333-AD0A-5E0465B19248}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43406697300003,
    "longitude": 12.330029050000064,
    "properties": {
      "globalid": "{A1E450AA-1C23-4333-AD0A-5E0465B19248}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/02 17:33:30+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/02 17:33:30+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM177A"
    },
    "id": "a1e450aa-1c23-4333-ad0a-5e0465b19248",
    "images": [
      "images/artwork_488_01.jpg"
    ],
    "primaryImage": "images/artwork_488_01.jpg"
  },
  {
    "arcgisGlobalId": "{A2217209-AABC-46A7-9525-4700E53AC814}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44617796000006,
    "longitude": 12.332121460000053,
    "properties": {
      "globalid": "{A2217209-AABC-46A7-9525-4700E53AC814}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:45:50+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 13:11:50+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN183"
    },
    "id": "a2217209-aabc-46a7-9525-4700e53ac814",
    "images": [
      "images/artwork_489_01.jpg"
    ],
    "primaryImage": "images/artwork_489_01.jpg"
  },
  {
    "arcgisGlobalId": "{A286B3F5-85AE-4DF6-BDAC-07F463DE3D3E}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.484972199000026,
    "longitude": 12.406274899000039,
    "properties": {
      "globalid": "{A286B3F5-85AE-4DF6-BDAC-07F463DE3D3E}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/17 15:23:50+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 20:12:25+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Mazzorbo",
      "monument_code": "LA92"
    },
    "id": "a286b3f5-85ae-4df6-bdac-07f463de3d3e",
    "images": [
      "images/artwork_490_01.jpg"
    ],
    "primaryImage": "images/artwork_490_01.jpg"
  },
  {
    "arcgisGlobalId": "{A2A10996-D36B-44AA-877B-AF12B678BABE}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43526824700007,
    "longitude": 12.316419616000076,
    "properties": {
      "globalid": "{A2A10996-D36B-44AA-877B-AF12B678BABE}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 13:32:40+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/18 13:32:40+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Santa Croce",
      "monument_code": null
    },
    "id": "a2a10996-d36b-44aa-877b-af12b678babe",
    "images": [
      "images/artwork_491_01.jpg",
      "images/artwork_491_02.jpg"
    ],
    "primaryImage": "images/artwork_491_01.jpg"
  },
  {
    "arcgisGlobalId": "{A37FCFE5-B818-4548-BA7D-23A62E399800}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.437176660000034,
    "longitude": 12.330016208000075,
    "properties": {
      "globalid": "{A37FCFE5-B818-4548-BA7D-23A62E399800}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:25:51+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:25:51+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Polo",
      "monument_code": "SP232"
    },
    "id": "a37fcfe5-b818-4548-ba7d-23a62e399800",
    "images": [
      "images/artwork_492_01.jpg"
    ],
    "primaryImage": "images/artwork_492_01.jpg"
  },
  {
    "arcgisGlobalId": "{A43148FF-1846-45B0-AD3E-6E5FFAD00EAC}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43851131000008,
    "longitude": 12.33466253000006,
    "properties": {
      "globalid": "{A43148FF-1846-45B0-AD3E-6E5FFAD00EAC}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/11 13:42:28+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 13:30:08+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": "SP064B"
    },
    "id": "a43148ff-1846-45b0-ad3e-6e5ffad00eac",
    "images": [
      "images/artwork_493_01.jpg"
    ],
    "primaryImage": "images/artwork_493_01.jpg"
  },
  {
    "arcgisGlobalId": "{A501E16B-B24B-4C3C-928F-20B2B9173601}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44528246100003,
    "longitude": 12.332254345000024,
    "properties": {
      "globalid": "{A501E16B-B24B-4C3C-928F-20B2B9173601}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:46:18+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 15:44:49+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN177D"
    },
    "id": "a501e16b-b24b-4c3c-928f-20b2b9173601",
    "images": [
      "images/artwork_494_01.jpg"
    ],
    "primaryImage": "images/artwork_494_01.jpg"
  },
  {
    "arcgisGlobalId": "{A5231163-BA98-42D3-A523-AA9F0D89C5B4}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.434378079000055,
    "longitude": 12.335222601000055,
    "properties": {
      "globalid": "{A5231163-BA98-42D3-A523-AA9F0D89C5B4}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/02 17:33:17+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/02 17:33:17+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM096B"
    },
    "id": "a5231163-ba98-42d3-a523-aa9f0d89c5b4",
    "images": [
      "images/artwork_495_01.jpg"
    ],
    "primaryImage": "images/artwork_495_01.jpg"
  },
  {
    "arcgisGlobalId": "{A5CB9A41-28AA-467F-BB50-F46B49ADB129}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43728966800006,
    "longitude": 12.347242512000037,
    "properties": {
      "globalid": "{A5CB9A41-28AA-467F-BB50-F46B49ADB129}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/20 15:00:10+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 14:34:59+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS166"
    },
    "id": "a5cb9a41-28aa-467f-bb50-f46b49adb129",
    "images": [
      "images/artwork_496_01.jpg"
    ],
    "primaryImage": "images/artwork_496_01.jpg"
  },
  {
    "arcgisGlobalId": "{A5FFBA69-89E9-457F-A9A3-9623B3B81391}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43117070400007,
    "longitude": 12.322842921000074,
    "properties": {
      "globalid": "{A5FFBA69-89E9-457F-A9A3-9623B3B81391}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 16:04:34+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 16:04:34+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD163"
    },
    "id": "a5ffba69-89e9-457f-a9a3-9623b3b81391",
    "images": [
      "images/artwork_497_01.jpg"
    ],
    "primaryImage": "images/artwork_497_01.jpg"
  },
  {
    "arcgisGlobalId": "{A6E472B7-654A-4FB7-B199-6B3973D189DC}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43332857000007,
    "longitude": 12.329105900000059,
    "properties": {
      "globalid": "{A6E472B7-654A-4FB7-B199-6B3973D189DC}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 15:27:36+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:47:46+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": null
    },
    "id": "a6e472b7-654a-4fb7-b199-6b3973d189dc",
    "images": [
      "images/artwork_498_01.jpg"
    ],
    "primaryImage": "images/artwork_498_01.jpg"
  },
  {
    "arcgisGlobalId": "{A753FC8C-5155-477A-B68D-E3C868CD6384}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43084426100006,
    "longitude": 12.328721607000034,
    "properties": {
      "globalid": "{A753FC8C-5155-477A-B68D-E3C868CD6384}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:33:10+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:33:10+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD094C"
    },
    "id": "a753fc8c-5155-477a-b68d-e3c868cd6384",
    "images": [
      "images/artwork_499_01.jpg"
    ],
    "primaryImage": "images/artwork_499_01.jpg"
  },
  {
    "arcgisGlobalId": "{A7F41B1F-61B5-4A10-82F8-A1088B2E9268}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43667718100005,
    "longitude": 12.324486703000048,
    "properties": {
      "globalid": "{A7F41B1F-61B5-4A10-82F8-A1088B2E9268}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:27:39+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:27:39+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Santa Croce",
      "monument_code": "SC71/B"
    },
    "id": "a7f41b1f-61b5-4a10-82f8-a1088b2e9268",
    "images": [
      "images/artwork_500_01.jpg"
    ],
    "primaryImage": "images/artwork_500_01.jpg"
  },
  {
    "arcgisGlobalId": "{A7F75F22-F517-4525-B306-68A146562354}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44009163000004,
    "longitude": 12.322503830000073,
    "properties": {
      "globalid": "{A7F75F22-F517-4525-B306-68A146562354}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/02 16:15:00+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/02 16:15:00+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Santa Croce",
      "monument_code": "SC065"
    },
    "id": "a7f75f22-f517-4525-b306-68a146562354",
    "images": [
      "images/artwork_501_01.jpg"
    ],
    "primaryImage": "images/artwork_501_01.jpg"
  },
  {
    "arcgisGlobalId": "{A8512DEC-6E24-4EEC-A471-48DA9BFC9D52}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.440671440000074,
    "longitude": 12.330934240000033,
    "properties": {
      "globalid": "{A8512DEC-6E24-4EEC-A471-48DA9BFC9D52}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/11 13:42:43+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 15:35:57+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": "SC179"
    },
    "id": "a8512dec-6e24-4eec-a471-48da9bfc9d52",
    "images": [
      "images/artwork_502_01.jpg"
    ],
    "primaryImage": "images/artwork_502_01.jpg"
  },
  {
    "arcgisGlobalId": "{A870EF83-037F-41AD-BE81-8162300D4393}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43764812400008,
    "longitude": 12.336783484000023,
    "properties": {
      "globalid": "{A870EF83-037F-41AD-BE81-8162300D4393}",
      "what_type_of_artwork_are_you_lo": "Monuments",
      "artist": null,
      "artworks_date": null,
      "general_notes": "Carlo Goldoni",
      "_3d_model_captured": "Yes",
      "CreationDate": "2026/11/25 13:35:57+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/27 15:54:23+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM5171"
    },
    "id": "a870ef83-037f-41ad-be81-8162300d4393",
    "images": [
      "images/artwork_503_01.jpg",
      "images/artwork_503_02.jpg",
      "images/artwork_503_03.jpg",
      "images/artwork_503_04.jpg",
      "images/artwork_503_05.jpg"
    ],
    "primaryImage": "images/artwork_503_01.jpg"
  },
  {
    "arcgisGlobalId": "{A88FDE0A-3A28-43FA-B343-53372A6F18A2}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43362214100006,
    "longitude": 12.32070826000006,
    "properties": {
      "globalid": "{A88FDE0A-3A28-43FA-B343-53372A6F18A2}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:34:14+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:34:14+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD233"
    },
    "id": "a88fde0a-3a28-43fa-b343-53372a6f18a2",
    "images": [
      "images/artwork_504_01.jpg"
    ],
    "primaryImage": "images/artwork_504_01.jpg"
  },
  {
    "arcgisGlobalId": "{A8A65809-7664-4E2C-A3D7-39F258E185EF}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43325298900004,
    "longitude": 12.351452317000053,
    "properties": {
      "globalid": "{A8A65809-7664-4E2C-A3D7-39F258E185EF}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/02 17:25:12+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/02 17:25:12+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Castello",
      "monument_code": "CS110A"
    },
    "id": "a8a65809-7664-4e2c-a3d7-39f258e185ef",
    "images": [
      "images/artwork_505_01.jpg"
    ],
    "primaryImage": "images/artwork_505_01.jpg"
  },
  {
    "arcgisGlobalId": "{A8EF9B76-776C-49FB-BB35-D61E82A2841F}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.437064328000076,
    "longitude": 12.325006004000045,
    "properties": {
      "globalid": "{A8EF9B76-776C-49FB-BB35-D61E82A2841F}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:26:50+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:26:50+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Polo",
      "monument_code": "SP357B"
    },
    "id": "a8ef9b76-776c-49fb-bb35-d61e82a2841f",
    "images": [
      "images/artwork_506_01.jpg"
    ],
    "primaryImage": "images/artwork_506_01.jpg"
  },
  {
    "arcgisGlobalId": "{A9136BFD-81E6-4E44-817A-0F30320854EC}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43559451600004,
    "longitude": 12.346064346000048,
    "properties": {
      "globalid": "{A9136BFD-81E6-4E44-817A-0F30320854EC}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/02 17:24:33+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/02 17:24:33+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Castello",
      "monument_code": "CS206A"
    },
    "id": "a9136bfd-81e6-4e44-817a-0f30320854ec",
    "images": [
      "images/artwork_507_01.jpg"
    ],
    "primaryImage": "images/artwork_507_01.jpg"
  },
  {
    "arcgisGlobalId": "{A91A018D-40FC-4975-B004-46D38A59F611}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43865771000003,
    "longitude": 12.335139780000077,
    "properties": {
      "globalid": "{A91A018D-40FC-4975-B004-46D38A59F611}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/11 13:42:32+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:55:51+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": null
    },
    "id": "a91a018d-40fc-4975-b004-46d38a59f611",
    "images": [
      "images/artwork_508_01.jpg"
    ],
    "primaryImage": "images/artwork_508_01.jpg"
  },
  {
    "arcgisGlobalId": "{A9419F25-5C36-4B4D-B31E-CDEFA76A0E6D}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.48540221500008,
    "longitude": 12.416356998000026,
    "properties": {
      "globalid": "{A9419F25-5C36-4B4D-B31E-CDEFA76A0E6D}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/17 18:57:36+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:34:01+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Burano",
      "monument_code": null
    },
    "id": "a9419f25-5c36-4b4d-b31e-cdefa76a0e6d",
    "images": [
      "images/artwork_509_01.jpg"
    ],
    "primaryImage": "images/artwork_509_01.jpg"
  },
  {
    "arcgisGlobalId": "{A9B761FF-2FAB-4AB8-B73D-AB837D7CF1B5}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.42540324000004,
    "longitude": 12.333997125000053,
    "properties": {
      "globalid": "{A9B761FF-2FAB-4AB8-B73D-AB837D7CF1B5}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/05 10:38:29+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:46:16+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Guidecca",
      "monument_code": null
    },
    "id": "a9b761ff-2fab-4ab8-b73d-ab837d7cf1b5",
    "images": [
      "images/artwork_510_01.jpg"
    ],
    "primaryImage": "images/artwork_510_01.jpg"
  },
  {
    "arcgisGlobalId": "{A9D49BE3-EDDF-426C-B403-0A886EB45A9B}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43851258900003,
    "longitude": 12.33487720200003,
    "properties": {
      "globalid": "{A9D49BE3-EDDF-426C-B403-0A886EB45A9B}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:26:36+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:26:36+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Polo",
      "monument_code": "SP064A"
    },
    "id": "a9d49be3-eddf-426c-b403-0a886eb45a9b",
    "images": [
      "images/artwork_511_01.jpg"
    ],
    "primaryImage": "images/artwork_511_01.jpg"
  },
  {
    "arcgisGlobalId": "{A9DAF939-0788-4FC3-AE92-6015A4E72ADD}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44431445500004,
    "longitude": 12.332390463000024,
    "properties": {
      "globalid": "{A9DAF939-0788-4FC3-AE92-6015A4E72ADD}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:46:11+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/23 17:46:11+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Cannaregio",
      "monument_code": null
    },
    "id": "a9daf939-0788-4fc3-ae92-6015a4e72add",
    "images": [
      "images/artwork_512_01.jpg"
    ],
    "primaryImage": "images/artwork_512_01.jpg"
  },
  {
    "arcgisGlobalId": "{AA1F0532-3FAE-4F53-8E52-45C1E1FBA99A}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43861375400007,
    "longitude": 12.335201985000026,
    "properties": {
      "globalid": "{AA1F0532-3FAE-4F53-8E52-45C1E1FBA99A}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:26:15+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:26:15+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Polo",
      "monument_code": "SP007"
    },
    "id": "aa1f0532-3fae-4f53-8e52-45c1e1fba99a",
    "images": [
      "images/artwork_513_01.jpg"
    ],
    "primaryImage": "images/artwork_513_01.jpg"
  },
  {
    "arcgisGlobalId": "{AA2ADC25-C444-4471-A76D-F6278F05F414}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43528981600008,
    "longitude": 12.333811248000075,
    "properties": {
      "globalid": "{AA2ADC25-C444-4471-A76D-F6278F05F414}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/02 17:33:39+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/02 17:33:39+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM267"
    },
    "id": "aa2adc25-c444-4471-a76d-f6278f05f414",
    "images": [
      "images/artwork_514_01.jpg"
    ],
    "primaryImage": "images/artwork_514_01.jpg"
  },
  {
    "arcgisGlobalId": "{AA77FF96-DC3D-4388-9D41-1CD51611267D}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.458418470000026,
    "longitude": 12.35743425000004,
    "properties": {
      "globalid": "{AA77FF96-DC3D-4388-9D41-1CD51611267D}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/03 15:18:36+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 20:07:24+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Murano",
      "monument_code": "LA48"
    },
    "id": "aa77ff96-dc3d-4388-9d41-1cd51611267d",
    "images": [
      "images/artwork_515_01.jpg"
    ],
    "primaryImage": "images/artwork_515_01.jpg"
  },
  {
    "arcgisGlobalId": "{AA7C6C64-2633-40EC-BD8C-FE09F6CBF28D}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43421619900005,
    "longitude": 12.339530571000068,
    "properties": {
      "globalid": "{AA7C6C64-2633-40EC-BD8C-FE09F6CBF28D}",
      "what_type_of_artwork_are_you_lo": "Monuments",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/25 13:35:35+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/27 16:00:27+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM1C"
    },
    "id": "aa7c6c64-2633-40ec-bd8c-fe09f6cbf28d",
    "images": [
      "images/artwork_516_01.jpg",
      "images/artwork_516_02.jpg",
      "images/artwork_516_03.jpg"
    ],
    "primaryImage": "images/artwork_516_01.jpg"
  },
  {
    "arcgisGlobalId": "{AB362B87-4AEA-4ABD-8679-8D3B50A33078}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.435282605000054,
    "longitude": 12.340535746000057,
    "properties": {
      "globalid": "{AB362B87-4AEA-4ABD-8679-8D3B50A33078}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 22:09:49+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 13:25:23+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS251A"
    },
    "id": "ab362b87-4aea-4abd-8679-8d3b50a33078",
    "images": [
      "images/artwork_517_01.jpg"
    ],
    "primaryImage": "images/artwork_517_01.jpg"
  },
  {
    "arcgisGlobalId": "{ABD66FD5-0F69-436E-B09E-A25201A0057C}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44148198900007,
    "longitude": 12.333994188000077,
    "properties": {
      "globalid": "{ABD66FD5-0F69-436E-B09E-A25201A0057C}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:45:48+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 13:58:25+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN225"
    },
    "id": "abd66fd5-0f69-436e-b09e-a25201a0057c",
    "images": [
      "images/artwork_518_01.jpg"
    ],
    "primaryImage": "images/artwork_518_01.jpg"
  },
  {
    "arcgisGlobalId": "{AC24C918-EC43-4705-A575-EFBA910F0232}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43608745500006,
    "longitude": 12.327314380000075,
    "properties": {
      "globalid": "{AC24C918-EC43-4705-A575-EFBA910F0232}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/12 14:17:18+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 17:31:37+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": "SP329"
    },
    "id": "ac24c918-ec43-4705-a575-efba910f0232",
    "images": [
      "images/artwork_519_01.jpg"
    ],
    "primaryImage": "images/artwork_519_01.jpg"
  },
  {
    "arcgisGlobalId": "{AC86CF3C-DE12-4B11-ACAA-63D42EE9EDDB}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.433938510000075,
    "longitude": 12.33351134000003,
    "properties": {
      "globalid": "{AC86CF3C-DE12-4B11-ACAA-63D42EE9EDDB}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 15:29:47+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:48:25+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": null
    },
    "id": "ac86cf3c-de12-4b11-acaa-63d42ee9eddb",
    "images": [
      "images/artwork_520_01.jpg"
    ],
    "primaryImage": "images/artwork_520_01.jpg"
  },
  {
    "arcgisGlobalId": "{ACE23CB5-E9CF-4C29-9E83-160F05F6027F}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.438084109000044,
    "longitude": 12.322986284000024,
    "properties": {
      "globalid": "{ACE23CB5-E9CF-4C29-9E83-160F05F6027F}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 13:39:58+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/18 13:39:58+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Santa Croce",
      "monument_code": null
    },
    "id": "ace23cb5-e9cf-4c29-9e83-160f05f6027f",
    "images": [
      "images/artwork_521_01.jpg"
    ],
    "primaryImage": "images/artwork_521_01.jpg"
  },
  {
    "arcgisGlobalId": "{AD25BE95-5C2E-4F7B-916F-7A787EF96F89}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43837177100005,
    "longitude": 12.32314486000007,
    "properties": {
      "globalid": "{AD25BE95-5C2E-4F7B-916F-7A787EF96F89}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/29 15:46:01+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 15:46:01+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Santa Croce",
      "monument_code": "SC056C"
    },
    "id": "ad25be95-5c2e-4f7b-916f-7a787ef96f89",
    "images": [
      "images/artwork_522_01.jpg"
    ],
    "primaryImage": "images/artwork_522_01.jpg"
  },
  {
    "arcgisGlobalId": "{AD442DB5-6B76-466A-A852-875486BF549D}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43552968400007,
    "longitude": 12.324861276000036,
    "properties": {
      "globalid": "{AD442DB5-6B76-466A-A852-875486BF549D}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:26:53+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:26:53+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD343"
    },
    "id": "ad442db5-6b76-466a-a852-875486bf549d",
    "images": [
      "images/artwork_523_01.jpg"
    ],
    "primaryImage": "images/artwork_523_01.jpg"
  },
  {
    "arcgisGlobalId": "{AD4E00C5-3056-44D9-8C1C-C0988C2554C9}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44025472800007,
    "longitude": 12.327080676000037,
    "properties": {
      "globalid": "{AD4E00C5-3056-44D9-8C1C-C0988C2554C9}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:26:40+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:26:40+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Santa Croce",
      "monument_code": "SC119"
    },
    "id": "ad4e00c5-3056-44d9-8c1c-c0988c2554c9",
    "images": [
      "images/artwork_524_01.jpg"
    ],
    "primaryImage": "images/artwork_524_01.jpg"
  },
  {
    "arcgisGlobalId": "{AD78550C-7BB6-4302-92F3-C0313F68A11A}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.436066571000026,
    "longitude": 12.327816674000076,
    "properties": {
      "globalid": "{AD78550C-7BB6-4302-92F3-C0313F68A11A}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:25:49+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:25:49+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Polo",
      "monument_code": "SP319"
    },
    "id": "ad78550c-7bb6-4302-92f3-c0313f68a11a",
    "images": [
      "images/artwork_525_01.jpg"
    ],
    "primaryImage": "images/artwork_525_01.jpg"
  },
  {
    "arcgisGlobalId": "{AD816ACC-D136-436B-89D0-EE096B501D1F}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43496097000008,
    "longitude": 12.324120440000058,
    "properties": {
      "globalid": "{AD816ACC-D136-436B-89D0-EE096B501D1F}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:34:28+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:34:28+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD325"
    },
    "id": "ad816acc-d136-436b-89d0-ee096b501d1f",
    "images": [
      "images/artwork_526_01.jpg"
    ],
    "primaryImage": "images/artwork_526_01.jpg"
  },
  {
    "arcgisGlobalId": "{AEC3C0E5-75CF-4E89-8BE6-B3759336E0B8}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43361529600003,
    "longitude": 12.320689659000038,
    "properties": {
      "globalid": "{AEC3C0E5-75CF-4E89-8BE6-B3759336E0B8}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:34:16+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 20:24:42+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD229"
    },
    "id": "aec3c0e5-75cf-4e89-8be6-b3759336e0b8",
    "images": [
      "images/artwork_527_01.jpg"
    ],
    "primaryImage": "images/artwork_527_01.jpg"
  },
  {
    "arcgisGlobalId": "{AEDE5B71-DB75-45CB-9DA4-7640DA45E1C7}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43481124500005,
    "longitude": 12.339199417000032,
    "properties": {
      "globalid": "{AEDE5B71-DB75-45CB-9DA4-7640DA45E1C7}",
      "what_type_of_artwork_are_you_lo": "Monuments",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "Yes",
      "CreationDate": "2026/11/25 11:40:36+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/27 15:57:41+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM303A"
    },
    "id": "aede5b71-db75-45cb-9da4-7640da45e1c7",
    "images": [
      "images/artwork_528_01.jpg",
      "images/artwork_528_02.jpg",
      "images/artwork_528_03.jpg"
    ],
    "primaryImage": "images/artwork_528_01.jpg"
  },
  {
    "arcgisGlobalId": "{AF57EBBB-EDF7-4FAD-9158-96178AD63917}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.42861401500005,
    "longitude": 12.356797713000049,
    "properties": {
      "globalid": "{AF57EBBB-EDF7-4FAD-9158-96178AD63917}",
      "what_type_of_artwork_are_you_lo": "Monuments",
      "artist": null,
      "artworks_date": null,
      "general_notes": "Riccardo Selvatico",
      "_3d_model_captured": "Yes",
      "CreationDate": "2026/11/18 13:54:35+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/24 10:48:48+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS_PUB_W"
    },
    "id": "af57ebbb-edf7-4fad-9158-96178ad63917",
    "images": [
      "images/artwork_529_01.jpg"
    ],
    "primaryImage": "images/artwork_529_01.jpg"
  },
  {
    "arcgisGlobalId": "{AF5A5639-C311-4EF5-99DE-EA14AB1C90C2}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43966154900005,
    "longitude": 12.328568508000046,
    "properties": {
      "globalid": "{AF5A5639-C311-4EF5-99DE-EA14AB1C90C2}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:27:17+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:27:17+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Polo",
      "monument_code": "SP254"
    },
    "id": "af5a5639-c311-4ef5-99de-ea14ab1c90c2",
    "images": [
      "images/artwork_530_01.jpg"
    ],
    "primaryImage": "images/artwork_530_01.jpg"
  },
  {
    "arcgisGlobalId": "{AF8068D0-2037-4C83-9B99-06A76C68C20C}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.42404114500005,
    "longitude": 12.339363074000062,
    "properties": {
      "globalid": "{AF8068D0-2037-4C83-9B99-06A76C68C20C}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/05 11:03:40+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:47:10+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Guidecca",
      "monument_code": null
    },
    "id": "af8068d0-2037-4c83-9b99-06a76c68c20c",
    "images": [
      "images/artwork_531_01.jpg",
      "images/artwork_531_02.jpg",
      "images/artwork_531_03.jpg"
    ],
    "primaryImage": "images/artwork_531_01.jpg"
  },
  {
    "arcgisGlobalId": "{AFB76CE5-4FBB-44D9-B416-18B5D61C0F90}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43900371600006,
    "longitude": 12.33981895900007,
    "properties": {
      "globalid": "{AFB76CE5-4FBB-44D9-B416-18B5D61C0F90}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:48:19+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 15:20:44+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN456"
    },
    "id": "afb76ce5-4fbb-44d9-b416-18b5d61c0f90",
    "images": [
      "images/artwork_532_01.jpg"
    ],
    "primaryImage": "images/artwork_532_01.jpg"
  },
  {
    "arcgisGlobalId": "{AFDD60A2-6ED1-4D24-A959-21B47D8FA233}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43299313700004,
    "longitude": 12.352950746000033,
    "properties": {
      "globalid": "{AFDD60A2-6ED1-4D24-A959-21B47D8FA233}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 20:34:42+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 14:28:33+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS095"
    },
    "id": "afdd60a2-6ed1-4d24-a959-21b47d8fa233",
    "images": [
      "images/artwork_533_01.jpg"
    ],
    "primaryImage": "images/artwork_533_01.jpg"
  },
  {
    "arcgisGlobalId": "{B003596A-621A-404B-9C9C-18CC1DD938CC}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.435337333000064,
    "longitude": 12.329565548000062,
    "properties": {
      "globalid": "{B003596A-621A-404B-9C9C-18CC1DD938CC}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/02 17:33:37+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/02 17:33:37+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM210"
    },
    "id": "b003596a-621a-404b-9c9c-18cc1dd938cc",
    "images": [
      "images/artwork_534_01.jpg"
    ],
    "primaryImage": "images/artwork_534_01.jpg"
  },
  {
    "arcgisGlobalId": "{B017EAFE-9A73-44CE-BC71-56B0412E19E0}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43924540200004,
    "longitude": 12.341574826000056,
    "properties": {
      "globalid": "{B017EAFE-9A73-44CE-BC71-56B0412E19E0}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/01 15:16:02+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/01 15:16:02+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CS405"
    },
    "id": "b017eafe-9a73-44ce-bc71-56b0412e19e0",
    "images": [
      "images/artwork_535_01.jpg"
    ],
    "primaryImage": "images/artwork_535_01.jpg"
  },
  {
    "arcgisGlobalId": "{B08C682F-551F-462D-B3E9-FBADC0CE2180}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43377007300006,
    "longitude": 12.339551817000029,
    "properties": {
      "globalid": "{B08C682F-551F-462D-B3E9-FBADC0CE2180}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": "statues and reliefs",
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 22:09:27+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:40:35+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": null
    },
    "id": "b08c682f-551f-462d-b3e9-fbadc0ce2180",
    "images": [
      "images/artwork_536_01.jpg"
    ],
    "primaryImage": "images/artwork_536_01.jpg"
  },
  {
    "arcgisGlobalId": "{B0B65535-D9A7-458D-9E7F-19C084AAFB94}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43694797000006,
    "longitude": 12.319618932000026,
    "properties": {
      "globalid": "{B0B65535-D9A7-458D-9E7F-19C084AAFB94}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 13:33:17+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/18 13:33:17+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Santa Croce",
      "monument_code": null
    },
    "id": "b0b65535-d9a7-458d-9e7f-19c084aafb94",
    "images": [
      "images/artwork_537_01.jpg"
    ],
    "primaryImage": "images/artwork_537_01.jpg"
  },
  {
    "arcgisGlobalId": "{B0C85555-15AB-431B-A38A-1E6C914D6A93}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.442662780000035,
    "longitude": 12.328791540000054,
    "properties": {
      "globalid": "{B0C85555-15AB-431B-A38A-1E6C914D6A93}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/18 11:45:45+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 12:57:50+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN068"
    },
    "id": "b0c85555-15ab-431b-a38a-1e6c914d6a93",
    "images": [
      "images/artwork_538_01.jpg"
    ],
    "primaryImage": "images/artwork_538_01.jpg"
  },
  {
    "arcgisGlobalId": "{B0F9F843-44C2-4978-91E1-621B1E5FA672}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44077553300008,
    "longitude": 12.324984994000033,
    "properties": {
      "globalid": "{B0F9F843-44C2-4978-91E1-621B1E5FA672}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/02 17:33:41+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/02 17:33:41+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SC102B"
    },
    "id": "b0f9f843-44c2-4978-91e1-621b1e5fa672",
    "images": [
      "images/artwork_539_01.jpg"
    ],
    "primaryImage": "images/artwork_539_01.jpg"
  },
  {
    "arcgisGlobalId": "{B16AF0DE-8F0D-4275-92F0-CDC9A8EBF083}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44020012500005,
    "longitude": 12.338504882000052,
    "properties": {
      "globalid": "{B16AF0DE-8F0D-4275-92F0-CDC9A8EBF083}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:47:57+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 14:42:36+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN377"
    },
    "id": "b16af0de-8f0d-4275-92f0-cdc9a8ebf083",
    "images": [
      "images/artwork_540_01.jpg"
    ],
    "primaryImage": "images/artwork_540_01.jpg"
  },
  {
    "arcgisGlobalId": "{B1845FC3-5C55-4B55-94BB-0C6F8F73E12F}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43351299600005,
    "longitude": 12.339466447000063,
    "properties": {
      "globalid": "{B1845FC3-5C55-4B55-94BB-0C6F8F73E12F}",
      "what_type_of_artwork_are_you_lo": "Monuments",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/24 10:07:01+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/24 11:19:42+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM1A"
    },
    "id": "b1845fc3-5c55-4b55-94bb-0c6f8f73e12f",
    "images": [
      "images/artwork_541_01.jpg"
    ],
    "primaryImage": "images/artwork_541_01.jpg"
  },
  {
    "arcgisGlobalId": "{B1F1F8F8-4C42-4F99-9813-BB4920C9D284}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.430147040000065,
    "longitude": 12.35566343000005,
    "properties": {
      "globalid": "{B1F1F8F8-4C42-4F99-9813-BB4920C9D284}",
      "what_type_of_artwork_are_you_lo": "Monuments",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/11 13:41:44+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 18:41:32+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS_PUB_M"
    },
    "id": "b1f1f8f8-4c42-4f99-9813-bb4920c9d284",
    "images": [
      "images/artwork_542_01.jpg"
    ],
    "primaryImage": "images/artwork_542_01.jpg"
  },
  {
    "arcgisGlobalId": "{B282B590-B2F4-4F83-B55D-25EAE8D9C637}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.438229582000076,
    "longitude": 12.331847694000032,
    "properties": {
      "globalid": "{B282B590-B2F4-4F83-B55D-25EAE8D9C637}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:26:20+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:26:20+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Polo",
      "monument_code": "SP168B"
    },
    "id": "b282b590-b2f4-4f83-b55d-25eae8d9c637",
    "images": [
      "images/artwork_543_01.jpg"
    ],
    "primaryImage": "images/artwork_543_01.jpg"
  },
  {
    "arcgisGlobalId": "{B2C18635-4124-481B-8F4D-C9975AD49862}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.434497890000046,
    "longitude": 12.330614560000072,
    "properties": {
      "globalid": "{B2C18635-4124-481B-8F4D-C9975AD49862}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 15:28:52+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:48:11+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": null
    },
    "id": "b2c18635-4124-481b-8f4d-c9975ad49862",
    "images": [
      "images/artwork_544_01.jpg"
    ],
    "primaryImage": "images/artwork_544_01.jpg"
  },
  {
    "arcgisGlobalId": "{B2E3C9DA-76ED-44E3-ACE9-23AE870DDFDD}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43372030300003,
    "longitude": 12.339571300000046,
    "properties": {
      "globalid": "{B2E3C9DA-76ED-44E3-ACE9-23AE870DDFDD}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": "part of other wall",
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 22:09:24+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:40:30+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": null
    },
    "id": "b2e3c9da-76ed-44e3-ace9-23ae870ddfdd",
    "images": [
      "images/artwork_545_01.jpg"
    ],
    "primaryImage": "images/artwork_545_01.jpg"
  },
  {
    "arcgisGlobalId": "{B2E4DD3F-410C-43D3-9DAA-780D75C5B570}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43365557000004,
    "longitude": 12.340917277000074,
    "properties": {
      "globalid": "{B2E4DD3F-410C-43D3-9DAA-780D75C5B570}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 22:09:43+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:41:02+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": null
    },
    "id": "b2e4dd3f-410c-43d3-9daa-780d75c5b570",
    "images": [
      "images/artwork_546_01.jpg"
    ],
    "primaryImage": "images/artwork_546_01.jpg"
  },
  {
    "arcgisGlobalId": "{B330EC69-B813-48A3-888D-A9A4AC25ADA5}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43786137600006,
    "longitude": 12.332413522000024,
    "properties": {
      "globalid": "{B330EC69-B813-48A3-888D-A9A4AC25ADA5}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:26:14+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 20:59:31+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": "SP120A"
    },
    "id": "b330ec69-b813-48a3-888d-a9a4ac25ada5",
    "images": [
      "images/artwork_547_01.jpg"
    ],
    "primaryImage": "images/artwork_547_01.jpg"
  },
  {
    "arcgisGlobalId": "{B3346314-5C07-4CBA-AFBB-46445CE675C5}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43424083900004,
    "longitude": 12.35898605500006,
    "properties": {
      "globalid": "{B3346314-5C07-4CBA-AFBB-46445CE675C5}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/02 17:25:19+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/02 17:25:19+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Castello",
      "monument_code": "SC011C"
    },
    "id": "b3346314-5c07-4cba-afbb-46445ce675c5",
    "images": [
      "images/artwork_548_01.jpg"
    ],
    "primaryImage": "images/artwork_548_01.jpg"
  },
  {
    "arcgisGlobalId": "{B346215D-6F7E-4A89-AE8E-59D373A3C382}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.48501351200008,
    "longitude": 12.41944675700006,
    "properties": {
      "globalid": "{B346215D-6F7E-4A89-AE8E-59D373A3C382}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/17 14:07:44+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 19:44:20+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Burano",
      "monument_code": "LA65"
    },
    "id": "b346215d-6f7e-4a89-ae8e-59d373a3c382",
    "images": [
      "images/artwork_549_01.jpg"
    ],
    "primaryImage": "images/artwork_549_01.jpg"
  },
  {
    "arcgisGlobalId": "{B3D61900-C8E3-4B6D-94EA-B752EA6E5CA8}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.437249002000044,
    "longitude": 12.348368729000072,
    "properties": {
      "globalid": "{B3D61900-C8E3-4B6D-94EA-B752EA6E5CA8}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/02 17:24:45+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/02 17:24:45+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Castello",
      "monument_code": "SC169A"
    },
    "id": "b3d61900-c8e3-4b6d-94ea-b752ea6e5ca8",
    "images": [
      "images/artwork_550_01.jpg"
    ],
    "primaryImage": "images/artwork_550_01.jpg"
  },
  {
    "arcgisGlobalId": "{B40D0C88-149A-4070-856F-855586E6C40E}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44166116900004,
    "longitude": 12.328256647000046,
    "properties": {
      "globalid": "{B40D0C88-149A-4070-856F-855586E6C40E}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 13:48:37+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/18 13:48:37+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Santa Croce",
      "monument_code": null
    },
    "id": "b40d0c88-149a-4070-856f-855586e6c40e",
    "images": [
      "images/artwork_551_01.jpg"
    ],
    "primaryImage": "images/artwork_551_01.jpg"
  },
  {
    "arcgisGlobalId": "{B41B3797-09B1-4310-BD27-7E006B10228A}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43940027700006,
    "longitude": 12.334931502000074,
    "properties": {
      "globalid": "{B41B3797-09B1-4310-BD27-7E006B10228A}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:26:20+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:26:20+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Polo",
      "monument_code": "SP014"
    },
    "id": "b41b3797-09b1-4310-bd27-7e006b10228a",
    "images": [
      "images/artwork_552_01.jpg"
    ],
    "primaryImage": "images/artwork_552_01.jpg"
  },
  {
    "arcgisGlobalId": "{B428EDEC-AC4E-4211-B495-64F1D5C01E7B}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44060624000008,
    "longitude": 12.334883750000074,
    "properties": {
      "globalid": "{B428EDEC-AC4E-4211-B495-64F1D5C01E7B}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:45:41+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/23 17:45:41+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Cannaregio",
      "monument_code": null
    },
    "id": "b428edec-ac4e-4211-b495-64f1d5c01e7b",
    "images": [
      "images/artwork_553_01.jpg"
    ],
    "primaryImage": "images/artwork_553_01.jpg"
  },
  {
    "arcgisGlobalId": "{B42B0E6F-126B-4F45-B71F-F8538F2ACA1B}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43571891500005,
    "longitude": 12.316283646000045,
    "properties": {
      "globalid": "{B42B0E6F-126B-4F45-B71F-F8538F2ACA1B}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 13:32:10+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/18 13:32:10+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Santa Croce",
      "monument_code": null
    },
    "id": "b42b0e6f-126b-4f45-b71f-f8538f2aca1b",
    "images": [
      "images/artwork_554_01.jpg"
    ],
    "primaryImage": "images/artwork_554_01.jpg"
  },
  {
    "arcgisGlobalId": "{B4F1C731-5600-4770-B345-288BB773C0F9}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43750002000007,
    "longitude": 12.332590860000039,
    "properties": {
      "globalid": "{B4F1C731-5600-4770-B345-288BB773C0F9}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/11 13:42:07+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:54:25+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": null
    },
    "id": "b4f1c731-5600-4770-b345-288bb773c0f9",
    "images": [
      "images/artwork_555_01.jpg"
    ],
    "primaryImage": "images/artwork_555_01.jpg"
  },
  {
    "arcgisGlobalId": "{B51C6D58-81CA-42E8-9AEE-3259DC90D459}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.42826538300005,
    "longitude": 12.357522089000042,
    "properties": {
      "globalid": "{B51C6D58-81CA-42E8-9AEE-3259DC90D459}",
      "what_type_of_artwork_are_you_lo": "Monuments",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/02 17:04:11+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/02 17:04:11+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Castello",
      "monument_code": null
    },
    "id": "b51c6d58-81ca-42e8-9aee-3259dc90d459",
    "images": [
      "images/artwork_556_01.jpg"
    ],
    "primaryImage": "images/artwork_556_01.jpg"
  },
  {
    "arcgisGlobalId": "{B52CA5D9-7A70-4E4A-8AB7-C8F3478ADB65}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43292198800003,
    "longitude": 12.326977998000075,
    "properties": {
      "globalid": "{B52CA5D9-7A70-4E4A-8AB7-C8F3478ADB65}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:34:38+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:34:38+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD273"
    },
    "id": "b52ca5d9-7a70-4e4a-8ab7-c8f3478adb65",
    "images": [
      "images/artwork_557_01.jpg"
    ],
    "primaryImage": "images/artwork_557_01.jpg"
  },
  {
    "arcgisGlobalId": "{B589A786-D1F4-4528-98C2-8294DFD0F4BF}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43567367700007,
    "longitude": 12.334122703000048,
    "properties": {
      "globalid": "{B589A786-D1F4-4528-98C2-8294DFD0F4BF}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 22:10:56+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:49:11+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": null
    },
    "id": "b589a786-d1f4-4528-98c2-8294dfd0f4bf",
    "images": [
      "images/artwork_558_01.jpg"
    ],
    "primaryImage": "images/artwork_558_01.jpg"
  },
  {
    "arcgisGlobalId": "{B5C9E7A0-486B-47AA-A2C8-B4BFFFED599A}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43534071100004,
    "longitude": 12.334111552000024,
    "properties": {
      "globalid": "{B5C9E7A0-486B-47AA-A2C8-B4BFFFED599A}",
      "what_type_of_artwork_are_you_lo": "Monuments",
      "artist": null,
      "artworks_date": null,
      "general_notes": "Daniele Manin",
      "_3d_model_captured": "Yes",
      "CreationDate": "2026/11/25 11:58:55+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/25 14:23:05+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM4229"
    },
    "id": "b5c9e7a0-486b-47aa-a2c8-b4bfffed599a",
    "images": [
      "images/artwork_559_01.jpg",
      "images/artwork_559_02.jpg",
      "images/artwork_559_03.jpg",
      "images/artwork_559_04.jpg"
    ],
    "primaryImage": "images/artwork_559_01.jpg"
  },
  {
    "arcgisGlobalId": "{B6963ECF-D608-4283-AA39-D4C8C47DB8DA}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43640450700008,
    "longitude": 12.326259693000054,
    "properties": {
      "globalid": "{B6963ECF-D608-4283-AA39-D4C8C47DB8DA}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/12 14:17:26+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 20:00:46+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": null
    },
    "id": "b6963ecf-d608-4283-aa39-d4c8c47db8da",
    "images": [
      "images/artwork_560_01.jpg"
    ],
    "primaryImage": "images/artwork_560_01.jpg"
  },
  {
    "arcgisGlobalId": "{B7469482-F2BD-43CA-BE0B-AA6676EE980B}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43425890200007,
    "longitude": 12.316860538000071,
    "properties": {
      "globalid": "{B7469482-F2BD-43CA-BE0B-AA6676EE980B}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:34:04+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:34:04+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD203"
    },
    "id": "b7469482-f2bd-43ca-be0b-aa6676ee980b",
    "images": [
      "images/artwork_561_01.jpg"
    ],
    "primaryImage": "images/artwork_561_01.jpg"
  },
  {
    "arcgisGlobalId": "{B74FA816-3210-4EFB-A854-6BEB16A2FB98}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.434129950000056,
    "longitude": 12.333069840000064,
    "properties": {
      "globalid": "{B74FA816-3210-4EFB-A854-6BEB16A2FB98}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 15:29:39+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 14:12:22+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM224"
    },
    "id": "b74fa816-3210-4efb-a854-6beb16a2fb98",
    "images": [
      "images/artwork_562_01.jpg"
    ],
    "primaryImage": "images/artwork_562_01.jpg"
  },
  {
    "arcgisGlobalId": "{B76F02D8-8114-4EAB-8CFE-CB116438161A}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.439755768000055,
    "longitude": 12.334071318000042,
    "properties": {
      "globalid": "{B76F02D8-8114-4EAB-8CFE-CB116438161A}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:26:31+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:26:31+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Polo",
      "monument_code": "SP029"
    },
    "id": "b76f02d8-8114-4eab-8cfe-cb116438161a",
    "images": [
      "images/artwork_563_01.jpg"
    ],
    "primaryImage": "images/artwork_563_01.jpg"
  },
  {
    "arcgisGlobalId": "{B7D2D5BF-8BCA-45C2-8457-94691E5E6996}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.432907440000065,
    "longitude": 12.328646740000067,
    "properties": {
      "globalid": "{B7D2D5BF-8BCA-45C2-8457-94691E5E6996}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 15:27:07+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 12:57:00+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM175"
    },
    "id": "b7d2d5bf-8bca-45c2-8457-94691e5e6996",
    "images": [
      "images/artwork_564_01.jpg"
    ],
    "primaryImage": "images/artwork_564_01.jpg"
  },
  {
    "arcgisGlobalId": "{B8042EA5-7798-4701-B5F6-A111D256FF39}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.434813492000046,
    "longitude": 12.336531196000067,
    "properties": {
      "globalid": "{B8042EA5-7798-4701-B5F6-A111D256FF39}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 22:11:03+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 13:43:09+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM069"
    },
    "id": "b8042ea5-7798-4701-b5f6-a111d256ff39",
    "images": [
      "images/artwork_565_01.jpg"
    ],
    "primaryImage": "images/artwork_565_01.jpg"
  },
  {
    "arcgisGlobalId": "{B8418F0F-AEBE-4321-83CE-68517F650071}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.444116103000056,
    "longitude": 12.33288370400004,
    "properties": {
      "globalid": "{B8418F0F-AEBE-4321-83CE-68517F650071}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:46:10+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 15:43:02+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN124"
    },
    "id": "b8418f0f-aebe-4321-83ce-68517f650071",
    "images": [
      "images/artwork_566_01.jpg"
    ],
    "primaryImage": "images/artwork_566_01.jpg"
  },
  {
    "arcgisGlobalId": "{B8A05C8A-D2C4-42FA-92D7-994F8BD37B96}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43761955000008,
    "longitude": 12.336387355000056,
    "properties": {
      "globalid": "{B8A05C8A-D2C4-42FA-92D7-994F8BD37B96}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/02 14:55:50+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/02 14:55:50+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM359A"
    },
    "id": "b8a05c8a-d2c4-42fa-92d7-994f8bd37b96",
    "images": [
      "images/artwork_567_01.jpg"
    ],
    "primaryImage": "images/artwork_567_01.jpg"
  },
  {
    "arcgisGlobalId": "{B8C7743F-3571-43F6-A33A-3B20AE0959BF}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43832296000005,
    "longitude": 12.33621246000007,
    "properties": {
      "globalid": "{B8C7743F-3571-43F6-A33A-3B20AE0959BF}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/11 13:42:34+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 20:00:11+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": null
    },
    "id": "b8c7743f-3571-43f6-a33a-3b20ae0959bf",
    "images": [
      "images/artwork_568_01.jpg",
      "images/artwork_568_02.jpg"
    ],
    "primaryImage": "images/artwork_568_01.jpg"
  },
  {
    "arcgisGlobalId": "{B939ABC2-F6CD-410E-9172-4A8D322311CB}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44038735000004,
    "longitude": 12.322149350000075,
    "properties": {
      "globalid": "{B939ABC2-F6CD-410E-9172-4A8D322311CB}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/02 16:14:59+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/02 16:14:59+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Santa Croce",
      "monument_code": "SC064"
    },
    "id": "b939abc2-f6cd-410e-9172-4a8d322311cb",
    "images": [
      "images/artwork_569_01.jpg"
    ],
    "primaryImage": "images/artwork_569_01.jpg"
  },
  {
    "arcgisGlobalId": "{B94E91F4-9C7D-4B2A-B3C1-F9B93B98BAF5}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.431059032000064,
    "longitude": 12.334040537000021,
    "properties": {
      "globalid": "{B94E91F4-9C7D-4B2A-B3C1-F9B93B98BAF5}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:32:36+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:32:36+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD020"
    },
    "id": "b94e91f4-9c7d-4b2a-b3c1-f9b93b98baf5",
    "images": [
      "images/artwork_570_01.jpg"
    ],
    "primaryImage": "images/artwork_570_01.jpg"
  },
  {
    "arcgisGlobalId": "{B9788472-7A5E-4269-BF54-87A837468F76}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44002846700005,
    "longitude": 12.32639303600007,
    "properties": {
      "globalid": "{B9788472-7A5E-4269-BF54-87A837468F76}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 13:47:23+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/18 13:47:23+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Santa Croce",
      "monument_code": null
    },
    "id": "b9788472-7a5e-4269-bf54-87a837468f76",
    "images": [
      "images/artwork_571_01.jpg"
    ],
    "primaryImage": "images/artwork_571_01.jpg"
  },
  {
    "arcgisGlobalId": "{B982E952-92A3-4A54-9AE8-670E26904676}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.438299044000075,
    "longitude": 12.326731923000068,
    "properties": {
      "globalid": "{B982E952-92A3-4A54-9AE8-670E26904676}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/12 14:17:52+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 20:01:11+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": null
    },
    "id": "b982e952-92a3-4a54-9ae8-670e26904676",
    "images": [
      "images/artwork_572_01.jpg"
    ],
    "primaryImage": "images/artwork_572_01.jpg"
  },
  {
    "arcgisGlobalId": "{B992B29C-6518-4DDE-9791-21C7C1B2D489}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44394686700008,
    "longitude": 12.32918739400003,
    "properties": {
      "globalid": "{B992B29C-6518-4DDE-9791-21C7C1B2D489}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/18 11:45:34+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/18 11:45:34+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Cannaregio",
      "monument_code": null
    },
    "id": "b992b29c-6518-4dde-9791-21c7c1b2d489",
    "images": [
      "images/artwork_573_01.jpg",
      "images/artwork_573_02.jpg",
      "images/artwork_573_03.jpg"
    ],
    "primaryImage": "images/artwork_573_01.jpg"
  },
  {
    "arcgisGlobalId": "{BA2D2B77-6D71-40E1-9E5B-493F89943576}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.42934156900003,
    "longitude": 12.356024760000025,
    "properties": {
      "globalid": "{BA2D2B77-6D71-40E1-9E5B-493F89943576}",
      "what_type_of_artwork_are_you_lo": "Monuments",
      "artist": null,
      "artworks_date": null,
      "general_notes": "Giuseppe Verdi ",
      "_3d_model_captured": "Yes",
      "CreationDate": "2026/11/18 13:51:48+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/02 18:58:28+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS_PUB_R"
    },
    "id": "ba2d2b77-6d71-40e1-9e5b-493f89943576",
    "images": [
      "images/artwork_574_01.jpg"
    ],
    "primaryImage": "images/artwork_574_01.jpg"
  },
  {
    "arcgisGlobalId": "{BA35B315-515F-4AC7-A75C-152549E3D255}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44016095100005,
    "longitude": 12.32416981800003,
    "properties": {
      "globalid": "{BA35B315-515F-4AC7-A75C-152549E3D255}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 13:42:17+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/18 13:42:17+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Santa Croce",
      "monument_code": null
    },
    "id": "ba35b315-515f-4ac7-a75c-152549e3d255",
    "images": [
      "images/artwork_575_01.jpg"
    ],
    "primaryImage": "images/artwork_575_01.jpg"
  },
  {
    "arcgisGlobalId": "{BA553E5E-63D0-4A0E-A37D-B2D31C6D8BDC}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43228111900004,
    "longitude": 12.329373308000072,
    "properties": {
      "globalid": "{BA553E5E-63D0-4A0E-A37D-B2D31C6D8BDC}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/02 17:33:26+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/02 17:33:26+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM158B"
    },
    "id": "ba553e5e-63d0-4a0e-a37d-b2d31c6d8bdc",
    "images": [
      "images/artwork_576_01.jpg"
    ],
    "primaryImage": "images/artwork_576_01.jpg"
  },
  {
    "arcgisGlobalId": "{BA8B6681-39FE-4FF3-9023-2A9938B0F705}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43714538300003,
    "longitude": 12.34710912600002,
    "properties": {
      "globalid": "{BA8B6681-39FE-4FF3-9023-2A9938B0F705}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/20 14:59:57+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 10:30:53+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS165"
    },
    "id": "ba8b6681-39fe-4ff3-9023-2a9938b0f705",
    "images": [
      "images/artwork_577_01.jpg"
    ],
    "primaryImage": "images/artwork_577_01.jpg"
  },
  {
    "arcgisGlobalId": "{BB098D57-AABC-452F-8386-F691C8856B14}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.436719837000055,
    "longitude": 12.337370602000021,
    "properties": {
      "globalid": "{BB098D57-AABC-452F-8386-F691C8856B14}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 22:10:02+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:41:55+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": null
    },
    "id": "bb098d57-aabc-452f-8386-f691c8856b14",
    "images": [
      "images/artwork_578_01.jpg"
    ],
    "primaryImage": "images/artwork_578_01.jpg"
  },
  {
    "arcgisGlobalId": "{BB40871D-5637-49F7-A8C8-11FED795BA1C}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44517423900004,
    "longitude": 12.33247423000006,
    "properties": {
      "globalid": "{BB40871D-5637-49F7-A8C8-11FED795BA1C}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:46:31+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/23 17:46:31+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Cannaregio",
      "monument_code": null
    },
    "id": "bb40871d-5637-49f7-a8c8-11fed795ba1c",
    "images": [
      "images/artwork_579_01.jpg"
    ],
    "primaryImage": "images/artwork_579_01.jpg"
  },
  {
    "arcgisGlobalId": "{BBA9EF57-270C-4D92-AA8D-97966CC340E6}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43843168500007,
    "longitude": 12.339122147000069,
    "properties": {
      "globalid": "{BBA9EF57-270C-4D92-AA8D-97966CC340E6}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/20 14:34:05+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 11:02:32+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS363"
    },
    "id": "bba9ef57-270c-4d92-aa8d-97966cc340e6",
    "images": [
      "images/artwork_580_01.jpg"
    ],
    "primaryImage": "images/artwork_580_01.jpg"
  },
  {
    "arcgisGlobalId": "{BBFE4BA3-5FA5-44B6-AECC-D648AC17E4E5}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43469862000006,
    "longitude": 12.346587940000063,
    "properties": {
      "globalid": "{BBFE4BA3-5FA5-44B6-AECC-D648AC17E4E5}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 17:41:41+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 10:24:00+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS223"
    },
    "id": "bbfe4ba3-5fa5-44b6-aecc-d648ac17e4e5",
    "images": [
      "images/artwork_581_01.jpg"
    ],
    "primaryImage": "images/artwork_581_01.jpg"
  },
  {
    "arcgisGlobalId": "{BC53750E-6D5B-4A73-A04D-9CA24CDF233F}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.430504479000035,
    "longitude": 12.32965475900005,
    "properties": {
      "globalid": "{BC53750E-6D5B-4A73-A04D-9CA24CDF233F}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/01 13:32:25+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:32:25+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD064"
    },
    "id": "bc53750e-6d5b-4a73-a04d-9ca24cdf233f",
    "images": [
      "images/artwork_582_01.jpg"
    ],
    "primaryImage": "images/artwork_582_01.jpg"
  },
  {
    "arcgisGlobalId": "{BCB82EEA-2D12-4E82-A9B7-888D1D2125F5}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.429808792000074,
    "longitude": 12.328770845000065,
    "properties": {
      "globalid": "{BCB82EEA-2D12-4E82-A9B7-888D1D2125F5}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/10/27 16:53:02+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 12:38:12+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD087"
    },
    "id": "bcb82eea-2d12-4e82-a9b7-888d1d2125f5",
    "images": [
      "images/artwork_583_01.jpg"
    ],
    "primaryImage": "images/artwork_583_01.jpg"
  },
  {
    "arcgisGlobalId": "{BCE6EC74-D184-4A08-A3B3-D21A79243D1C}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43533529800004,
    "longitude": 12.340121299000032,
    "properties": {
      "globalid": "{BCE6EC74-D184-4A08-A3B3-D21A79243D1C}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 22:09:53+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:41:29+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": null
    },
    "id": "bce6ec74-d184-4a08-a3b3-d21a79243d1c",
    "images": [
      "images/artwork_584_01.jpg"
    ],
    "primaryImage": "images/artwork_584_01.jpg"
  },
  {
    "arcgisGlobalId": "{BD2C3C79-E966-488D-99BD-50E72EEE5CD5}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43716380200004,
    "longitude": 12.324302702000068,
    "properties": {
      "globalid": "{BD2C3C79-E966-488D-99BD-50E72EEE5CD5}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/12 14:17:44+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 18:05:08+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": "SP363"
    },
    "id": "bd2c3c79-e966-488d-99bd-50e72eee5cd5",
    "images": [
      "images/artwork_585_01.jpg"
    ],
    "primaryImage": "images/artwork_585_01.jpg"
  },
  {
    "arcgisGlobalId": "{BDC17B2D-5B01-492B-BF02-BA84789F9A67}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43050933300003,
    "longitude": 12.331852565000077,
    "properties": {
      "globalid": "{BDC17B2D-5B01-492B-BF02-BA84789F9A67}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": "Blocked by construction",
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:32:28+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:32:28+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD068"
    },
    "id": "bdc17b2d-5b01-492b-bf02-ba84789f9a67",
    "images": [
      "images/artwork_586_01.jpg"
    ],
    "primaryImage": "images/artwork_586_01.jpg"
  },
  {
    "arcgisGlobalId": "{BDC22F0E-A885-405D-BCFF-13AB3452C935}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.441114180000056,
    "longitude": 12.335206680000056,
    "properties": {
      "globalid": "{BDC22F0E-A885-405D-BCFF-13AB3452C935}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/01 16:03:20+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 16:03:20+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN270"
    },
    "id": "bdc22f0e-a885-405d-bcff-13ab3452c935",
    "images": [
      "images/artwork_587_01.jpg"
    ],
    "primaryImage": "images/artwork_587_01.jpg"
  },
  {
    "arcgisGlobalId": "{BDED1DD9-A515-448A-B9FE-72FB9010CBD0}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44138803800007,
    "longitude": 12.335155189000034,
    "properties": {
      "globalid": "{BDED1DD9-A515-448A-B9FE-72FB9010CBD0}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:45:42+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/23 17:45:42+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Cannaregio",
      "monument_code": null
    },
    "id": "bded1dd9-a515-448a-b9fe-72fb9010cbd0",
    "images": [
      "images/artwork_588_01.jpg"
    ],
    "primaryImage": "images/artwork_588_01.jpg"
  },
  {
    "arcgisGlobalId": "{BE0E63C9-476A-4E73-B0AE-716B68153ACB}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44079689000006,
    "longitude": 12.336136070000066,
    "properties": {
      "globalid": "{BE0E63C9-476A-4E73-B0AE-716B68153ACB}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:45:39+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 15:23:10+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN277"
    },
    "id": "be0e63c9-476a-4e73-b0ae-716b68153acb",
    "images": [
      "images/artwork_589_01.jpg"
    ],
    "primaryImage": "images/artwork_589_01.jpg"
  },
  {
    "arcgisGlobalId": "{BEB9B646-E75A-42EB-9728-4BB03C478AF7}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43795249300007,
    "longitude": 12.332912977000035,
    "properties": {
      "globalid": "{BEB9B646-E75A-42EB-9728-4BB03C478AF7}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:26:03+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:26:03+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Polo",
      "monument_code": "SP095A"
    },
    "id": "beb9b646-e75a-42eb-9728-4bb03c478af7",
    "images": [
      "images/artwork_590_01.jpg"
    ],
    "primaryImage": "images/artwork_590_01.jpg"
  },
  {
    "arcgisGlobalId": "{BEC5B031-F83C-4C10-B209-9DDC0D258F89}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43834204900003,
    "longitude": 12.333499248000066,
    "properties": {
      "globalid": "{BEC5B031-F83C-4C10-B209-9DDC0D258F89}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:26:33+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 21:13:07+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": "SP090"
    },
    "id": "bec5b031-f83c-4c10-b209-9ddc0d258f89",
    "images": [
      "images/artwork_591_01.jpg"
    ],
    "primaryImage": "images/artwork_591_01.jpg"
  },
  {
    "arcgisGlobalId": "{BF721B0C-CFCF-47C3-928A-A7E6048BF703}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.432720578000044,
    "longitude": 12.35722405000007,
    "properties": {
      "globalid": "{BF721B0C-CFCF-47C3-928A-A7E6048BF703}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": "missing",
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/02 17:25:17+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/02 17:25:17+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Castello",
      "monument_code": "CS040"
    },
    "id": "bf721b0c-cfcf-47c3-928a-a7e6048bf703",
    "images": [
      "images/artwork_592_01.jpg"
    ],
    "primaryImage": "images/artwork_592_01.jpg"
  },
  {
    "arcgisGlobalId": "{BFE9B3DC-BC87-4BD8-836F-2951EBD9DA1E}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43836427400004,
    "longitude": 12.323128672000053,
    "properties": {
      "globalid": "{BFE9B3DC-BC87-4BD8-836F-2951EBD9DA1E}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/29 15:38:00+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 15:38:00+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Santa Croce",
      "monument_code": "SC056E"
    },
    "id": "bfe9b3dc-bc87-4bd8-836f-2951ebd9da1e",
    "images": [
      "images/artwork_593_01.jpg"
    ],
    "primaryImage": "images/artwork_593_01.jpg"
  },
  {
    "arcgisGlobalId": "{C073DBD4-E1A4-4808-A9A4-C770A64491E6}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43131742000003,
    "longitude": 12.322151467000026,
    "properties": {
      "globalid": "{C073DBD4-E1A4-4808-A9A4-C770A64491E6}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:33:44+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:33:44+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD172"
    },
    "id": "c073dbd4-e1a4-4808-a9a4-c770a64491e6",
    "images": [
      "images/artwork_594_01.jpg"
    ],
    "primaryImage": "images/artwork_594_01.jpg"
  },
  {
    "arcgisGlobalId": "{C08CBF09-7865-4DAE-AEF1-78D559FBA977}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.45746874000008,
    "longitude": 12.356769300000053,
    "properties": {
      "globalid": "{C08CBF09-7865-4DAE-AEF1-78D559FBA977}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/03 15:18:35+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:28:19+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Murano",
      "monument_code": null
    },
    "id": "c08cbf09-7865-4dae-aef1-78d559fba977",
    "images": [
      "images/artwork_595_01.jpg"
    ],
    "primaryImage": "images/artwork_595_01.jpg"
  },
  {
    "arcgisGlobalId": "{C0ED3E1A-65F2-412C-AA92-1BF43247D828}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.429678221000074,
    "longitude": 12.355669141000021,
    "properties": {
      "globalid": "{C0ED3E1A-65F2-412C-AA92-1BF43247D828}",
      "what_type_of_artwork_are_you_lo": "Monuments",
      "artist": null,
      "artworks_date": null,
      "general_notes": "Aviator Bust",
      "_3d_model_captured": "Yes",
      "CreationDate": "2026/11/18 13:45:49+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/24 10:59:13+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS_PUB_H"
    },
    "id": "c0ed3e1a-65f2-412c-aa92-1bf43247d828",
    "images": [
      "images/artwork_596_01.jpg"
    ],
    "primaryImage": "images/artwork_596_01.jpg"
  },
  {
    "arcgisGlobalId": "{C16EE41A-3DA5-44BD-A2B9-8317A694AE48}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43723197800006,
    "longitude": 12.338428512000064,
    "properties": {
      "globalid": "{C16EE41A-3DA5-44BD-A2B9-8317A694AE48}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/20 14:34:00+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 11:14:24+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS326"
    },
    "id": "c16ee41a-3da5-44bd-a2b9-8317a694ae48",
    "images": [
      "images/artwork_597_01.jpg"
    ],
    "primaryImage": "images/artwork_597_01.jpg"
  },
  {
    "arcgisGlobalId": "{C2234E03-468D-4DC1-A1F4-090BCE04DA2A}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44538708600004,
    "longitude": 12.320763105000026,
    "properties": {
      "globalid": "{C2234E03-468D-4DC1-A1F4-090BCE04DA2A}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/18 11:04:31+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 15:38:40+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN017"
    },
    "id": "c2234e03-468d-4dc1-a1f4-090bce04da2a",
    "images": [
      "images/artwork_598_01.jpg"
    ],
    "primaryImage": "images/artwork_598_01.jpg"
  },
  {
    "arcgisGlobalId": "{C2731CC2-B677-4531-86E9-D36C09B97B93}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44550925500005,
    "longitude": 12.332113985000035,
    "properties": {
      "globalid": "{C2731CC2-B677-4531-86E9-D36C09B97B93}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/20 12:36:07+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 15:42:24+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN177A"
    },
    "id": "c2731cc2-b677-4531-86e9-d36c09b97b93",
    "images": [
      "images/artwork_599_01.jpg"
    ],
    "primaryImage": "images/artwork_599_01.jpg"
  },
  {
    "arcgisGlobalId": "{C282E4D4-C65A-4DA3-8916-28428865ADE8}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43748709000005,
    "longitude": 12.331657490000055,
    "properties": {
      "globalid": "{C282E4D4-C65A-4DA3-8916-28428865ADE8}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/11 13:42:03+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 16:09:35+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": "SP141"
    },
    "id": "c282e4d4-c65a-4da3-8916-28428865ade8",
    "images": [
      "images/artwork_600_01.jpg"
    ],
    "primaryImage": "images/artwork_600_01.jpg"
  },
  {
    "arcgisGlobalId": "{C2C7E1DF-0136-4CE8-B966-A641F575AF10}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43944478000003,
    "longitude": 12.33404224000003,
    "properties": {
      "globalid": "{C2C7E1DF-0136-4CE8-B966-A641F575AF10}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/11 13:42:40+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 15:28:50+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": "SP033"
    },
    "id": "c2c7e1df-0136-4ce8-b966-a641f575af10",
    "images": [
      "images/artwork_601_01.jpg"
    ],
    "primaryImage": "images/artwork_601_01.jpg"
  },
  {
    "arcgisGlobalId": "{C369C599-B7B7-43B4-B52D-15F69AA9A6C9}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44141352300005,
    "longitude": 12.32879873500002,
    "properties": {
      "globalid": "{C369C599-B7B7-43B4-B52D-15F69AA9A6C9}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:27:03+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:27:03+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Santa Croce",
      "monument_code": "SC154"
    },
    "id": "c369c599-b7b7-43b4-b52d-15f69aa9a6c9",
    "images": [
      "images/artwork_602_01.jpg"
    ],
    "primaryImage": "images/artwork_602_01.jpg"
  },
  {
    "arcgisGlobalId": "{C3921844-FD99-4236-A209-9DC1E32F7482}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.436355390000074,
    "longitude": 12.331408090000025,
    "properties": {
      "globalid": "{C3921844-FD99-4236-A209-9DC1E32F7482}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/11 13:42:00+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:53:48+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": null
    },
    "id": "c3921844-fd99-4236-a209-9dc1e32f7482",
    "images": [
      "images/artwork_603_01.jpg"
    ],
    "primaryImage": "images/artwork_603_01.jpg"
  },
  {
    "arcgisGlobalId": "{C3C1BF3F-1B5E-4DD2-95CE-803EFE1570B2}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43685259800003,
    "longitude": 12.341395458000022,
    "properties": {
      "globalid": "{C3C1BF3F-1B5E-4DD2-95CE-803EFE1570B2}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/20 12:13:57+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/20 12:13:57+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Castello",
      "monument_code": null
    },
    "id": "c3c1bf3f-1b5e-4dd2-95ce-803efe1570b2",
    "images": [
      "images/artwork_604_01.jpg"
    ],
    "primaryImage": "images/artwork_604_01.jpg"
  },
  {
    "arcgisGlobalId": "{C436C3CC-5AFD-444A-BA64-6149309EF30E}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43539204600006,
    "longitude": 12.324233288000073,
    "properties": {
      "globalid": "{C436C3CC-5AFD-444A-BA64-6149309EF30E}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": "across canal",
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/12 14:17:04+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 20:00:13+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": null
    },
    "id": "c436c3cc-5afd-444a-ba64-6149309ef30e",
    "images": [
      "images/artwork_605_01.jpg"
    ],
    "primaryImage": "images/artwork_605_01.jpg"
  },
  {
    "arcgisGlobalId": "{C4640B52-697D-4D7C-B18D-6C11515F2589}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43355879200004,
    "longitude": 12.322427520000076,
    "properties": {
      "globalid": "{C4640B52-697D-4D7C-B18D-6C11515F2589}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:34:19+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:34:19+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD248"
    },
    "id": "c4640b52-697d-4d7c-b18d-6c11515f2589",
    "images": [
      "images/artwork_606_01.jpg"
    ],
    "primaryImage": "images/artwork_606_01.jpg"
  },
  {
    "arcgisGlobalId": "{C4ACA9CF-82A6-4EE3-AD9E-75A2D9439EA4}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.432585267000036,
    "longitude": 12.315462981000053,
    "properties": {
      "globalid": "{C4ACA9CF-82A6-4EE3-AD9E-75A2D9439EA4}",
      "what_type_of_artwork_are_you_lo": "Monuments",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 16:04:39+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 20:00:36+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD1906"
    },
    "id": "c4aca9cf-82a6-4ee3-ad9e-75a2d9439ea4",
    "images": [
      "images/artwork_607_01.jpg"
    ],
    "primaryImage": "images/artwork_607_01.jpg"
  },
  {
    "arcgisGlobalId": "{C4E7217B-D215-48EE-91A9-27D22B9DD420}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.442058587000076,
    "longitude": 12.335343462000026,
    "properties": {
      "globalid": "{C4E7217B-D215-48EE-91A9-27D22B9DD420}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:47:03+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 15:33:38+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN252"
    },
    "id": "c4e7217b-d215-48ee-91a9-27d22b9dd420",
    "images": [
      "images/artwork_608_01.jpg"
    ],
    "primaryImage": "images/artwork_608_01.jpg"
  },
  {
    "arcgisGlobalId": "{C5AE153A-C122-4C16-904B-30E3ABE33F97}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43435291000003,
    "longitude": 12.347261090000075,
    "properties": {
      "globalid": "{C5AE153A-C122-4C16-904B-30E3ABE33F97}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 17:41:44+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 10:26:13+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS233"
    },
    "id": "c5ae153a-c122-4c16-904b-30e3abe33f97",
    "images": [
      "images/artwork_609_01.jpg"
    ],
    "primaryImage": "images/artwork_609_01.jpg"
  },
  {
    "arcgisGlobalId": "{C5DC11BF-762E-4A24-B17C-1764A8705E6A}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43507082900004,
    "longitude": 12.323161471000049,
    "properties": {
      "globalid": "{C5DC11BF-762E-4A24-B17C-1764A8705E6A}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:34:25+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:34:25+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD302"
    },
    "id": "c5dc11bf-762e-4a24-b17c-1764a8705e6a",
    "images": [
      "images/artwork_610_01.jpg"
    ],
    "primaryImage": "images/artwork_610_01.jpg"
  },
  {
    "arcgisGlobalId": "{C6810DAD-2D82-4D71-A91E-331CAF60045B}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.267025183000044,
    "longitude": 12.300107813000068,
    "properties": {
      "globalid": "{C6810DAD-2D82-4D71-A91E-331CAF60045B}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 16:57:51+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 17:08:16+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Pellestrina",
      "monument_code": "LA144B"
    },
    "id": "c6810dad-2d82-4d71-a91e-331caf60045b",
    "images": [
      "images/artwork_611_01.jpg"
    ],
    "primaryImage": "images/artwork_611_01.jpg"
  },
  {
    "arcgisGlobalId": "{C6AA1298-FF03-4D0E-89E6-1DD0615B4DBB}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.436189805000026,
    "longitude": 12.327907716000027,
    "properties": {
      "globalid": "{C6AA1298-FF03-4D0E-89E6-1DD0615B4DBB}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/11 13:00:58+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 17:27:11+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": "SP322"
    },
    "id": "c6aa1298-ff03-4d0e-89e6-1dd0615b4dbb",
    "images": [
      "images/artwork_612_01.jpg"
    ],
    "primaryImage": "images/artwork_612_01.jpg"
  },
  {
    "arcgisGlobalId": "{C6E397CB-D460-4B48-B0E2-5777A5FCE67F}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43955612000008,
    "longitude": 12.330905060000077,
    "properties": {
      "globalid": "{C6E397CB-D460-4B48-B0E2-5777A5FCE67F}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/11 13:42:47+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 15:45:15+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Santa Croce",
      "monument_code": "SC211"
    },
    "id": "c6e397cb-d460-4b48-b0e2-5777a5fce67f",
    "images": [
      "images/artwork_613_01.jpg"
    ],
    "primaryImage": "images/artwork_613_01.jpg"
  },
  {
    "arcgisGlobalId": "{C6F5A06C-DED1-4C87-BC77-9B70E09AD65C}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.424168982000026,
    "longitude": 12.339000403000057,
    "properties": {
      "globalid": "{C6F5A06C-DED1-4C87-BC77-9B70E09AD65C}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/05 11:03:11+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:46:31+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Guidecca",
      "monument_code": null
    },
    "id": "c6f5a06c-ded1-4c87-bc77-9b70e09ad65c",
    "images": [
      "images/artwork_614_01.jpg"
    ],
    "primaryImage": "images/artwork_614_01.jpg"
  },
  {
    "arcgisGlobalId": "{C873D505-A40A-42DA-82B7-FC2382E91852}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.441483997000034,
    "longitude": 12.335401536000063,
    "properties": {
      "globalid": "{C873D505-A40A-42DA-82B7-FC2382E91852}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:45:41+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 15:26:56+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN246B"
    },
    "id": "c873d505-a40a-42da-82b7-fc2382e91852",
    "images": [
      "images/artwork_615_01.jpg"
    ],
    "primaryImage": "images/artwork_615_01.jpg"
  },
  {
    "arcgisGlobalId": "{C8AA510A-5968-4285-B6ED-51891C72CF5C}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43504153300006,
    "longitude": 12.338456533000056,
    "properties": {
      "globalid": "{C8AA510A-5968-4285-B6ED-51891C72CF5C}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/02 14:54:27+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/02 14:54:27+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM009"
    },
    "id": "c8aa510a-5968-4285-b6ed-51891c72cf5c",
    "images": [
      "images/artwork_616_01.jpg"
    ],
    "primaryImage": "images/artwork_616_01.jpg"
  },
  {
    "arcgisGlobalId": "{C8C10307-EC12-4F4C-9C16-4B6E7AAEB31C}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43614659800005,
    "longitude": 12.345970382000075,
    "properties": {
      "globalid": "{C8C10307-EC12-4F4C-9C16-4B6E7AAEB31C}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/02 17:24:39+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/02 17:24:39+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Castello",
      "monument_code": "CS190B"
    },
    "id": "c8c10307-ec12-4f4c-9c16-4b6e7aaeb31c",
    "images": [
      "images/artwork_617_01.jpg"
    ],
    "primaryImage": "images/artwork_617_01.jpg"
  },
  {
    "arcgisGlobalId": "{C901AD10-74F3-4AAB-9699-DB5AB7A6FBCC}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.427947860000074,
    "longitude": 12.321068720000028,
    "properties": {
      "globalid": "{C901AD10-74F3-4AAB-9699-DB5AB7A6FBCC}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/05 12:46:14+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:51:10+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Guidecca",
      "monument_code": null
    },
    "id": "c901ad10-74f3-4aab-9699-db5ab7a6fbcc",
    "images": [
      "images/artwork_618_01.jpg"
    ],
    "primaryImage": "images/artwork_618_01.jpg"
  },
  {
    "arcgisGlobalId": "{C971D641-9339-4EC4-9CAB-28CF035EFB68}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.441158303000066,
    "longitude": 12.324055548000047,
    "properties": {
      "globalid": "{C971D641-9339-4EC4-9CAB-28CF035EFB68}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 13:45:55+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/18 13:45:55+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Santa Croce",
      "monument_code": null
    },
    "id": "c971d641-9339-4ec4-9cab-28cf035efb68",
    "images": [
      "images/artwork_619_01.jpg"
    ],
    "primaryImage": "images/artwork_619_01.jpg"
  },
  {
    "arcgisGlobalId": "{C97CE642-F866-4FB2-92FA-A5E6D374DF14}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43436514000007,
    "longitude": 12.317756300000042,
    "properties": {
      "globalid": "{C97CE642-F866-4FB2-92FA-A5E6D374DF14}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/10/27 16:34:44+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 11:31:15+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Santa Croce",
      "monument_code": null
    },
    "id": "c97ce642-f866-4fb2-92fa-a5e6d374df14",
    "images": [
      "images/artwork_620_01.jpg"
    ],
    "primaryImage": "images/artwork_620_01.jpg"
  },
  {
    "arcgisGlobalId": "{C9BA68EF-4220-4D1E-BA0A-8FB7D76F219E}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43831327000004,
    "longitude": 12.326095216000056,
    "properties": {
      "globalid": "{C9BA68EF-4220-4D1E-BA0A-8FB7D76F219E}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:26:43+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:26:43+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Polo",
      "monument_code": null
    },
    "id": "c9ba68ef-4220-4d1e-ba0a-8fb7d76f219e",
    "images": [
      "images/artwork_621_01.jpg"
    ],
    "primaryImage": "images/artwork_621_01.jpg"
  },
  {
    "arcgisGlobalId": "{C9F8B82F-2751-4F66-9B3A-E6EA8B829E08}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43948017000008,
    "longitude": 12.341505780000034,
    "properties": {
      "globalid": "{C9F8B82F-2751-4F66-9B3A-E6EA8B829E08}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/01 16:03:39+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 16:03:39+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Castello",
      "monument_code": "CS408A"
    },
    "id": "c9f8b82f-2751-4f66-9b3a-e6ea8b829e08",
    "images": [
      "images/artwork_622_01.jpg"
    ],
    "primaryImage": "images/artwork_622_01.jpg"
  },
  {
    "arcgisGlobalId": "{CAB2A280-BDE9-4314-B5E4-C40D28E25561}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43724353300007,
    "longitude": 12.347090012000024,
    "properties": {
      "globalid": "{CAB2A280-BDE9-4314-B5E4-C40D28E25561}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/20 14:59:51+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/24 10:10:59+00",
      "Editor": "alirezadehghan_serendpt",
      "region": null,
      "monument_code": null
    },
    "id": "cab2a280-bde9-4314-b5e4-c40d28e25561",
    "images": [
      "images/artwork_623_01.jpg"
    ],
    "primaryImage": "images/artwork_623_01.jpg"
  },
  {
    "arcgisGlobalId": "{CB0C77AE-4371-4FBC-B7BD-B0AEC416A657}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43457983900004,
    "longitude": 12.345818390000034,
    "properties": {
      "globalid": "{CB0C77AE-4371-4FBC-B7BD-B0AEC416A657}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/02 17:24:30+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/02 17:24:30+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Castello",
      "monument_code": "CS232A"
    },
    "id": "cb0c77ae-4371-4fbc-b7bd-b0aec416a657",
    "images": [
      "images/artwork_624_01.jpg"
    ],
    "primaryImage": "images/artwork_624_01.jpg"
  },
  {
    "arcgisGlobalId": "{CBE4A83E-9F29-44FB-981A-B75E4965A477}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.435723144000065,
    "longitude": 12.338908547000074,
    "properties": {
      "globalid": "{CBE4A83E-9F29-44FB-981A-B75E4965A477}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 22:09:55+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 13:26:45+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM044"
    },
    "id": "cbe4a83e-9f29-44fb-981a-b75e4965a477",
    "images": [
      "images/artwork_625_01.jpg"
    ],
    "primaryImage": "images/artwork_625_01.jpg"
  },
  {
    "arcgisGlobalId": "{CC69A67A-2352-4196-94FD-587A681C4632}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.435790387000054,
    "longitude": 12.345134423000047,
    "properties": {
      "globalid": "{CC69A67A-2352-4196-94FD-587A681C4632}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/20 15:00:25+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 10:44:36+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS201"
    },
    "id": "cc69a67a-2352-4196-94fd-587a681c4632",
    "images": [
      "images/artwork_626_01.jpg"
    ],
    "primaryImage": "images/artwork_626_01.jpg"
  },
  {
    "arcgisGlobalId": "{CCA0376B-8F45-4314-B15F-4E30D112E116}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43808855000003,
    "longitude": 12.334994510000058,
    "properties": {
      "globalid": "{CCA0376B-8F45-4314-B15F-4E30D112E116}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/11 13:42:20+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:55:15+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": null
    },
    "id": "cca0376b-8f45-4314-b15f-4e30d112e116",
    "images": [
      "images/artwork_627_01.jpg"
    ],
    "primaryImage": "images/artwork_627_01.jpg"
  },
  {
    "arcgisGlobalId": "{CDCE3168-2A4E-48E7-8AE7-EB6BF8EA53E0}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.42459445000003,
    "longitude": 12.325965670000073,
    "properties": {
      "globalid": "{CDCE3168-2A4E-48E7-8AE7-EB6BF8EA53E0}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/05 12:46:07+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:47:45+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Guidecca",
      "monument_code": null
    },
    "id": "cdce3168-2a4e-48e7-8ae7-eb6bf8ea53e0",
    "images": [
      "images/artwork_628_01.jpg"
    ],
    "primaryImage": "images/artwork_628_01.jpg"
  },
  {
    "arcgisGlobalId": "{CDD60296-9B97-411C-9032-BF7BED531472}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.437086098000066,
    "longitude": 12.329995223000026,
    "properties": {
      "globalid": "{CDD60296-9B97-411C-9032-BF7BED531472}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:26:00+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:26:00+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Polo",
      "monument_code": "SP231A"
    },
    "id": "cdd60296-9b97-411c-9032-bf7bed531472",
    "images": [
      "images/artwork_629_01.jpg"
    ],
    "primaryImage": "images/artwork_629_01.jpg"
  },
  {
    "arcgisGlobalId": "{CDEFCB4F-BAAD-4BE0-9590-7A01A0DBCCB6}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.433358670000075,
    "longitude": 12.329080180000062,
    "properties": {
      "globalid": "{CDEFCB4F-BAAD-4BE0-9590-7A01A0DBCCB6}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 15:27:27+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:47:43+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": null
    },
    "id": "cdefcb4f-baad-4be0-9590-7a01a0dbccb6",
    "images": [
      "images/artwork_630_01.jpg"
    ],
    "primaryImage": "images/artwork_630_01.jpg"
  },
  {
    "arcgisGlobalId": "{CEC0C0A7-81A8-4022-AC2C-54E0668FBA42}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.42409704900007,
    "longitude": 12.339451060000044,
    "properties": {
      "globalid": "{CEC0C0A7-81A8-4022-AC2C-54E0668FBA42}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/12 14:16:40+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:56:42+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Guidecca",
      "monument_code": null
    },
    "id": "cec0c0a7-81a8-4022-ac2c-54e0668fba42",
    "images": [
      "images/artwork_631_01.jpg"
    ],
    "primaryImage": "images/artwork_631_01.jpg"
  },
  {
    "arcgisGlobalId": "{CEC464DA-C65C-470F-AE40-56DB6FAA533B}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.443211130000066,
    "longitude": 12.338677310000037,
    "properties": {
      "globalid": "{CEC464DA-C65C-470F-AE40-56DB6FAA533B}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:45:55+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 14:24:07+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN327A"
    },
    "id": "cec464da-c65c-470f-ae40-56db6faa533b",
    "images": [
      "images/artwork_632_01.jpg"
    ],
    "primaryImage": "images/artwork_632_01.jpg"
  },
  {
    "arcgisGlobalId": "{CEF6CB2D-8745-49C4-94F2-E27F2ED0EDE5}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43728875100004,
    "longitude": 12.318788724000058,
    "properties": {
      "globalid": "{CEF6CB2D-8745-49C4-94F2-E27F2ED0EDE5}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 11:03:43+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 14:34:33+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Santa Croce",
      "monument_code": "SC050"
    },
    "id": "cef6cb2d-8745-49c4-94f2-e27f2ed0ede5",
    "images": [
      "images/artwork_633_01.jpg"
    ],
    "primaryImage": "images/artwork_633_01.jpg"
  },
  {
    "arcgisGlobalId": "{CF2C50CB-22F2-469D-8926-FC5539484343}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.441543436000075,
    "longitude": 12.333460613000057,
    "properties": {
      "globalid": "{CF2C50CB-22F2-469D-8926-FC5539484343}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:45:50+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 13:51:55+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN211"
    },
    "id": "cf2c50cb-22f2-469d-8926-fc5539484343",
    "images": [
      "images/artwork_634_01.jpg"
    ],
    "primaryImage": "images/artwork_634_01.jpg"
  },
  {
    "arcgisGlobalId": "{CF2EA4D7-BAB6-4742-BB07-BFF6D809E0C8}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.435379229000034,
    "longitude": 12.33406930800004,
    "properties": {
      "globalid": "{CF2EA4D7-BAB6-4742-BB07-BFF6D809E0C8}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 22:10:59+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:49:15+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": null
    },
    "id": "cf2ea4d7-bab6-4742-bb07-bff6d809e0c8",
    "images": [
      "images/artwork_635_01.jpg"
    ],
    "primaryImage": "images/artwork_635_01.jpg"
  },
  {
    "arcgisGlobalId": "{CF435485-F6F9-4D17-A687-5D65D44D10CE}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44099884000008,
    "longitude": 12.324023561000047,
    "properties": {
      "globalid": "{CF435485-F6F9-4D17-A687-5D65D44D10CE}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 13:45:18+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/18 13:45:18+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Santa Croce",
      "monument_code": null
    },
    "id": "cf435485-f6f9-4d17-a687-5d65d44d10ce",
    "images": [
      "images/artwork_636_01.jpg"
    ],
    "primaryImage": "images/artwork_636_01.jpg"
  },
  {
    "arcgisGlobalId": "{CF828A58-8482-4273-9827-919950493202}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.441070731000025,
    "longitude": 12.336610883000048,
    "properties": {
      "globalid": "{CF828A58-8482-4273-9827-919950493202}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:45:34+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/23 17:45:34+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Cannaregio",
      "monument_code": null
    },
    "id": "cf828a58-8482-4273-9827-919950493202",
    "images": [
      "images/artwork_637_01.jpg"
    ],
    "primaryImage": "images/artwork_637_01.jpg"
  },
  {
    "arcgisGlobalId": "{CFEAB7D3-5BFC-4C73-B66C-5E581E0DFD57}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.27702467000006,
    "longitude": 12.301127480000048,
    "properties": {
      "globalid": "{CFEAB7D3-5BFC-4C73-B66C-5E581E0DFD57}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 16:57:47+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 17:13:32+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Pellestrina",
      "monument_code": "LA161"
    },
    "id": "cfeab7d3-5bfc-4c73-b66c-5e581e0dfd57",
    "images": [
      "images/artwork_638_01.jpg"
    ],
    "primaryImage": "images/artwork_638_01.jpg"
  },
  {
    "arcgisGlobalId": "{D0072532-63D5-4536-B0CD-B9CFDB8788C1}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.445359213000074,
    "longitude": 12.332109510000066,
    "properties": {
      "globalid": "{D0072532-63D5-4536-B0CD-B9CFDB8788C1}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:46:16+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 15:43:59+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN177C"
    },
    "id": "d0072532-63d5-4536-b0cd-b9cfdb8788c1",
    "images": [
      "images/artwork_639_01.jpg"
    ],
    "primaryImage": "images/artwork_639_01.jpg"
  },
  {
    "arcgisGlobalId": "{D03BFD73-E478-4D97-B5E6-AAA60BEF8303}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43412818000007,
    "longitude": 12.329931330000022,
    "properties": {
      "globalid": "{D03BFD73-E478-4D97-B5E6-AAA60BEF8303}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 15:26:14+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:39:43+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": null
    },
    "id": "d03bfd73-e478-4d97-b5e6-aaa60bef8303",
    "images": [
      "images/artwork_640_01.jpg"
    ],
    "primaryImage": "images/artwork_640_01.jpg"
  },
  {
    "arcgisGlobalId": "{D08AB304-F831-4620-93EE-DB0B9EC0150B}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44268302900008,
    "longitude": 12.337920408000059,
    "properties": {
      "globalid": "{D08AB304-F831-4620-93EE-DB0B9EC0150B}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/01 15:17:04+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/01 15:17:04+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN312"
    },
    "id": "d08ab304-f831-4620-93ee-db0b9ec0150b",
    "images": [
      "images/artwork_641_01.jpg"
    ],
    "primaryImage": "images/artwork_641_01.jpg"
  },
  {
    "arcgisGlobalId": "{D0B80BDB-E814-4561-B01B-06E023534A3B}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.428628400000036,
    "longitude": 12.380879411000024,
    "properties": {
      "globalid": "{D0B80BDB-E814-4561-B01B-06E023534A3B}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/12 14:16:52+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 17:24:12+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Lido",
      "monument_code": "LA118"
    },
    "id": "d0b80bdb-e814-4561-b01b-06e023534a3b",
    "images": [
      "images/artwork_642_01.jpg"
    ],
    "primaryImage": "images/artwork_642_01.jpg"
  },
  {
    "arcgisGlobalId": "{D0C5AD36-801C-4622-B410-041395AA0688}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44102157100008,
    "longitude": 12.324110862000055,
    "properties": {
      "globalid": "{D0C5AD36-801C-4622-B410-041395AA0688}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 13:44:58+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/18 13:44:58+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Santa Croce",
      "monument_code": null
    },
    "id": "d0c5ad36-801c-4622-b410-041395aa0688",
    "images": [
      "images/artwork_643_01.jpg"
    ],
    "primaryImage": "images/artwork_643_01.jpg"
  },
  {
    "arcgisGlobalId": "{D2183590-6D98-494D-9CCE-73CF54F3EE60}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.42628763000005,
    "longitude": 12.324001930000065,
    "properties": {
      "globalid": "{D2183590-6D98-494D-9CCE-73CF54F3EE60}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/05 12:46:13+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:51:08+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Guidecca",
      "monument_code": null
    },
    "id": "d2183590-6d98-494d-9cce-73cf54f3ee60",
    "images": [
      "images/artwork_644_01.jpg"
    ],
    "primaryImage": "images/artwork_644_01.jpg"
  },
  {
    "arcgisGlobalId": "{D2613413-3E26-4871-95A1-093857BE506E}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.42917637800008,
    "longitude": 12.33094320300006,
    "properties": {
      "globalid": "{D2613413-3E26-4871-95A1-093857BE506E}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:33:04+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:33:04+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD038C"
    },
    "id": "d2613413-3e26-4871-95a1-093857be506e",
    "images": [
      "images/artwork_645_01.jpg"
    ],
    "primaryImage": "images/artwork_645_01.jpg"
  },
  {
    "arcgisGlobalId": "{D31F22A9-77FC-4FF2-8927-E07159A2173B}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43481082000005,
    "longitude": 12.324024555000051,
    "properties": {
      "globalid": "{D31F22A9-77FC-4FF2-8927-E07159A2173B}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/10/26 13:23:26+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 12:44:24+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD326"
    },
    "id": "d31f22a9-77fc-4ff2-8927-e07159a2173b",
    "images": [
      "images/artwork_646_01.jpg"
    ],
    "primaryImage": "images/artwork_646_01.jpg"
  },
  {
    "arcgisGlobalId": "{D3512E37-2C1F-45FC-B6CD-8D0F5C370ADA}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.437728425000046,
    "longitude": 12.329510613000025,
    "properties": {
      "globalid": "{D3512E37-2C1F-45FC-B6CD-8D0F5C370ADA}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/12 14:18:01+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 20:01:16+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": null
    },
    "id": "d3512e37-2c1f-45fc-b6cd-8d0f5c370ada",
    "images": [
      "images/artwork_647_01.jpg",
      "images/artwork_647_02.jpg",
      "images/artwork_647_03.jpg",
      "images/artwork_647_04.jpg",
      "images/artwork_647_05.jpg",
      "images/artwork_647_06.jpg"
    ],
    "primaryImage": "images/artwork_647_01.jpg"
  },
  {
    "arcgisGlobalId": "{D3718472-9188-4D76-B3A6-182F9230EA7F}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.440294066000035,
    "longitude": 12.32758119400006,
    "properties": {
      "globalid": "{D3718472-9188-4D76-B3A6-182F9230EA7F}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 13:48:10+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/18 13:48:10+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Santa Croce",
      "monument_code": null
    },
    "id": "d3718472-9188-4d76-b3a6-182f9230ea7f",
    "images": [
      "images/artwork_648_01.jpg"
    ],
    "primaryImage": "images/artwork_648_01.jpg"
  },
  {
    "arcgisGlobalId": "{D3BA1973-465C-4045-A4B4-9CB58CA9342F}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43682826200006,
    "longitude": 12.326613645000066,
    "properties": {
      "globalid": "{D3BA1973-465C-4045-A4B4-9CB58CA9342F}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:27:34+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:27:34+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Polo",
      "monument_code": "SP352"
    },
    "id": "d3ba1973-465c-4045-a4b4-9cb58ca9342f",
    "images": [
      "images/artwork_649_01.jpg"
    ],
    "primaryImage": "images/artwork_649_01.jpg"
  },
  {
    "arcgisGlobalId": "{D41C071E-6F49-4E4A-BB56-819E6CF6022F}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43256792400007,
    "longitude": 12.329663911000068,
    "properties": {
      "globalid": "{D41C071E-6F49-4E4A-BB56-819E6CF6022F}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/02 17:33:21+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/02 17:33:21+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM162"
    },
    "id": "d41c071e-6f49-4e4a-bb56-819e6cf6022f",
    "images": [
      "images/artwork_650_01.jpg"
    ],
    "primaryImage": "images/artwork_650_01.jpg"
  },
  {
    "arcgisGlobalId": "{D468F84F-2E79-4DC0-9752-DDFDDF7F970C}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.434274721000065,
    "longitude": 12.359139213000049,
    "properties": {
      "globalid": "{D468F84F-2E79-4DC0-9752-DDFDDF7F970C}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/02 17:25:24+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/02 17:25:24+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Castello",
      "monument_code": "CS011D"
    },
    "id": "d468f84f-2e79-4dc0-9752-ddfddf7f970c",
    "images": [
      "images/artwork_651_01.jpg"
    ],
    "primaryImage": "images/artwork_651_01.jpg"
  },
  {
    "arcgisGlobalId": "{D4E0EF93-2526-4042-A4E2-2500829CAF11}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43817781400003,
    "longitude": 12.32008681800005,
    "properties": {
      "globalid": "{D4E0EF93-2526-4042-A4E2-2500829CAF11}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/18 11:04:11+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/18 11:04:11+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Santa Croce",
      "monument_code": null
    },
    "id": "d4e0ef93-2526-4042-a4e2-2500829caf11",
    "images": [
      "images/artwork_652_01.jpg",
      "images/artwork_652_02.jpg",
      "images/artwork_652_03.jpg",
      "images/artwork_652_04.jpg"
    ],
    "primaryImage": "images/artwork_652_01.jpg"
  },
  {
    "arcgisGlobalId": "{D4F91AA7-DE45-44BE-A6B1-C583852794C3}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43765864300008,
    "longitude": 12.337811895000073,
    "properties": {
      "globalid": "{D4F91AA7-DE45-44BE-A6B1-C583852794C3}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 22:10:13+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:42:25+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": null
    },
    "id": "d4f91aa7-de45-44be-a6b1-c583852794c3",
    "images": [
      "images/artwork_653_01.jpg"
    ],
    "primaryImage": "images/artwork_653_01.jpg"
  },
  {
    "arcgisGlobalId": "{D4FD6BE6-8C2E-4AF2-B0FF-247F2993D159}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.439650019000055,
    "longitude": 12.332421459000045,
    "properties": {
      "globalid": "{D4FD6BE6-8C2E-4AF2-B0FF-247F2993D159}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:26:33+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:26:33+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Polo",
      "monument_code": "SP195"
    },
    "id": "d4fd6be6-8c2e-4af2-b0ff-247f2993d159",
    "images": [
      "images/artwork_654_01.jpg"
    ],
    "primaryImage": "images/artwork_654_01.jpg"
  },
  {
    "arcgisGlobalId": "{D50D4ECC-7A84-4187-BFA3-18FC223D5263}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.433620285000075,
    "longitude": 12.33969378300003,
    "properties": {
      "globalid": "{D50D4ECC-7A84-4187-BFA3-18FC223D5263}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 22:09:34+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:40:46+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": null
    },
    "id": "d50d4ecc-7a84-4187-bfa3-18fc223d5263",
    "images": [
      "images/artwork_655_01.jpg"
    ],
    "primaryImage": "images/artwork_655_01.jpg"
  },
  {
    "arcgisGlobalId": "{D5637092-1397-438B-8009-FD53897253C6}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44545756300005,
    "longitude": 12.320653845000038,
    "properties": {
      "globalid": "{D5637092-1397-438B-8009-FD53897253C6}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/18 11:04:35+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 12:40:56+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN019"
    },
    "id": "d5637092-1397-438b-8009-fd53897253c6",
    "images": [
      "images/artwork_656_01.jpg"
    ],
    "primaryImage": "images/artwork_656_01.jpg"
  },
  {
    "arcgisGlobalId": "{D5799C9E-EF48-49FD-9F4A-92952E26D5B6}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.432642060000035,
    "longitude": 12.318594480000058,
    "properties": {
      "globalid": "{D5799C9E-EF48-49FD-9F4A-92952E26D5B6}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/10/27 15:04:51+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 11:34:12+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD209"
    },
    "id": "d5799c9e-ef48-49fd-9f4a-92952e26d5b6",
    "images": [
      "images/artwork_657_01.jpg"
    ],
    "primaryImage": "images/artwork_657_01.jpg"
  },
  {
    "arcgisGlobalId": "{D5A825C7-0CB1-41B8-92E5-21CC28BBE02D}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43565771600004,
    "longitude": 12.33852231000003,
    "properties": {
      "globalid": "{D5A825C7-0CB1-41B8-92E5-21CC28BBE02D}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 22:09:56+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 13:27:52+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM041"
    },
    "id": "d5a825c7-0cb1-41b8-92e5-21cc28bbe02d",
    "images": [
      "images/artwork_658_01.jpg"
    ],
    "primaryImage": "images/artwork_658_01.jpg"
  },
  {
    "arcgisGlobalId": "{D64132F1-83DE-4C52-8A4A-5646D381CB5D}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43814123100003,
    "longitude": 12.320759672000065,
    "properties": {
      "globalid": "{D64132F1-83DE-4C52-8A4A-5646D381CB5D}",
      "what_type_of_artwork_are_you_lo": "Monuments",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "Yes",
      "CreationDate": "2026/11/18 13:35:33+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/24 11:26:45+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Santa Croce",
      "monument_code": "SC_PAP"
    },
    "id": "d64132f1-83de-4c52-8a4a-5646d381cb5d",
    "images": [
      "images/artwork_659_01.jpg"
    ],
    "primaryImage": "images/artwork_659_01.jpg"
  },
  {
    "arcgisGlobalId": "{D65D1759-2FCE-4301-A2B4-97050B1A54D7}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.432632770000055,
    "longitude": 12.349969978000047,
    "properties": {
      "globalid": "{D65D1759-2FCE-4301-A2B4-97050B1A54D7}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/02 17:25:09+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/02 17:25:09+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Castello",
      "monument_code": "CS106A"
    },
    "id": "d65d1759-2fce-4301-a2b4-97050b1a54d7",
    "images": [
      "images/artwork_660_01.jpg"
    ],
    "primaryImage": "images/artwork_660_01.jpg"
  },
  {
    "arcgisGlobalId": "{D6B09302-00AA-474C-AD8A-CBA1227E457E}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.458204840000064,
    "longitude": 12.351379210000061,
    "properties": {
      "globalid": "{D6B09302-00AA-474C-AD8A-CBA1227E457E}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/03 15:18:27+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:30:15+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Murano",
      "monument_code": null
    },
    "id": "d6b09302-00aa-474c-ad8a-cba1227e457e",
    "images": [
      "images/artwork_661_01.jpg"
    ],
    "primaryImage": "images/artwork_661_01.jpg"
  },
  {
    "arcgisGlobalId": "{D6DC170C-C16F-4A16-934F-2E670650E5A5}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43224752000003,
    "longitude": 12.329383241000073,
    "properties": {
      "globalid": "{D6DC170C-C16F-4A16-934F-2E670650E5A5}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/02 17:33:24+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/02 17:33:24+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM157"
    },
    "id": "d6dc170c-c16f-4a16-934f-2e670650e5a5",
    "images": [
      "images/artwork_662_01.jpg"
    ],
    "primaryImage": "images/artwork_662_01.jpg"
  },
  {
    "arcgisGlobalId": "{D6E86937-8C30-45AC-8A23-8F53C655F1A0}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44036632000007,
    "longitude": 12.33678789000004,
    "properties": {
      "globalid": "{D6E86937-8C30-45AC-8A23-8F53C655F1A0}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/20 14:07:42+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/20 14:07:42+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Cannaregio",
      "monument_code": null
    },
    "id": "d6e86937-8c30-45ac-8a23-8f53c655f1a0",
    "images": [
      "images/artwork_663_01.jpg"
    ],
    "primaryImage": "images/artwork_663_01.jpg"
  },
  {
    "arcgisGlobalId": "{D6F4F1F3-E4DA-44E3-8D06-26585B4332D0}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43639582900005,
    "longitude": 12.337062668000044,
    "properties": {
      "globalid": "{D6F4F1F3-E4DA-44E3-8D06-26585B4332D0}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 22:10:03+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:41:58+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": null
    },
    "id": "d6f4f1f3-e4da-44e3-8d06-26585b4332d0",
    "images": [
      "images/artwork_664_01.jpg"
    ],
    "primaryImage": "images/artwork_664_01.jpg"
  },
  {
    "arcgisGlobalId": "{D6F64C30-69DB-4D76-94F5-0BE8B8E568AB}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.432799319000026,
    "longitude": 12.315922184000044,
    "properties": {
      "globalid": "{D6F64C30-69DB-4D76-94F5-0BE8B8E568AB}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:34:03+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:34:03+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD193"
    },
    "id": "d6f64c30-69db-4d76-94f5-0be8b8e568ab",
    "images": [
      "images/artwork_665_01.jpg"
    ],
    "primaryImage": "images/artwork_665_01.jpg"
  },
  {
    "arcgisGlobalId": "{D78705D4-720B-455E-AC92-B0FF0E4C35AB}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43362676600003,
    "longitude": 12.32068268100005,
    "properties": {
      "globalid": "{D78705D4-720B-455E-AC92-B0FF0E4C35AB}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:34:17+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:34:17+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD234"
    },
    "id": "d78705d4-720b-455e-ac92-b0ff0e4c35ab",
    "images": [
      "images/artwork_666_01.jpg"
    ],
    "primaryImage": "images/artwork_666_01.jpg"
  },
  {
    "arcgisGlobalId": "{D8D9E0DC-B994-480A-A50D-96DA195367C7}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.434974339000064,
    "longitude": 12.31723571200007,
    "properties": {
      "globalid": "{D8D9E0DC-B994-480A-A50D-96DA195367C7}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:34:09+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:34:09+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "SC044"
    },
    "id": "d8d9e0dc-b994-480a-a50d-96da195367c7",
    "images": [
      "images/artwork_667_01.jpg"
    ],
    "primaryImage": "images/artwork_667_01.jpg"
  },
  {
    "arcgisGlobalId": "{D8DA5705-33BC-4961-A643-7D796BF638E6}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43272237300005,
    "longitude": 12.327265078000039,
    "properties": {
      "globalid": "{D8DA5705-33BC-4961-A643-7D796BF638E6}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:34:44+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:34:44+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD145A"
    },
    "id": "d8da5705-33bc-4961-a643-7d796bf638e6",
    "images": [
      "images/artwork_668_01.jpg"
    ],
    "primaryImage": "images/artwork_668_01.jpg"
  },
  {
    "arcgisGlobalId": "{D989995E-12CE-441D-AF88-0417BDCF22FD}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.42936849200004,
    "longitude": 12.345110756000054,
    "properties": {
      "globalid": "{D989995E-12CE-441D-AF88-0417BDCF22FD}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": "Many around the building of the same ",
      "_3d_model_captured": null,
      "CreationDate": "2026/11/05 11:51:02+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:47:19+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Guidecca",
      "monument_code": null
    },
    "id": "d989995e-12ce-441d-af88-0417bdcf22fd",
    "images": [
      "images/artwork_669_01.jpg",
      "images/artwork_669_02.jpg"
    ],
    "primaryImage": "images/artwork_669_01.jpg"
  },
  {
    "arcgisGlobalId": "{D9BAD18B-9543-4E19-BD28-3F27FDB1621B}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43328882900005,
    "longitude": 12.339828390000037,
    "properties": {
      "globalid": "{D9BAD18B-9543-4E19-BD28-3F27FDB1621B}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 22:09:31+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:40:43+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": null
    },
    "id": "d9bad18b-9543-4e19-bd28-3f27fdb1621b",
    "images": [
      "images/artwork_670_01.jpg"
    ],
    "primaryImage": "images/artwork_670_01.jpg"
  },
  {
    "arcgisGlobalId": "{D9FA1FEC-FD70-4D29-9377-517A214C1C7B}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.42939949300006,
    "longitude": 12.33096342500005,
    "properties": {
      "globalid": "{D9FA1FEC-FD70-4D29-9377-517A214C1C7B}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 16:04:31+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 16:04:31+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD038B"
    },
    "id": "d9fa1fec-fd70-4d29-9377-517a214c1c7b",
    "images": [
      "images/artwork_671_01.jpg"
    ],
    "primaryImage": "images/artwork_671_01.jpg"
  },
  {
    "arcgisGlobalId": "{DA42B463-4B15-4F1A-B1B1-01BFC1EABD32}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43578749900007,
    "longitude": 12.338851867000074,
    "properties": {
      "globalid": "{DA42B463-4B15-4F1A-B1B1-01BFC1EABD32}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 22:09:54+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:41:32+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": null
    },
    "id": "da42b463-4b15-4f1a-b1b1-01bfc1eabd32",
    "images": [
      "images/artwork_672_01.jpg"
    ],
    "primaryImage": "images/artwork_672_01.jpg"
  },
  {
    "arcgisGlobalId": "{DA43EB28-3742-4E2A-8BEF-35F68C6363BB}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44623487700005,
    "longitude": 12.325124545000051,
    "properties": {
      "globalid": "{DA43EB28-3742-4E2A-8BEF-35F68C6363BB}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/18 11:04:45+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/24 10:15:47+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": null
    },
    "id": "da43eb28-3742-4e2a-8bef-35f68c6363bb",
    "images": [
      "images/artwork_673_01.jpg"
    ],
    "primaryImage": "images/artwork_673_01.jpg"
  },
  {
    "arcgisGlobalId": "{DAA23ECA-68A2-4CE9-B763-CF9422FE0956}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44521140400008,
    "longitude": 12.330766089000065,
    "properties": {
      "globalid": "{DAA23ECA-68A2-4CE9-B763-CF9422FE0956}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/18 11:45:28+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 15:46:57+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN136A"
    },
    "id": "daa23eca-68a2-4ce9-b763-cf9422fe0956",
    "images": [
      "images/artwork_674_01.jpg",
      "images/artwork_674_02.jpg"
    ],
    "primaryImage": "images/artwork_674_01.jpg"
  },
  {
    "arcgisGlobalId": "{DBA9233A-4287-43FA-A326-F57830D07238}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43838884400003,
    "longitude": 12.334882866000044,
    "properties": {
      "globalid": "{DBA9233A-4287-43FA-A326-F57830D07238}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:26:06+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:26:06+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Polo",
      "monument_code": "SP064C"
    },
    "id": "dba9233a-4287-43fa-a326-f57830d07238",
    "images": [
      "images/artwork_675_01.jpg"
    ],
    "primaryImage": "images/artwork_675_01.jpg"
  },
  {
    "arcgisGlobalId": "{DC036B98-2A63-48CD-9363-4141A6A19E5C}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43438956800003,
    "longitude": 12.335191765000047,
    "properties": {
      "globalid": "{DC036B98-2A63-48CD-9363-4141A6A19E5C}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/02 17:33:15+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/02 17:33:15+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM096A"
    },
    "id": "dc036b98-2a63-48cd-9363-4141a6a19e5c",
    "images": [
      "images/artwork_676_01.jpg"
    ],
    "primaryImage": "images/artwork_676_01.jpg"
  },
  {
    "arcgisGlobalId": "{DC210954-2193-4979-8E62-5E6198808B4A}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43080314000008,
    "longitude": 12.333701924000025,
    "properties": {
      "globalid": "{DC210954-2193-4979-8E62-5E6198808B4A}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:32:34+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:32:34+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD019"
    },
    "id": "dc210954-2193-4979-8e62-5e6198808b4a",
    "images": [
      "images/artwork_677_01.jpg"
    ],
    "primaryImage": "images/artwork_677_01.jpg"
  },
  {
    "arcgisGlobalId": "{DC889A1F-1F87-49AE-8C3A-E2FB3C3F9CD6}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43643598600005,
    "longitude": 12.334971422000024,
    "properties": {
      "globalid": "{DC889A1F-1F87-49AE-8C3A-E2FB3C3F9CD6}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/02 14:56:33+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/02 14:56:33+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM308"
    },
    "id": "dc889a1f-1f87-49ae-8c3a-e2fb3c3f9cd6",
    "images": [
      "images/artwork_678_01.jpg"
    ],
    "primaryImage": "images/artwork_678_01.jpg"
  },
  {
    "arcgisGlobalId": "{DCEB3C66-84A1-40A3-846A-4144B6686FB0}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43018859000006,
    "longitude": 12.358333250000044,
    "properties": {
      "globalid": "{DCEB3C66-84A1-40A3-846A-4144B6686FB0}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/11 13:41:51+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:52:50+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": null
    },
    "id": "dceb3c66-84a1-40a3-846a-4144b6686fb0",
    "images": [
      "images/artwork_679_01.jpg"
    ],
    "primaryImage": "images/artwork_679_01.jpg"
  },
  {
    "arcgisGlobalId": "{DCFC7FCC-0703-476B-AB25-2E7B51688C7B}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44502640800005,
    "longitude": 12.329888250000067,
    "properties": {
      "globalid": "{DCFC7FCC-0703-476B-AB25-2E7B51688C7B}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/18 11:45:22+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 12:51:52+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN138"
    },
    "id": "dcfc7fcc-0703-476b-ab25-2e7b51688c7b",
    "images": [
      "images/artwork_680_01.jpg"
    ],
    "primaryImage": "images/artwork_680_01.jpg"
  },
  {
    "arcgisGlobalId": "{DD0C8833-C020-4DFC-89F9-F5D834C1475F}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43775274400008,
    "longitude": 12.330301016000021,
    "properties": {
      "globalid": "{DD0C8833-C020-4DFC-89F9-F5D834C1475F}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/12 14:18:04+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 16:59:30+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": "SP245_1"
    },
    "id": "dd0c8833-c020-4dfc-89f9-f5d834c1475f",
    "images": [
      "images/artwork_681_01.jpg"
    ],
    "primaryImage": "images/artwork_681_01.jpg"
  },
  {
    "arcgisGlobalId": "{DE19B876-9D9A-481D-8CB0-5485C42D27B5}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43582255900003,
    "longitude": 12.326399453000022,
    "properties": {
      "globalid": "{DE19B876-9D9A-481D-8CB0-5485C42D27B5}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/12 14:17:23+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 20:00:38+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": null
    },
    "id": "de19b876-9d9a-481d-8cb0-5485c42d27b5",
    "images": [
      "images/artwork_682_01.jpg"
    ],
    "primaryImage": "images/artwork_682_01.jpg"
  },
  {
    "arcgisGlobalId": "{DEEA4852-2896-4A8C-AA2D-F4451BEE763A}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43679693400003,
    "longitude": 12.335580508000021,
    "properties": {
      "globalid": "{DEEA4852-2896-4A8C-AA2D-F4451BEE763A}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/02 14:56:19+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/02 14:56:19+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM333B"
    },
    "id": "deea4852-2896-4a8c-aa2d-f4451bee763a",
    "images": [
      "images/artwork_683_01.jpg"
    ],
    "primaryImage": "images/artwork_683_01.jpg"
  },
  {
    "arcgisGlobalId": "{DEFF7FB9-1E1D-4066-80ED-680E1234C168}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.446711073000074,
    "longitude": 12.324091472000077,
    "properties": {
      "globalid": "{DEFF7FB9-1E1D-4066-80ED-680E1234C168}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/01 15:17:37+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/01 15:17:37+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN150"
    },
    "id": "deff7fb9-1e1d-4066-80ed-680e1234c168",
    "images": [
      "images/artwork_684_01.jpg"
    ],
    "primaryImage": "images/artwork_684_01.jpg"
  },
  {
    "arcgisGlobalId": "{DF30C3CD-54D0-4CB6-8B6A-E689F46E6907}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43226372100003,
    "longitude": 12.329625989000021,
    "properties": {
      "globalid": "{DF30C3CD-54D0-4CB6-8B6A-E689F46E6907}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/02 17:33:23+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/02 17:33:23+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM160"
    },
    "id": "df30c3cd-54d0-4cb6-8b6a-e689f46e6907",
    "images": [
      "images/artwork_685_01.jpg"
    ],
    "primaryImage": "images/artwork_685_01.jpg"
  },
  {
    "arcgisGlobalId": "{DF54E74F-7007-461A-ACAF-E69AC4AFC6B7}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43578290000005,
    "longitude": 12.348780390000059,
    "properties": {
      "globalid": "{DF54E74F-7007-461A-ACAF-E69AC4AFC6B7}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 17:41:29+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 10:39:44+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS134"
    },
    "id": "df54e74f-7007-461a-acaf-e69ac4afc6b7",
    "images": [
      "images/artwork_686_01.jpg"
    ],
    "primaryImage": "images/artwork_686_01.jpg"
  },
  {
    "arcgisGlobalId": "{DFAFC05F-9F3E-4608-B38B-99ACE8EB1495}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43643723200006,
    "longitude": 12.342480748000071,
    "properties": {
      "globalid": "{DFAFC05F-9F3E-4608-B38B-99ACE8EB1495}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/20 15:00:52+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 14:37:36+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS286"
    },
    "id": "dfafc05f-9f3e-4608-b38b-99ace8eb1495",
    "images": [
      "images/artwork_687_01.jpg"
    ],
    "primaryImage": "images/artwork_687_01.jpg"
  },
  {
    "arcgisGlobalId": "{DFCB9299-A77C-4FED-844D-B4BC44F00702}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.26971647000005,
    "longitude": 12.299899840000023,
    "properties": {
      "globalid": "{DFCB9299-A77C-4FED-844D-B4BC44F00702}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 16:57:48+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 17:12:12+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Pellestrina",
      "monument_code": "LA157"
    },
    "id": "dfcb9299-a77c-4fed-844d-b4bc44f00702",
    "images": [
      "images/artwork_688_01.jpg"
    ],
    "primaryImage": "images/artwork_688_01.jpg"
  },
  {
    "arcgisGlobalId": "{DFF574A1-2C1F-48AE-BCFD-C491A310885D}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.433237818000066,
    "longitude": 12.353048483000066,
    "properties": {
      "globalid": "{DFF574A1-2C1F-48AE-BCFD-C491A310885D}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/02 17:25:13+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/02 17:25:13+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Castello",
      "monument_code": "CS094B"
    },
    "id": "dff574a1-2c1f-48ae-bcfd-c491a310885d",
    "images": [
      "images/artwork_689_01.jpg"
    ],
    "primaryImage": "images/artwork_689_01.jpg"
  },
  {
    "arcgisGlobalId": "{E029CF4E-4546-4E5F-9118-32F25FD16D47}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.42458546000006,
    "longitude": 12.322051560000034,
    "properties": {
      "globalid": "{E029CF4E-4546-4E5F-9118-32F25FD16D47}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/05 12:46:16+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:51:14+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Guidecca",
      "monument_code": null
    },
    "id": "e029cf4e-4546-4e5f-9118-32f25fd16d47",
    "images": [
      "images/artwork_690_01.jpg",
      "images/artwork_690_02.jpg"
    ],
    "primaryImage": "images/artwork_690_01.jpg"
  },
  {
    "arcgisGlobalId": "{E03437B0-4C76-4B4E-9863-4DE967BB8E65}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.424532430000056,
    "longitude": 12.328071730000033,
    "properties": {
      "globalid": "{E03437B0-4C76-4B4E-9863-4DE967BB8E65}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/05 12:46:06+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:47:27+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Guidecca",
      "monument_code": null
    },
    "id": "e03437b0-4c76-4b4e-9863-4de967bb8e65",
    "images": [
      "images/artwork_691_01.jpg"
    ],
    "primaryImage": "images/artwork_691_01.jpg"
  },
  {
    "arcgisGlobalId": "{E0C11906-6E3B-4E9F-8A85-91C32D604049}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43261386900008,
    "longitude": 12.349918513000034,
    "properties": {
      "globalid": "{E0C11906-6E3B-4E9F-8A85-91C32D604049}",
      "what_type_of_artwork_are_you_lo": "Monuments",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/02 17:25:08+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/02 18:28:44+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS2148A"
    },
    "id": "e0c11906-6e3b-4e9f-8a85-91c32d604049",
    "images": [
      "images/artwork_692_01.jpg",
      "images/artwork_692_02.jpg"
    ],
    "primaryImage": "images/artwork_692_01.jpg"
  },
  {
    "arcgisGlobalId": "{E0DD57CF-C215-41CF-8196-C7083EC82709}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.452938334000066,
    "longitude": 12.351267224000026,
    "properties": {
      "globalid": "{E0DD57CF-C215-41CF-8196-C7083EC82709}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/03 17:22:44+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:23:46+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Murano",
      "monument_code": null
    },
    "id": "e0dd57cf-c215-41cf-8196-c7083ec82709",
    "images": [
      "images/artwork_693_01.jpg"
    ],
    "primaryImage": "images/artwork_693_01.jpg"
  },
  {
    "arcgisGlobalId": "{E0E435D3-F80A-4188-B199-066D71DD692E}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.441354266000076,
    "longitude": 12.335295924000036,
    "properties": {
      "globalid": "{E0E435D3-F80A-4188-B199-066D71DD692E}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:45:35+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 15:28:25+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN262"
    },
    "id": "e0e435d3-f80a-4188-b199-066d71dd692e",
    "images": [
      "images/artwork_694_01.jpg"
    ],
    "primaryImage": "images/artwork_694_01.jpg"
  },
  {
    "arcgisGlobalId": "{E15F389C-7BA1-4CA6-B3B9-871FE0543856}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43098013900004,
    "longitude": 12.326621414000044,
    "properties": {
      "globalid": "{E15F389C-7BA1-4CA6-B3B9-871FE0543856}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": "Tons of patere on building too",
      "_3d_model_captured": "No",
      "CreationDate": "2026/10/27 16:52:40+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 11:55:00+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD117"
    },
    "id": "e15f389c-7ba1-4ca6-b3b9-871fe0543856",
    "images": [
      "images/artwork_695_01.jpg"
    ],
    "primaryImage": "images/artwork_695_01.jpg"
  },
  {
    "arcgisGlobalId": "{E1B4C38F-902A-4ED4-A0A1-2BA08E994C21}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43516829300006,
    "longitude": 12.326121569000065,
    "properties": {
      "globalid": "{E1B4C38F-902A-4ED4-A0A1-2BA08E994C21}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/12 14:17:14+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 20:00:24+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": null
    },
    "id": "e1b4c38f-902a-4ed4-a0a1-2ba08e994c21",
    "images": [
      "images/artwork_696_01.jpg",
      "images/artwork_696_02.jpg"
    ],
    "primaryImage": "images/artwork_696_01.jpg"
  },
  {
    "arcgisGlobalId": "{E23F47B8-0D74-4436-A175-CAC83A404C88}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44258104000005,
    "longitude": 12.337316590000057,
    "properties": {
      "globalid": "{E23F47B8-0D74-4436-A175-CAC83A404C88}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:45:56+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 14:14:44+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN310"
    },
    "id": "e23f47b8-0d74-4436-a175-cac83a404c88",
    "images": [
      "images/artwork_697_01.jpg"
    ],
    "primaryImage": "images/artwork_697_01.jpg"
  },
  {
    "arcgisGlobalId": "{E2DA70B5-85BE-4332-A244-9FC1E72AE047}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43238678100005,
    "longitude": 12.33474246700007,
    "properties": {
      "globalid": "{E2DA70B5-85BE-4332-A244-9FC1E72AE047}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/02 17:33:20+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/02 17:33:20+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM119"
    },
    "id": "e2da70b5-85be-4332-a244-9fc1e72ae047",
    "images": [
      "images/artwork_698_01.jpg"
    ],
    "primaryImage": "images/artwork_698_01.jpg"
  },
  {
    "arcgisGlobalId": "{E2F8E522-F881-497C-B369-429CF089B34F}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43248117600007,
    "longitude": 12.315625904000058,
    "properties": {
      "globalid": "{E2F8E522-F881-497C-B369-429CF089B34F}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:34:00+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:34:00+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD191"
    },
    "id": "e2f8e522-f881-497c-b369-429cf089b34f",
    "images": [
      "images/artwork_699_01.jpg"
    ],
    "primaryImage": "images/artwork_699_01.jpg"
  },
  {
    "arcgisGlobalId": "{E30D9949-9CA7-4CBE-BF82-E522B3482991}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.436186433000046,
    "longitude": 12.33562967100005,
    "properties": {
      "globalid": "{E30D9949-9CA7-4CBE-BF82-E522B3482991}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/02 17:33:04+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/02 17:33:04+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM325"
    },
    "id": "e30d9949-9ca7-4cbe-bf82-e522b3482991",
    "images": [
      "images/artwork_700_01.jpg"
    ],
    "primaryImage": "images/artwork_700_01.jpg"
  },
  {
    "arcgisGlobalId": "{E458CD3D-D6B8-4486-B134-050193FD81BA}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43261097700008,
    "longitude": 12.350025885000036,
    "properties": {
      "globalid": "{E458CD3D-D6B8-4486-B134-050193FD81BA}",
      "what_type_of_artwork_are_you_lo": "Monuments",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/02 17:04:03+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/02 18:29:49+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS2148B"
    },
    "id": "e458cd3d-d6b8-4486-b134-050193fd81ba",
    "images": [
      "images/artwork_701_01.jpg",
      "images/artwork_701_02.jpg"
    ],
    "primaryImage": "images/artwork_701_01.jpg"
  },
  {
    "arcgisGlobalId": "{E463F7A5-8F52-4100-9FAD-0BDCF2A64E1F}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43830441000006,
    "longitude": 12.33091268000004,
    "properties": {
      "globalid": "{E463F7A5-8F52-4100-9FAD-0BDCF2A64E1F}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/11 13:42:48+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 20:03:11+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": null
    },
    "id": "e463f7a5-8f52-4100-9fad-0bdcf2a64e1f",
    "images": [
      "images/artwork_702_01.jpg"
    ],
    "primaryImage": "images/artwork_702_01.jpg"
  },
  {
    "arcgisGlobalId": "{E591556E-F62D-4407-BFE4-D4D6CA7A75D3}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.437790774000064,
    "longitude": 12.336552493000056,
    "properties": {
      "globalid": "{E591556E-F62D-4407-BFE4-D4D6CA7A75D3}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 22:10:24+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 14:18:45+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM360A"
    },
    "id": "e591556e-f62d-4407-bfe4-d4d6ca7a75d3",
    "images": [
      "images/artwork_703_01.jpg"
    ],
    "primaryImage": "images/artwork_703_01.jpg"
  },
  {
    "arcgisGlobalId": "{E615A8CC-686F-41FC-9F03-D9503789DA96}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43486463800008,
    "longitude": 12.338867977000064,
    "properties": {
      "globalid": "{E615A8CC-686F-41FC-9F03-D9503789DA96}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 22:09:57+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:41:44+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": null
    },
    "id": "e615a8cc-686f-41fc-9f03-d9503789da96",
    "images": [
      "images/artwork_704_01.jpg"
    ],
    "primaryImage": "images/artwork_704_01.jpg"
  },
  {
    "arcgisGlobalId": "{E7066C55-BE39-40E1-BB26-2639BDFF9457}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44414143300003,
    "longitude": 12.334191740000051,
    "properties": {
      "globalid": "{E7066C55-BE39-40E1-BB26-2639BDFF9457}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/20 13:00:29+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 13:34:12+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN195A"
    },
    "id": "e7066c55-be39-40e1-bb26-2639bdff9457",
    "images": [
      "images/artwork_705_01.jpg"
    ],
    "primaryImage": "images/artwork_705_01.jpg"
  },
  {
    "arcgisGlobalId": "{E7310A83-B24C-47F4-97C4-6D186345842D}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.435408808000034,
    "longitude": 12.345049697000036,
    "properties": {
      "globalid": "{E7310A83-B24C-47F4-97C4-6D186345842D}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/20 15:00:27+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 10:45:13+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS202"
    },
    "id": "e7310a83-b24c-47f4-97c4-6d186345842d",
    "images": [
      "images/artwork_706_01.jpg"
    ],
    "primaryImage": "images/artwork_706_01.jpg"
  },
  {
    "arcgisGlobalId": "{E7B521A9-7652-456D-8BF6-FBE13671276C}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.436217302000045,
    "longitude": 12.334544438000023,
    "properties": {
      "globalid": "{E7B521A9-7652-456D-8BF6-FBE13671276C}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": "2 sides of wall",
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 22:10:51+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:49:01+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": null
    },
    "id": "e7b521a9-7652-456d-8bf6-fbe13671276c",
    "images": [
      "images/artwork_707_01.jpg"
    ],
    "primaryImage": "images/artwork_707_01.jpg"
  },
  {
    "arcgisGlobalId": "{E7F4D5F4-72C5-4670-B81C-80DEDF1E11CB}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43461123600008,
    "longitude": 12.332420570000068,
    "properties": {
      "globalid": "{E7F4D5F4-72C5-4670-B81C-80DEDF1E11CB}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/02 17:33:37+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/02 17:33:37+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM236"
    },
    "id": "e7f4d5f4-72c5-4670-b81c-80dedf1e11cb",
    "images": [
      "images/artwork_708_01.jpg"
    ],
    "primaryImage": "images/artwork_708_01.jpg"
  },
  {
    "arcgisGlobalId": "{E84CF11E-2324-4BA4-BC7D-855F15CF83F5}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43141471200005,
    "longitude": 12.328268141000024,
    "properties": {
      "globalid": "{E84CF11E-2324-4BA4-BC7D-855F15CF83F5}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:33:14+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:33:14+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD108A"
    },
    "id": "e84cf11e-2324-4ba4-bc7d-855f15cf83f5",
    "images": [
      "images/artwork_709_01.jpg"
    ],
    "primaryImage": "images/artwork_709_01.jpg"
  },
  {
    "arcgisGlobalId": "{E8BF95E6-8516-4C9F-9C47-3EFDE8D48CA1}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43478826100005,
    "longitude": 12.348801540000068,
    "properties": {
      "globalid": "{E8BF95E6-8516-4C9F-9C47-3EFDE8D48CA1}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/02 17:24:51+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/02 17:24:51+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Castello",
      "monument_code": "CS126A"
    },
    "id": "e8bf95e6-8516-4c9f-9c47-3efde8d48ca1",
    "images": [
      "images/artwork_710_01.jpg"
    ],
    "primaryImage": "images/artwork_710_01.jpg"
  },
  {
    "arcgisGlobalId": "{E8C25229-B5C2-45F9-91ED-DAEAE7E8B74D}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.42941611500004,
    "longitude": 12.355909027000052,
    "properties": {
      "globalid": "{E8C25229-B5C2-45F9-91ED-DAEAE7E8B74D}",
      "what_type_of_artwork_are_you_lo": "Monuments",
      "artist": null,
      "artworks_date": null,
      "general_notes": "Richard Wagner ",
      "_3d_model_captured": "Yes",
      "CreationDate": "2026/11/18 13:49:46+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/24 10:42:01+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS_PUB_O"
    },
    "id": "e8c25229-b5c2-45f9-91ed-daeae7e8b74d",
    "images": [
      "images/artwork_711_01.jpg"
    ],
    "primaryImage": "images/artwork_711_01.jpg"
  },
  {
    "arcgisGlobalId": "{E9894456-29C3-47AF-943E-374EC384F456}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.429438176000076,
    "longitude": 12.326626210000029,
    "properties": {
      "globalid": "{E9894456-29C3-47AF-943E-374EC384F456}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:32:18+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:32:18+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD098"
    },
    "id": "e9894456-29c3-47af-943e-374ec384f456",
    "images": [
      "images/artwork_712_01.jpg"
    ],
    "primaryImage": "images/artwork_712_01.jpg"
  },
  {
    "arcgisGlobalId": "{E98BB032-41D4-43F8-9208-693C3FD70C16}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.438307800000075,
    "longitude": 12.335041740000065,
    "properties": {
      "globalid": "{E98BB032-41D4-43F8-9208-693C3FD70C16}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/11 13:42:24+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:55:24+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": null
    },
    "id": "e98bb032-41d4-43f8-9208-693c3fd70c16",
    "images": [
      "images/artwork_713_01.jpg"
    ],
    "primaryImage": "images/artwork_713_01.jpg"
  },
  {
    "arcgisGlobalId": "{E9B1B2E3-CA0F-42E3-8B03-2A7D6FA175F7}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.441857654000046,
    "longitude": 12.333043055000076,
    "properties": {
      "globalid": "{E9B1B2E3-CA0F-42E3-8B03-2A7D6FA175F7}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:45:53+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/23 17:45:53+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Cannaregio",
      "monument_code": null
    },
    "id": "e9b1b2e3-ca0f-42e3-8b03-2a7d6fa175f7",
    "images": [
      "images/artwork_714_01.jpg"
    ],
    "primaryImage": "images/artwork_714_01.jpg"
  },
  {
    "arcgisGlobalId": "{E9F761C2-6E56-481C-90A2-3A6C55D366D2}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.432533730000046,
    "longitude": 12.349959980000051,
    "properties": {
      "globalid": "{E9F761C2-6E56-481C-90A2-3A6C55D366D2}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 17:40:34+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/18 17:40:34+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Castello",
      "monument_code": null
    },
    "id": "e9f761c2-6e56-481c-90a2-3a6c55d366d2",
    "images": [
      "images/artwork_715_01.jpg"
    ],
    "primaryImage": "images/artwork_715_01.jpg"
  },
  {
    "arcgisGlobalId": "{EA290E17-78C1-452B-859D-80DF3908E89C}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43637671500005,
    "longitude": 12.325763898000048,
    "properties": {
      "globalid": "{EA290E17-78C1-452B-859D-80DF3908E89C}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/11 13:00:35+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:58:25+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": null
    },
    "id": "ea290e17-78c1-452b-859d-80df3908e89c",
    "images": [
      "images/artwork_716_01.jpg"
    ],
    "primaryImage": "images/artwork_716_01.jpg"
  },
  {
    "arcgisGlobalId": "{EA4F24F6-EBC4-493A-91CD-C38072F2535F}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44002240700007,
    "longitude": 12.33672582500003,
    "properties": {
      "globalid": "{EA4F24F6-EBC4-493A-91CD-C38072F2535F}",
      "what_type_of_artwork_are_you_lo": "Monuments",
      "artist": null,
      "artworks_date": null,
      "general_notes": "Engraved headstone",
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/25 16:51:37+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/27 15:49:49+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN5591"
    },
    "id": "ea4f24f6-ebc4-493a-91cd-c38072f2535f",
    "images": [
      "images/artwork_717_01.jpg"
    ],
    "primaryImage": "images/artwork_717_01.jpg"
  },
  {
    "arcgisGlobalId": "{EAF14885-3F2C-45A8-B4A5-0417945D212F}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43832659800006,
    "longitude": 12.323126560000048,
    "properties": {
      "globalid": "{EAF14885-3F2C-45A8-B4A5-0417945D212F}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/29 15:35:39+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 15:35:39+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Santa Croce",
      "monument_code": "SC056B"
    },
    "id": "eaf14885-3f2c-45a8-b4a5-0417945d212f",
    "images": [
      "images/artwork_718_01.jpg"
    ],
    "primaryImage": "images/artwork_718_01.jpg"
  },
  {
    "arcgisGlobalId": "{EB0B65AB-9439-41C1-8CB1-E097519976A6}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43621645300004,
    "longitude": 12.328187004000029,
    "properties": {
      "globalid": "{EB0B65AB-9439-41C1-8CB1-E097519976A6}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:25:43+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:25:43+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Polo",
      "monument_code": "SP312"
    },
    "id": "eb0b65ab-9439-41c1-8cb1-e097519976a6",
    "images": [
      "images/artwork_719_01.jpg"
    ],
    "primaryImage": "images/artwork_719_01.jpg"
  },
  {
    "arcgisGlobalId": "{EB0D8261-16AA-4D02-AB59-EDDF84F738ED}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.436990724000054,
    "longitude": 12.336226271000044,
    "properties": {
      "globalid": "{EB0D8261-16AA-4D02-AB59-EDDF84F738ED}",
      "what_type_of_artwork_are_you_lo": "Monuments",
      "artist": null,
      "artworks_date": null,
      "general_notes": "Pillar with decorative artwork",
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/25 16:51:36+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/27 15:56:23+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM4800"
    },
    "id": "eb0d8261-16aa-4d02-ab59-eddf84f738ed",
    "images": [
      "images/artwork_720_01.jpg",
      "images/artwork_720_02.jpg",
      "images/artwork_720_03.jpg",
      "images/artwork_720_04.jpg"
    ],
    "primaryImage": "images/artwork_720_01.jpg"
  },
  {
    "arcgisGlobalId": "{EB8FB2FA-8E75-484E-A089-A7BB11AE7FC4}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43451959300006,
    "longitude": 12.345802200000037,
    "properties": {
      "globalid": "{EB8FB2FA-8E75-484E-A089-A7BB11AE7FC4}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/02 17:25:01+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/02 17:25:01+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Castello",
      "monument_code": "CS232B"
    },
    "id": "eb8fb2fa-8e75-484e-a089-a7bb11ae7fc4",
    "images": [
      "images/artwork_721_01.jpg"
    ],
    "primaryImage": "images/artwork_721_01.jpg"
  },
  {
    "arcgisGlobalId": "{EBF7DD09-458A-40DE-9712-42E01B13EB93}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.437040197000044,
    "longitude": 12.341366587000039,
    "properties": {
      "globalid": "{EBF7DD09-458A-40DE-9712-42E01B13EB93}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/20 12:14:13+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 11:07:52+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS308"
    },
    "id": "ebf7dd09-458a-40de-9712-42e01b13eb93",
    "images": [
      "images/artwork_722_01.jpg"
    ],
    "primaryImage": "images/artwork_722_01.jpg"
  },
  {
    "arcgisGlobalId": "{EC39C4EF-2D62-4374-A622-68C5483B21A9}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43211345700007,
    "longitude": 12.321109961000047,
    "properties": {
      "globalid": "{EC39C4EF-2D62-4374-A622-68C5483B21A9}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:33:46+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:33:46+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD176"
    },
    "id": "ec39c4ef-2d62-4374-a622-68c5483b21a9",
    "images": [
      "images/artwork_723_01.jpg"
    ],
    "primaryImage": "images/artwork_723_01.jpg"
  },
  {
    "arcgisGlobalId": "{ECF36F06-0BE4-4741-AD34-1CC56BBD40A8}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.432565010000076,
    "longitude": 12.349959880000029,
    "properties": {
      "globalid": "{ECF36F06-0BE4-4741-AD34-1CC56BBD40A8}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 17:40:38+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 09:51:46+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS106B"
    },
    "id": "ecf36f06-0be4-4741-ad34-1cc56bbd40a8",
    "images": [
      "images/artwork_724_01.jpg"
    ],
    "primaryImage": "images/artwork_724_01.jpg"
  },
  {
    "arcgisGlobalId": "{ED7FB2A2-9491-4E18-8659-4EF4617CC788}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43876852000005,
    "longitude": 12.334407770000041,
    "properties": {
      "globalid": "{ED7FB2A2-9491-4E18-8659-4EF4617CC788}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/11 13:42:36+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 14:17:19+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": "SP043"
    },
    "id": "ed7fb2a2-9491-4e18-8659-4ef4617cc788",
    "images": [
      "images/artwork_725_01.jpg"
    ],
    "primaryImage": "images/artwork_725_01.jpg"
  },
  {
    "arcgisGlobalId": "{EDDB028F-953C-4308-B21B-A1A065C1E4A6}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.42507530000006,
    "longitude": 12.324938230000043,
    "properties": {
      "globalid": "{EDDB028F-953C-4308-B21B-A1A065C1E4A6}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/05 12:46:10+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:47:56+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Guidecca",
      "monument_code": null
    },
    "id": "eddb028f-953c-4308-b21b-a1a065c1e4a6",
    "images": [
      "images/artwork_726_01.jpg"
    ],
    "primaryImage": "images/artwork_726_01.jpg"
  },
  {
    "arcgisGlobalId": "{EE985885-BB30-4922-B7B7-F3CA16E9AA42}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43911124400006,
    "longitude": 12.334386554000048,
    "properties": {
      "globalid": "{EE985885-BB30-4922-B7B7-F3CA16E9AA42}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": "Obscured by shop",
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:26:47+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:26:47+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Polo",
      "monument_code": "SP036"
    },
    "id": "ee985885-bb30-4922-b7b7-f3ca16e9aa42",
    "images": [
      "images/artwork_727_01.jpg"
    ],
    "primaryImage": "images/artwork_727_01.jpg"
  },
  {
    "arcgisGlobalId": "{EF32AB59-D3B2-48F2-BEF0-165C3AA711DF}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43798387600003,
    "longitude": 12.344178579000072,
    "properties": {
      "globalid": "{EF32AB59-D3B2-48F2-BEF0-165C3AA711DF}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/20 14:59:41+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 10:48:40+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS383"
    },
    "id": "ef32ab59-d3b2-48f2-bef0-165c3aa711df",
    "images": [
      "images/artwork_728_01.jpg"
    ],
    "primaryImage": "images/artwork_728_01.jpg"
  },
  {
    "arcgisGlobalId": "{EF52C886-994E-45B6-8FF3-37B83BB2781A}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43711661100008,
    "longitude": 12.330008449000047,
    "properties": {
      "globalid": "{EF52C886-994E-45B6-8FF3-37B83BB2781A}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:25:59+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:25:59+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Polo",
      "monument_code": "SP231B"
    },
    "id": "ef52c886-994e-45b6-8ff3-37b83bb2781a",
    "images": [
      "images/artwork_729_01.jpg"
    ],
    "primaryImage": "images/artwork_729_01.jpg"
  },
  {
    "arcgisGlobalId": "{EF60A52F-EBB0-45F6-A714-08D801449F9E}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43605912500004,
    "longitude": 12.324048020000077,
    "properties": {
      "globalid": "{EF60A52F-EBB0-45F6-A714-08D801449F9E}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:26:56+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:26:56+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Santa Croce",
      "monument_code": "SC002_1"
    },
    "id": "ef60a52f-ebb0-45f6-a714-08d801449f9e",
    "images": [
      "images/artwork_730_01.jpg"
    ],
    "primaryImage": "images/artwork_730_01.jpg"
  },
  {
    "arcgisGlobalId": "{EFD9FE97-5D94-4724-B6C7-E5E70247E990}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.45247826600007,
    "longitude": 12.350883277000037,
    "properties": {
      "globalid": "{EFD9FE97-5D94-4724-B6C7-E5E70247E990}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/03 17:22:48+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:24:40+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Murano",
      "monument_code": null
    },
    "id": "efd9fe97-5d94-4724-b6c7-e5e70247e990",
    "images": [
      "images/artwork_731_01.jpg"
    ],
    "primaryImage": "images/artwork_731_01.jpg"
  },
  {
    "arcgisGlobalId": "{F00A61BF-BAFA-42C2-BE09-D22DE1D86B77}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.484393811000075,
    "longitude": 12.419210250000049,
    "properties": {
      "globalid": "{F00A61BF-BAFA-42C2-BE09-D22DE1D86B77}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/17 18:57:41+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:35:17+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Burano",
      "monument_code": null
    },
    "id": "f00a61bf-bafa-42c2-be09-d22de1d86b77",
    "images": [
      "images/artwork_732_01.jpg"
    ],
    "primaryImage": "images/artwork_732_01.jpg"
  },
  {
    "arcgisGlobalId": "{F0C47E2D-9527-4810-A75B-5A1C369F60E3}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43778124600004,
    "longitude": 12.335953816000028,
    "properties": {
      "globalid": "{F0C47E2D-9527-4810-A75B-5A1C369F60E3}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": "across a canal",
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 22:10:31+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:42:56+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": null
    },
    "id": "f0c47e2d-9527-4810-a75b-5a1c369f60e3",
    "images": [
      "images/artwork_733_01.jpg"
    ],
    "primaryImage": "images/artwork_733_01.jpg"
  },
  {
    "arcgisGlobalId": "{F0D80CF8-D1A4-413B-8E91-66290DD78A57}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43914225000003,
    "longitude": 12.339868246000037,
    "properties": {
      "globalid": "{F0D80CF8-D1A4-413B-8E91-66290DD78A57}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/20 14:34:38+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 15:20:23+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN452"
    },
    "id": "f0d80cf8-d1a4-413b-8e91-66290dd78a57",
    "images": [
      "images/artwork_734_01.jpg"
    ],
    "primaryImage": "images/artwork_734_01.jpg"
  },
  {
    "arcgisGlobalId": "{F1DB57D7-3D19-4FA1-A34A-DA7F905BC755}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43338735100008,
    "longitude": 12.32694983500005,
    "properties": {
      "globalid": "{F1DB57D7-3D19-4FA1-A34A-DA7F905BC755}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:34:36+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:34:36+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD291"
    },
    "id": "f1db57d7-3d19-4fa1-a34a-da7f905bc755",
    "images": [
      "images/artwork_735_01.jpg"
    ],
    "primaryImage": "images/artwork_735_01.jpg"
  },
  {
    "arcgisGlobalId": "{F204D0B0-AEC8-4BBA-AB06-50F6227418E3}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.48436155100006,
    "longitude": 12.418726310000068,
    "properties": {
      "globalid": "{F204D0B0-AEC8-4BBA-AB06-50F6227418E3}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/17 19:16:16+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 19:42:25+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Burano",
      "monument_code": "LA59"
    },
    "id": "f204d0b0-aec8-4bba-ab06-50f6227418e3",
    "images": [
      "images/artwork_736_01.jpg"
    ],
    "primaryImage": "images/artwork_736_01.jpg"
  },
  {
    "arcgisGlobalId": "{F207FE91-896C-4FB8-846E-EFFCFA6AFCA0}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43664024100008,
    "longitude": 12.329658576000043,
    "properties": {
      "globalid": "{F207FE91-896C-4FB8-846E-EFFCFA6AFCA0}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/11 13:02:39+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:51:05+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": null
    },
    "id": "f207fe91-896c-4fb8-846e-effcfa6afca0",
    "images": [
      "images/artwork_737_01.jpg",
      "images/artwork_737_02.jpg"
    ],
    "primaryImage": "images/artwork_737_01.jpg"
  },
  {
    "arcgisGlobalId": "{F238244F-56D8-4251-AC55-623CEDA846FB}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43837956600004,
    "longitude": 12.334775947000026,
    "properties": {
      "globalid": "{F238244F-56D8-4251-AC55-623CEDA846FB}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/29 13:33:37+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 13:33:37+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Polo",
      "monument_code": "SP063"
    },
    "id": "f238244f-56d8-4251-ac55-623ceda846fb",
    "images": [
      "images/artwork_738_01.jpg"
    ],
    "primaryImage": "images/artwork_738_01.jpg"
  },
  {
    "arcgisGlobalId": "{F2D1315C-CF0B-4363-83DD-971047F3833C}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.432404080000026,
    "longitude": 12.354014680000034,
    "properties": {
      "globalid": "{F2D1315C-CF0B-4363-83DD-971047F3833C}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/18 17:40:21+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 09:46:54+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS071"
    },
    "id": "f2d1315c-cf0b-4363-83dd-971047f3833c",
    "images": [
      "images/artwork_739_01.jpg"
    ],
    "primaryImage": "images/artwork_739_01.jpg"
  },
  {
    "arcgisGlobalId": "{F2E12746-78D0-4108-99E4-B1C44DEAE455}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43837217300006,
    "longitude": 12.32502669300004,
    "properties": {
      "globalid": "{F2E12746-78D0-4108-99E4-B1C44DEAE455}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:26:48+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 21:26:02+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": "SP276"
    },
    "id": "f2e12746-78d0-4108-99e4-b1c44deae455",
    "images": [
      "images/artwork_740_01.jpg"
    ],
    "primaryImage": "images/artwork_740_01.jpg"
  },
  {
    "arcgisGlobalId": "{F39F322A-B37D-4CE1-89BD-D1208A05D074}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43938584000006,
    "longitude": 12.34147637500007,
    "properties": {
      "globalid": "{F39F322A-B37D-4CE1-89BD-D1208A05D074}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/01 15:15:51+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/01 15:15:51+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CS407"
    },
    "id": "f39f322a-b37d-4ce1-89bd-d1208a05d074",
    "images": [
      "images/artwork_741_01.jpg"
    ],
    "primaryImage": "images/artwork_741_01.jpg"
  },
  {
    "arcgisGlobalId": "{F3C1C1E8-A26E-4883-8FB0-1DBF71C7CDC4}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43875696900005,
    "longitude": 12.335044903000039,
    "properties": {
      "globalid": "{F3C1C1E8-A26E-4883-8FB0-1DBF71C7CDC4}",
      "what_type_of_artwork_are_you_lo": "Monuments",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/25 16:51:39+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/27 15:42:18+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": "SP101"
    },
    "id": "f3c1c1e8-a26e-4883-8fb0-1dbf71c7cdc4",
    "images": [
      "images/artwork_742_01.jpg",
      "images/artwork_742_02.jpg"
    ],
    "primaryImage": "images/artwork_742_01.jpg"
  },
  {
    "arcgisGlobalId": "{F46449D5-B3A8-49D4-A7D4-4EA8E766AA66}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43237035000004,
    "longitude": 12.33350949000004,
    "properties": {
      "globalid": "{F46449D5-B3A8-49D4-A7D4-4EA8E766AA66}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 15:23:35+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:38:59+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": null
    },
    "id": "f46449d5-b3a8-49d4-a7d4-4ea8e766aa66",
    "images": [
      "images/artwork_743_01.jpg"
    ],
    "primaryImage": "images/artwork_743_01.jpg"
  },
  {
    "arcgisGlobalId": "{F46A9E8D-31C6-4B73-839D-A80D1F63674A}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44043080000006,
    "longitude": 12.331477520000021,
    "properties": {
      "globalid": "{F46A9E8D-31C6-4B73-839D-A80D1F63674A}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/11 13:42:44+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 15:36:38+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Santa Croce",
      "monument_code": "SC203"
    },
    "id": "f46a9e8d-31c6-4b73-839d-a80d1f63674a",
    "images": [
      "images/artwork_744_01.jpg"
    ],
    "primaryImage": "images/artwork_744_01.jpg"
  },
  {
    "arcgisGlobalId": "{F4C85C5F-A049-4C34-A5E8-AF64640C00BB}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43218877000004,
    "longitude": 12.35217958000004,
    "properties": {
      "globalid": "{F4C85C5F-A049-4C34-A5E8-AF64640C00BB}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 17:40:18+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 09:48:15+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS075"
    },
    "id": "f4c85c5f-a049-4c34-a5e8-af64640c00bb",
    "images": [
      "images/artwork_745_01.jpg"
    ],
    "primaryImage": "images/artwork_745_01.jpg"
  },
  {
    "arcgisGlobalId": "{F5200E96-AD9C-4A7C-938C-1853B6F97D36}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44370625000005,
    "longitude": 12.335054790000072,
    "properties": {
      "globalid": "{F5200E96-AD9C-4A7C-938C-1853B6F97D36}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:45:51+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 13:37:50+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN190"
    },
    "id": "f5200e96-ad9c-4a7c-938c-1853b6f97d36",
    "images": [
      "images/artwork_746_01.jpg"
    ],
    "primaryImage": "images/artwork_746_01.jpg"
  },
  {
    "arcgisGlobalId": "{F5344966-7069-4BED-92C4-90CEAF21BCC5}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43980097300005,
    "longitude": 12.330350313000054,
    "properties": {
      "globalid": "{F5344966-7069-4BED-92C4-90CEAF21BCC5}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:27:02+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:27:02+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Santa Croce",
      "monument_code": "SC190A"
    },
    "id": "f5344966-7069-4bed-92c4-90ceaf21bcc5",
    "images": [
      "images/artwork_747_01.jpg"
    ],
    "primaryImage": "images/artwork_747_01.jpg"
  },
  {
    "arcgisGlobalId": "{F536709D-7B6B-4244-841D-EC1B0FDAE69D}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.42679344000004,
    "longitude": 12.313330330000042,
    "properties": {
      "globalid": "{F536709D-7B6B-4244-841D-EC1B0FDAE69D}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/05 12:46:17+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:51:16+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Guidecca",
      "monument_code": null
    },
    "id": "f536709d-7b6b-4244-841d-ec1b0fdae69d",
    "images": [
      "images/artwork_748_01.jpg"
    ],
    "primaryImage": "images/artwork_748_01.jpg"
  },
  {
    "arcgisGlobalId": "{F59CF3EE-69A3-4DFE-9DBC-3A67BF435AC2}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43527276900005,
    "longitude": 12.327951591000044,
    "properties": {
      "globalid": "{F59CF3EE-69A3-4DFE-9DBC-3A67BF435AC2}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": "multiple along wall across the canal",
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/12 14:17:16+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 20:00:28+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": null
    },
    "id": "f59cf3ee-69a3-4dfe-9dbc-3a67bf435ac2",
    "images": [
      "images/artwork_749_01.jpg"
    ],
    "primaryImage": "images/artwork_749_01.jpg"
  },
  {
    "arcgisGlobalId": "{F6485C50-C231-4068-827A-E215675A34BA}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44067800000005,
    "longitude": 12.322492530000034,
    "properties": {
      "globalid": "{F6485C50-C231-4068-827A-E215675A34BA}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/02 16:14:57+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/02 16:14:57+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Santa Croce",
      "monument_code": "SC066"
    },
    "id": "f6485c50-c231-4068-827a-e215675a34ba",
    "images": [
      "images/artwork_750_01.jpg"
    ],
    "primaryImage": "images/artwork_750_01.jpg"
  },
  {
    "arcgisGlobalId": "{F68C03AE-AE30-43AD-8D11-9F9091ECD010}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43760240100005,
    "longitude": 12.34091762600002,
    "properties": {
      "globalid": "{F68C03AE-AE30-43AD-8D11-9F9091ECD010}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/20 12:14:14+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 11:08:36+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS347A"
    },
    "id": "f68c03ae-ae30-43ad-8d11-9f9091ecd010",
    "images": [
      "images/artwork_751_01.jpg"
    ],
    "primaryImage": "images/artwork_751_01.jpg"
  },
  {
    "arcgisGlobalId": "{F6BCD287-4322-4350-90FD-F004C9CDD374}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44763453300004,
    "longitude": 12.327089725000064,
    "properties": {
      "globalid": "{F6BCD287-4322-4350-90FD-F004C9CDD374}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/18 11:04:49+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 15:40:29+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN158"
    },
    "id": "f6bcd287-4322-4350-90fd-f004c9cdd374",
    "images": [
      "images/artwork_752_01.jpg"
    ],
    "primaryImage": "images/artwork_752_01.jpg"
  },
  {
    "arcgisGlobalId": "{F6C18255-ECC1-437E-AF25-41246B9EDDE1}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43825442900004,
    "longitude": 12.331898678000073,
    "properties": {
      "globalid": "{F6C18255-ECC1-437E-AF25-41246B9EDDE1}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:26:01+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:26:01+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Polo",
      "monument_code": "SP166B"
    },
    "id": "f6c18255-ecc1-437e-af25-41246b9edde1",
    "images": [
      "images/artwork_753_01.jpg"
    ],
    "primaryImage": "images/artwork_753_01.jpg"
  },
  {
    "arcgisGlobalId": "{F76655EC-F06B-4F6A-8898-C7495BCD110C}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.436632419000034,
    "longitude": 12.33732070900004,
    "properties": {
      "globalid": "{F76655EC-F06B-4F6A-8898-C7495BCD110C}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 22:10:06+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:42:01+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": null
    },
    "id": "f76655ec-f06b-4f6a-8898-c7495bcd110c",
    "images": [
      "images/artwork_754_01.jpg"
    ],
    "primaryImage": "images/artwork_754_01.jpg"
  },
  {
    "arcgisGlobalId": "{F76EE6A9-3059-451E-BC58-950B91AA6D4A}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43720766300004,
    "longitude": 12.339448871000059,
    "properties": {
      "globalid": "{F76EE6A9-3059-451E-BC58-950B91AA6D4A}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/20 14:33:45+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/20 14:33:45+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Castello",
      "monument_code": null
    },
    "id": "f76ee6a9-3059-451e-bc58-950b91aa6d4a",
    "images": [
      "images/artwork_755_01.jpg",
      "images/artwork_755_02.jpg",
      "images/artwork_755_03.jpg",
      "images/artwork_755_04.jpg",
      "images/artwork_755_05.jpg"
    ],
    "primaryImage": "images/artwork_755_01.jpg"
  },
  {
    "arcgisGlobalId": "{F85F4B70-F484-4614-8A9C-F7A56E4CA04E}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44078004000005,
    "longitude": 12.324976572000025,
    "properties": {
      "globalid": "{F85F4B70-F484-4614-8A9C-F7A56E4CA04E}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/02 17:33:43+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/02 17:33:43+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Santa Croce",
      "monument_code": "SC102A"
    },
    "id": "f85f4b70-f484-4614-8a9c-f7a56e4ca04e",
    "images": [
      "images/artwork_756_01.jpg"
    ],
    "primaryImage": "images/artwork_756_01.jpg"
  },
  {
    "arcgisGlobalId": "{F8677949-8A0B-4477-80F1-30462AECA6A9}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43960948600005,
    "longitude": 12.338502766000033,
    "properties": {
      "globalid": "{F8677949-8A0B-4477-80F1-30462AECA6A9}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:48:03+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 15:22:11+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN431"
    },
    "id": "f8677949-8a0b-4477-80f1-30462aeca6a9",
    "images": [
      "images/artwork_757_01.jpg"
    ],
    "primaryImage": "images/artwork_757_01.jpg"
  },
  {
    "arcgisGlobalId": "{F8743A32-F101-48BE-B91D-B8F34C41BB4D}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43652302500004,
    "longitude": 12.32957232800004,
    "properties": {
      "globalid": "{F8743A32-F101-48BE-B91D-B8F34C41BB4D}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/11 13:14:37+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:51:14+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": null
    },
    "id": "f8743a32-f101-48be-b91d-b8f34c41bb4d",
    "images": [
      "images/artwork_758_01.jpg"
    ],
    "primaryImage": "images/artwork_758_01.jpg"
  },
  {
    "arcgisGlobalId": "{F877C560-47EA-4177-873E-57BBC9140532}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.436143479000066,
    "longitude": 12.337682277000056,
    "properties": {
      "globalid": "{F877C560-47EA-4177-873E-57BBC9140532}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 22:09:59+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:41:53+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": null
    },
    "id": "f877c560-47ea-4177-873e-57bbc9140532",
    "images": [
      "images/artwork_759_01.jpg"
    ],
    "primaryImage": "images/artwork_759_01.jpg"
  },
  {
    "arcgisGlobalId": "{F89ECA17-EF2C-4B19-9A3E-DAA5218A9188}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.49846704500004,
    "longitude": 12.418595522000032,
    "properties": {
      "globalid": "{F89ECA17-EF2C-4B19-9A3E-DAA5218A9188}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/17 18:58:24+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:25:13+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Torcello",
      "monument_code": null
    },
    "id": "f89eca17-ef2c-4b19-9a3e-daa5218a9188",
    "images": [
      "images/artwork_760_01.jpg"
    ],
    "primaryImage": "images/artwork_760_01.jpg"
  },
  {
    "arcgisGlobalId": "{F8C421BC-7D08-401B-9469-EDED8C1A3894}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.436694431000035,
    "longitude": 12.334156595000024,
    "properties": {
      "globalid": "{F8C421BC-7D08-401B-9469-EDED8C1A3894}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/02 17:32:59+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/02 17:32:59+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM277A"
    },
    "id": "f8c421bc-7d08-401b-9469-eded8c1a3894",
    "images": [
      "images/artwork_761_01.jpg"
    ],
    "primaryImage": "images/artwork_761_01.jpg"
  },
  {
    "arcgisGlobalId": "{F9037DFF-6C5D-4FF4-9B2E-31F4C656D8B6}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43731158500003,
    "longitude": 12.329664028000025,
    "properties": {
      "globalid": "{F9037DFF-6C5D-4FF4-9B2E-31F4C656D8B6}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:25:54+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:25:54+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Polo",
      "monument_code": "SP237"
    },
    "id": "f9037dff-6c5d-4ff4-9b2e-31f4c656d8b6",
    "images": [
      "images/artwork_762_01.jpg"
    ],
    "primaryImage": "images/artwork_762_01.jpg"
  },
  {
    "arcgisGlobalId": "{F94B0F5E-366A-4EF5-8088-A0913F1A82AE}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.442734432000066,
    "longitude": 12.337907944000051,
    "properties": {
      "globalid": "{F94B0F5E-366A-4EF5-8088-A0913F1A82AE}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:47:05+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/23 17:47:05+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Cannaregio",
      "monument_code": null
    },
    "id": "f94b0f5e-366a-4ef5-8088-a0913f1a82ae",
    "images": [
      "images/artwork_763_01.jpg"
    ],
    "primaryImage": "images/artwork_763_01.jpg"
  },
  {
    "arcgisGlobalId": "{F95486B9-E2CC-4446-8138-CFEA832EF1B9}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.45966036000004,
    "longitude": 12.355169130000036,
    "properties": {
      "globalid": "{F95486B9-E2CC-4446-8138-CFEA832EF1B9}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/03 15:18:30+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 20:06:13+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Murano",
      "monument_code": "LA47"
    },
    "id": "f95486b9-e2cc-4446-8138-cfea832ef1b9",
    "images": [
      "images/artwork_764_01.jpg"
    ],
    "primaryImage": "images/artwork_764_01.jpg"
  },
  {
    "arcgisGlobalId": "{F9B53B5A-33EA-4C22-8D57-964F0EDA7825}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43424838000004,
    "longitude": 12.328622490000043,
    "properties": {
      "globalid": "{F9B53B5A-33EA-4C22-8D57-964F0EDA7825}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 15:28:13+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:48:00+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": null
    },
    "id": "f9b53b5a-33ea-4c22-8d57-964f0eda7825",
    "images": [
      "images/artwork_765_01.jpg"
    ],
    "primaryImage": "images/artwork_765_01.jpg"
  },
  {
    "arcgisGlobalId": "{F9E10F5E-277C-409F-B8ED-B6EC7A0005CE}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43070116100006,
    "longitude": 12.332381643000076,
    "properties": {
      "globalid": "{F9E10F5E-277C-409F-B8ED-B6EC7A0005CE}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:32:31+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:32:31+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD035"
    },
    "id": "f9e10f5e-277c-409f-b8ed-b6ec7a0005ce",
    "images": [
      "images/artwork_766_01.jpg"
    ],
    "primaryImage": "images/artwork_766_01.jpg"
  },
  {
    "arcgisGlobalId": "{F9E97A0F-5E39-4EFE-8E15-6A4365E864F8}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.434581852000065,
    "longitude": 12.34577687500007,
    "properties": {
      "globalid": "{F9E97A0F-5E39-4EFE-8E15-6A4365E864F8}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": "2 reliefs\nIn old data they are seperate so CS232A-B",
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 20:35:15+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 10:23:11+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS232"
    },
    "id": "f9e97a0f-5e39-4efe-8e15-6a4365e864f8",
    "images": [
      "images/artwork_767_01.jpg",
      "images/artwork_767_02.jpg"
    ],
    "primaryImage": "images/artwork_767_01.jpg"
  },
  {
    "arcgisGlobalId": "{FA8D98D5-1D8E-489C-86D9-56BDC914398F}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44526684400006,
    "longitude": 12.332199167000056,
    "properties": {
      "globalid": "{FA8D98D5-1D8E-489C-86D9-56BDC914398F}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:49:02+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/23 17:49:02+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Cannaregio",
      "monument_code": null
    },
    "id": "fa8d98d5-1d8e-489c-86d9-56bdc914398f",
    "images": [
      "images/artwork_768_01.jpg"
    ],
    "primaryImage": "images/artwork_768_01.jpg"
  },
  {
    "arcgisGlobalId": "{FAB0E713-0633-4C0C-99A1-634C4C512886}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43211007800005,
    "longitude": 12.32494298100005,
    "properties": {
      "globalid": "{FAB0E713-0633-4C0C-99A1-634C4C512886}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:34:46+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:34:46+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD135"
    },
    "id": "fab0e713-0633-4c0c-99a1-634c4c512886",
    "images": [
      "images/artwork_769_01.jpg"
    ],
    "primaryImage": "images/artwork_769_01.jpg"
  },
  {
    "arcgisGlobalId": "{FAEC7689-8D75-40CA-A558-CB5381353735}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.458359630000075,
    "longitude": 12.348794190000035,
    "properties": {
      "globalid": "{FAEC7689-8D75-40CA-A558-CB5381353735}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 16:02:58+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 16:02:58+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Murano",
      "monument_code": "LA35"
    },
    "id": "faec7689-8d75-40ca-a558-cb5381353735",
    "images": [
      "images/artwork_770_01.jpg"
    ],
    "primaryImage": "images/artwork_770_01.jpg"
  },
  {
    "arcgisGlobalId": "{FB684C3C-3514-4568-B3C8-1B5D123AEE00}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43252232700007,
    "longitude": 12.350054670000077,
    "properties": {
      "globalid": "{FB684C3C-3514-4568-B3C8-1B5D123AEE00}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 20:34:47+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 09:51:01+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS105"
    },
    "id": "fb684c3c-3514-4568-b3c8-1b5d123aee00",
    "images": [
      "images/artwork_771_01.jpg"
    ],
    "primaryImage": "images/artwork_771_01.jpg"
  },
  {
    "arcgisGlobalId": "{FBB80E89-3315-4953-A7BA-2D7F19233172}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43789795500004,
    "longitude": 12.320207163000077,
    "properties": {
      "globalid": "{FBB80E89-3315-4953-A7BA-2D7F19233172}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/18 13:33:43+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/18 13:33:43+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Santa Croce",
      "monument_code": null
    },
    "id": "fbb80e89-3315-4953-a7ba-2d7f19233172",
    "images": [
      "images/artwork_772_01.jpg"
    ],
    "primaryImage": "images/artwork_772_01.jpg"
  },
  {
    "arcgisGlobalId": "{FBF458E1-AF24-4D62-A7C1-50AF85D8F200}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.42416825200007,
    "longitude": 12.339034952000077,
    "properties": {
      "globalid": "{FBF458E1-AF24-4D62-A7C1-50AF85D8F200}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/05 11:03:27+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:47:05+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Guidecca",
      "monument_code": null
    },
    "id": "fbf458e1-af24-4d62-a7c1-50af85d8f200",
    "images": [
      "images/artwork_773_01.jpg",
      "images/artwork_773_02.jpg"
    ],
    "primaryImage": "images/artwork_773_01.jpg"
  },
  {
    "arcgisGlobalId": "{FC55B6B1-69F9-4CA6-98E3-8D0D32004EB8}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.42675719600004,
    "longitude": 12.363120911000067,
    "properties": {
      "globalid": "{FC55B6B1-69F9-4CA6-98E3-8D0D32004EB8}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/10 12:27:13+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 19:56:38+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": null
    },
    "id": "fc55b6b1-69f9-4ca6-98e3-8d0d32004eb8",
    "images": [
      "images/artwork_774_01.jpg"
    ],
    "primaryImage": "images/artwork_774_01.jpg"
  },
  {
    "arcgisGlobalId": "{FC706AC2-5A4C-4F78-B29A-F4CBB2609B96}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.457360030000075,
    "longitude": 12.357209650000073,
    "properties": {
      "globalid": "{FC706AC2-5A4C-4F78-B29A-F4CBB2609B96}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": "Come back and separate the long relief into another entry - LA39",
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/03 15:18:32+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 20:01:01+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Murano",
      "monument_code": "LA38"
    },
    "id": "fc706ac2-5a4c-4f78-b29a-f4cbb2609b96",
    "images": [
      "images/artwork_775_01.jpg"
    ],
    "primaryImage": "images/artwork_775_01.jpg"
  },
  {
    "arcgisGlobalId": "{FC796E84-959D-4A27-B07C-0F60016341FE}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.437209720000055,
    "longitude": 12.330125215000066,
    "properties": {
      "globalid": "{FC796E84-959D-4A27-B07C-0F60016341FE}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:25:53+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/30 14:25:53+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "San Polo",
      "monument_code": "SP234"
    },
    "id": "fc796e84-959d-4a27-b07c-0f60016341fe",
    "images": [
      "images/artwork_776_01.jpg"
    ],
    "primaryImage": "images/artwork_776_01.jpg"
  },
  {
    "arcgisGlobalId": "{FC97EE36-A67C-4CFC-A1AD-62EBF20EDEF4}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.433734697000034,
    "longitude": 12.320951661000038,
    "properties": {
      "globalid": "{FC97EE36-A67C-4CFC-A1AD-62EBF20EDEF4}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:34:13+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:34:13+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD230B"
    },
    "id": "fc97ee36-a67c-4cfc-a1ad-62ebf20edef4",
    "images": [
      "images/artwork_777_01.jpg"
    ],
    "primaryImage": "images/artwork_777_01.jpg"
  },
  {
    "arcgisGlobalId": "{FD24E0E2-BFB4-4B4A-B514-28834B027698}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.437837030000026,
    "longitude": 12.332362106000062,
    "properties": {
      "globalid": "{FD24E0E2-BFB4-4B4A-B514-28834B027698}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:25:57+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 21:08:14+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": "SP132"
    },
    "id": "fd24e0e2-bfb4-4b4a-b514-28834b027698",
    "images": [
      "images/artwork_778_01.jpg"
    ],
    "primaryImage": "images/artwork_778_01.jpg"
  },
  {
    "arcgisGlobalId": "{FDA9B842-2A27-413C-8B1E-D18C84BA0C5F}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43639357600006,
    "longitude": 12.335547817000077,
    "properties": {
      "globalid": "{FDA9B842-2A27-413C-8B1E-D18C84BA0C5F}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/02 14:56:27+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/02 14:56:27+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM311B"
    },
    "id": "fda9b842-2a27-413c-8b1e-d18c84ba0c5f",
    "images": [
      "images/artwork_779_01.jpg"
    ],
    "primaryImage": "images/artwork_779_01.jpg"
  },
  {
    "arcgisGlobalId": "{FDF6D2CA-404C-4495-B106-78F5B74CF264}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43211848000004,
    "longitude": 12.315879650000056,
    "properties": {
      "globalid": "{FDF6D2CA-404C-4495-B106-78F5B74CF264}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/10/27 15:05:53+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 11:26:48+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD187"
    },
    "id": "fdf6d2ca-404c-4495-b106-78f5b74cf264",
    "images": [
      "images/artwork_780_01.jpg"
    ],
    "primaryImage": "images/artwork_780_01.jpg"
  },
  {
    "arcgisGlobalId": "{FE6A72E9-61F7-402F-9FC2-F71AEE3B2999}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43267510000004,
    "longitude": 12.333070680000048,
    "properties": {
      "globalid": "{FE6A72E9-61F7-402F-9FC2-F71AEE3B2999}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/02 15:24:15+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 13:30:24+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM132"
    },
    "id": "fe6a72e9-61f7-402f-9fc2-f71aee3b2999",
    "images": [
      "images/artwork_781_01.jpg"
    ],
    "primaryImage": "images/artwork_781_01.jpg"
  },
  {
    "arcgisGlobalId": "{FE916CC5-D5F7-4ED1-B5BE-66EC7F64263A}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43793192500004,
    "longitude": 12.335244343000056,
    "properties": {
      "globalid": "{FE916CC5-D5F7-4ED1-B5BE-66EC7F64263A}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/30 14:26:09+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 21:15:25+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": "SP073A"
    },
    "id": "fe916cc5-d5f7-4ed1-b5be-66ec7f64263a",
    "images": [
      "images/artwork_782_01.jpg"
    ],
    "primaryImage": "images/artwork_782_01.jpg"
  },
  {
    "arcgisGlobalId": "{FE9749EE-6288-4F8C-BE32-4BAF9DD1D3EB}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43531254000004,
    "longitude": 12.324987504000035,
    "properties": {
      "globalid": "{FE9749EE-6288-4F8C-BE32-4BAF9DD1D3EB}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/11/11 13:00:24+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 19:58:30+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD349"
    },
    "id": "fe9749ee-6288-4f8c-be32-4baf9dd1d3eb",
    "images": [
      "images/artwork_783_01.jpg"
    ],
    "primaryImage": "images/artwork_783_01.jpg"
  },
  {
    "arcgisGlobalId": "{FEC0E8B8-479F-47B1-83C7-802210FEB5BB}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43099092300008,
    "longitude": 12.326321192000023,
    "properties": {
      "globalid": "{FEC0E8B8-479F-47B1-83C7-802210FEB5BB}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/12/01 13:33:22+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/12/01 13:33:22+00",
      "Editor": "v26b.MONU_serendpt",
      "region": "Dorsoduro",
      "monument_code": "DD126"
    },
    "id": "fec0e8b8-479f-47b1-83c7-802210feb5bb",
    "images": [
      "images/artwork_784_01.jpg"
    ],
    "primaryImage": "images/artwork_784_01.jpg"
  },
  {
    "arcgisGlobalId": "{FEC31DEC-4DE8-4FAA-9B3A-84BE62DF41CE}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.44086119200006,
    "longitude": 12.339801744000056,
    "properties": {
      "globalid": "{FEC31DEC-4DE8-4FAA-9B3A-84BE62DF41CE}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:47:45+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 14:38:23+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN354"
    },
    "id": "fec31dec-4de8-4faa-9b3a-84be62df41ce",
    "images": [
      "images/artwork_785_01.jpg"
    ],
    "primaryImage": "images/artwork_785_01.jpg"
  },
  {
    "arcgisGlobalId": "{FF0BD287-235B-4E74-A16E-B0113F4733C5}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43702346900005,
    "longitude": 12.324751926000033,
    "properties": {
      "globalid": "{FF0BD287-235B-4E74-A16E-B0113F4733C5}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/12 14:17:41+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 20:01:01+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": null
    },
    "id": "ff0bd287-235b-4e74-a16e-b0113f4733c5",
    "images": [
      "images/artwork_786_01.jpg"
    ],
    "primaryImage": "images/artwork_786_01.jpg"
  },
  {
    "arcgisGlobalId": "{FF13C304-784E-48DC-9FBC-8C548F514B95}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.436067200000025,
    "longitude": 12.335741889000076,
    "properties": {
      "globalid": "{FF13C304-784E-48DC-9FBC-8C548F514B95}",
      "what_type_of_artwork_are_you_lo": "Statues",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": null,
      "CreationDate": "2026/12/02 17:33:06+00",
      "Creator": "alirezadehghan_serendpt",
      "EditDate": "2026/12/02 17:33:06+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Marco",
      "monument_code": "SM318"
    },
    "id": "ff13c304-784e-48dc-9fbc-8c548f514b95",
    "images": [
      "images/artwork_787_01.jpg"
    ],
    "primaryImage": "images/artwork_787_01.jpg"
  },
  {
    "arcgisGlobalId": "{FF6A176C-1701-49EB-A465-3BA0D5704880}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.43015126500006,
    "longitude": 12.355051357000036,
    "properties": {
      "globalid": "{FF6A176C-1701-49EB-A465-3BA0D5704880}",
      "what_type_of_artwork_are_you_lo": "Monuments",
      "artist": null,
      "artworks_date": null,
      "general_notes": "Monumento ai Soldati di Terra e di Mare",
      "_3d_model_captured": "Yes",
      "CreationDate": "2026/11/18 20:34:11+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/24 11:12:30+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Castello",
      "monument_code": "CS_PUB_A"
    },
    "id": "ff6a176c-1701-49eb-a465-3ba0d5704880",
    "images": [
      "images/artwork_788_01.jpg"
    ],
    "primaryImage": "images/artwork_788_01.jpg"
  },
  {
    "arcgisGlobalId": "{FFE3F2DA-E84A-4ADB-B750-C419212771A8}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.438317323000035,
    "longitude": 12.326743402000034,
    "properties": {
      "globalid": "{FFE3F2DA-E84A-4ADB-B750-C419212771A8}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/12 14:17:55+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/17 20:01:14+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "San Polo",
      "monument_code": null
    },
    "id": "ffe3f2da-e84a-4adb-b750-c419212771a8",
    "images": [
      "images/artwork_789_01.jpg"
    ],
    "primaryImage": "images/artwork_789_01.jpg"
  },
  {
    "arcgisGlobalId": "{FFFC07B3-198E-453D-B9CC-924AB00A3942}",
    "arcgisObjectId": null,
    "category": "Unclassified",
    "latitude": 45.445903514000065,
    "longitude": 12.332777258000021,
    "properties": {
      "globalid": "{FFFC07B3-198E-453D-B9CC-924AB00A3942}",
      "what_type_of_artwork_are_you_lo": "Reliefs",
      "artist": null,
      "artworks_date": null,
      "general_notes": null,
      "_3d_model_captured": "No",
      "CreationDate": "2026/11/23 17:46:39+00",
      "Creator": "v26b.MONU_serendpt",
      "EditDate": "2026/11/29 13:15:40+00",
      "Editor": "alirezadehghan_serendpt",
      "region": "Cannaregio",
      "monument_code": "CN186"
    },
    "id": "fffc07b3-198e-453d-b9cc-924ab00a3942",
    "images": [
      "images/artwork_790_01.jpg"
    ],
    "primaryImage": "images/artwork_790_01.jpg"
  }
];

export const RAW_IMAGE_MANIFEST: RawImageManifestEntry[] = [
  {
    "arcgisGlobalId": "{9FFDA6E2-0B0C-4C47-944C-918AE361D6F4}",
    "attachmentId": null,
    "originalFilename": "photos-20261026-132029.jpg",
    "imagePath": "images/artwork_479_01.jpg"
  },
  {
    "arcgisGlobalId": "{D31F22A9-77FC-4FF2-8927-E07159A2173B}",
    "attachmentId": null,
    "originalFilename": "photos-20261026-132304.jpg",
    "imagePath": "images/artwork_646_01.jpg"
  },
  {
    "arcgisGlobalId": "{5DEF2281-7B8D-4524-995A-D9E604ADE96B}",
    "attachmentId": null,
    "originalFilename": "photos-20261026-135628.jpg",
    "imagePath": "images/artwork_255_01.jpg"
  },
  {
    "arcgisGlobalId": "{7FFDECD6-70AB-40CB-AC58-0AB2F8059C3B}",
    "attachmentId": null,
    "originalFilename": "photos-20261026-135135.jpg",
    "imagePath": "images/artwork_381_01.jpg"
  },
  {
    "arcgisGlobalId": "{D5799C9E-EF48-49FD-9F4A-92952E26D5B6}",
    "attachmentId": null,
    "originalFilename": "photos-20261027-133603.jpg",
    "imagePath": "images/artwork_657_01.jpg"
  },
  {
    "arcgisGlobalId": "{FDF6D2CA-404C-4495-B106-78F5B74CF264}",
    "attachmentId": null,
    "originalFilename": "photos-20261027-134114.jpg",
    "imagePath": "images/artwork_780_01.jpg"
  },
  {
    "arcgisGlobalId": "{77AB94B1-62A5-4F90-A860-E8F45CAE4BD4}",
    "attachmentId": null,
    "originalFilename": "photos-20261027-134144.jpg",
    "imagePath": "images/artwork_351_01.jpg"
  },
  {
    "arcgisGlobalId": "{77AB94B1-62A5-4F90-A860-E8F45CAE4BD4}",
    "attachmentId": null,
    "originalFilename": "photos-20261027-134150.jpg",
    "imagePath": "images/artwork_351_02.jpg"
  },
  {
    "arcgisGlobalId": "{02EC60C9-B6C3-406D-8F67-9494D9EA0C33}",
    "attachmentId": null,
    "originalFilename": "photos-20261027-134711.jpg",
    "imagePath": "images/artwork_009_01.jpg"
  },
  {
    "arcgisGlobalId": "{C97CE642-F866-4FB2-92FA-A5E6D374DF14}",
    "attachmentId": null,
    "originalFilename": "photos-20261027-135621.jpg",
    "imagePath": "images/artwork_620_01.jpg"
  },
  {
    "arcgisGlobalId": "{9EF098D3-7154-4E47-8DB5-E249C21617D9}",
    "attachmentId": null,
    "originalFilename": "photos-20261027-140333.jpg",
    "imagePath": "images/artwork_475_01.jpg"
  },
  {
    "arcgisGlobalId": "{9EF972C3-B6C8-4E1D-A383-2329DFBAC0CA}",
    "attachmentId": null,
    "originalFilename": "photos-20261027-140351.jpg",
    "imagePath": "images/artwork_476_01.jpg"
  },
  {
    "arcgisGlobalId": "{9149A57B-278A-4348-A62F-1618AC4A7771}",
    "attachmentId": null,
    "originalFilename": "photos-20261027-141300.jpg",
    "imagePath": "images/artwork_431_01.jpg"
  },
  {
    "arcgisGlobalId": "{77A3E50B-9245-4F7C-8FF0-B4EBD72608C3}",
    "attachmentId": null,
    "originalFilename": "photos-20261027-142003.jpg",
    "imagePath": "images/artwork_349_01.jpg"
  },
  {
    "arcgisGlobalId": "{15F0E12B-9D45-4347-8575-8429C503AD04}",
    "attachmentId": null,
    "originalFilename": "photos-20261027-142355.jpg",
    "imagePath": "images/artwork_067_01.jpg"
  },
  {
    "arcgisGlobalId": "{939AE128-ED80-48D9-8620-9BBC8B8B842E}",
    "attachmentId": null,
    "originalFilename": "photos-20261027-133509.jpg",
    "imagePath": "images/artwork_439_01.jpg"
  },
  {
    "arcgisGlobalId": "{E15F389C-7BA1-4CA6-B3B9-871FE0543856}",
    "attachmentId": null,
    "originalFilename": "photos-20261027-134924.jpg",
    "imagePath": "images/artwork_695_01.jpg"
  },
  {
    "arcgisGlobalId": "{BCB82EEA-2D12-4E82-A9B7-888D1D2125F5}",
    "attachmentId": null,
    "originalFilename": "photos-20261027-141914.jpg",
    "imagePath": "images/artwork_583_01.jpg"
  },
  {
    "arcgisGlobalId": "{79D32EA7-76D2-495F-9C3B-4B6886BA96E6}",
    "attachmentId": null,
    "originalFilename": "photos-20261027-153908.jpg",
    "imagePath": "images/artwork_361_01.jpg"
  },
  {
    "arcgisGlobalId": "{7E6D614E-91A8-4BB1-85BC-32D95A42A9FF}",
    "attachmentId": null,
    "originalFilename": "photos-20261027-155911.jpg",
    "imagePath": "images/artwork_379_01.jpg"
  },
  {
    "arcgisGlobalId": "{2E4B2D49-1981-45F4-A3A9-489449F449D8}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-125256.jpg",
    "imagePath": "images/artwork_118_01.jpg"
  },
  {
    "arcgisGlobalId": "{F46449D5-B3A8-49D4-A7D4-4EA8E766AA66}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-125443.jpg",
    "imagePath": "images/artwork_743_01.jpg"
  },
  {
    "arcgisGlobalId": "{FE6A72E9-61F7-402F-9FC2-F71AEE3B2999}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-130542.jpg",
    "imagePath": "images/artwork_781_01.jpg"
  },
  {
    "arcgisGlobalId": "{8A43E09C-3F6E-46D0-BE48-095DEA3F5DF5}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-131356.jpg",
    "imagePath": "images/artwork_415_01.jpg"
  },
  {
    "arcgisGlobalId": "{85E90F67-62C9-430D-A09E-722A7C973C14}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-131844.jpg",
    "imagePath": "images/artwork_404_01.jpg"
  },
  {
    "arcgisGlobalId": "{A14C519E-3ECB-47A2-A4EA-E5DECB4DAD3C}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-132541.jpg",
    "imagePath": "images/artwork_486_01.jpg"
  },
  {
    "arcgisGlobalId": "{735EC671-68EA-4116-B436-01DF08A48A4A}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-132907.jpg",
    "imagePath": "images/artwork_335_01.jpg"
  },
  {
    "arcgisGlobalId": "{0D4F17BD-40B2-4C59-B49F-940CE767E879}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-132935.jpg",
    "imagePath": "images/artwork_041_01.jpg"
  },
  {
    "arcgisGlobalId": "{D03BFD73-E478-4D97-B5E6-AAA60BEF8303}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-133052.jpg",
    "imagePath": "images/artwork_640_01.jpg"
  },
  {
    "arcgisGlobalId": "{1894BA93-23EC-4D59-BC43-A33735B6CA28}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-133259.jpg",
    "imagePath": "images/artwork_071_01.jpg"
  },
  {
    "arcgisGlobalId": "{77B2D742-0AB0-4EC6-88CB-1FCD93FE3F38}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-133337.jpg",
    "imagePath": "images/artwork_352_01.jpg"
  },
  {
    "arcgisGlobalId": "{525FB39B-98F9-4B34-BF23-D173CD228CBD}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-134117.jpg",
    "imagePath": "images/artwork_226_01.jpg"
  },
  {
    "arcgisGlobalId": "{B7D2D5BF-8BCA-45C2-8457-94691E5E6996}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-134650.jpg",
    "imagePath": "images/artwork_564_01.jpg"
  },
  {
    "arcgisGlobalId": "{549C4677-DE1B-4A99-92D3-7CA1C25CA4C3}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-134729.jpg",
    "imagePath": "images/artwork_234_01.jpg"
  },
  {
    "arcgisGlobalId": "{CDEFCB4F-BAAD-4BE0-9590-7A01A0DBCCB6}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-135013.jpg",
    "imagePath": "images/artwork_630_01.jpg"
  },
  {
    "arcgisGlobalId": "{A6E472B7-654A-4FB7-B199-6B3973D189DC}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-135052.jpg",
    "imagePath": "images/artwork_498_01.jpg"
  },
  {
    "arcgisGlobalId": "{88840959-ECD9-4A44-98A8-BD9DEC5A4774}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-135639.jpg",
    "imagePath": "images/artwork_411_01.jpg"
  },
  {
    "arcgisGlobalId": "{5E3C6D3D-B4BB-40B5-B0DF-E5E1D2D64A0C}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-135854.jpg",
    "imagePath": "images/artwork_257_01.jpg"
  },
  {
    "arcgisGlobalId": "{F9B53B5A-33EA-4C22-8D57-964F0EDA7825}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-140020.jpg",
    "imagePath": "images/artwork_765_01.jpg"
  },
  {
    "arcgisGlobalId": "{0A5B334B-63A4-4026-A998-22BC2060538E}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-140139.jpg",
    "imagePath": "images/artwork_035_01.jpg"
  },
  {
    "arcgisGlobalId": "{B2C18635-4124-481B-8F4D-C9975AD49862}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-141357.jpg",
    "imagePath": "images/artwork_544_01.jpg"
  },
  {
    "arcgisGlobalId": "{6BE387DA-04EB-4324-B5C0-B6F1174EE649}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-141511.jpg",
    "imagePath": "images/artwork_317_01.jpg"
  },
  {
    "arcgisGlobalId": "{00B704C6-4DE2-48C3-9BD9-F9BEA8C6BCBF}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-141951.jpg",
    "imagePath": "images/artwork_003_01.jpg"
  },
  {
    "arcgisGlobalId": "{2BC081D7-F974-4792-833B-763490F55420}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-142337.jpg",
    "imagePath": "images/artwork_111_01.jpg"
  },
  {
    "arcgisGlobalId": "{B74FA816-3210-4EFB-A854-6BEB16A2FB98}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-143502.jpg",
    "imagePath": "images/artwork_562_01.jpg"
  },
  {
    "arcgisGlobalId": "{AC86CF3C-DE12-4B11-ACAA-63D42EE9EDDB}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-143635.jpg",
    "imagePath": "images/artwork_520_01.jpg"
  },
  {
    "arcgisGlobalId": "{6098C9D3-389F-4345-BF32-844BA8DFDFD1}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-143707.jpg",
    "imagePath": "images/artwork_272_01.jpg"
  },
  {
    "arcgisGlobalId": "{5099AF4E-A67F-4876-951B-2E9FA46BB6D4}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-144831.jpg",
    "imagePath": "images/artwork_223_01.jpg"
  },
  {
    "arcgisGlobalId": "{854D099A-53CE-4ED7-A5D7-E649308BB753}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-160350.jpg",
    "imagePath": "images/artwork_400_01.jpg"
  },
  {
    "arcgisGlobalId": "{54E58F89-9DC7-4F46-9D42-EF3437EBD036}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-123811.jpg",
    "imagePath": "images/artwork_236_01.jpg"
  },
  {
    "arcgisGlobalId": "{4091CA2F-24DB-46F6-8C73-126555AD92CB}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-125352.jpg",
    "imagePath": "images/artwork_172_01.jpg"
  },
  {
    "arcgisGlobalId": "{06DF9DDD-43C9-4D19-99C5-56E685200A41}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-125607.jpg",
    "imagePath": "images/artwork_022_01.jpg"
  },
  {
    "arcgisGlobalId": "{B2E3C9DA-76ED-44E3-ACE9-23AE870DDFDD}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-125654.jpg",
    "imagePath": "images/artwork_545_01.jpg"
  },
  {
    "arcgisGlobalId": "{B08C682F-551F-462D-B3E9-FBADC0CE2180}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-125748.jpg",
    "imagePath": "images/artwork_536_01.jpg"
  },
  {
    "arcgisGlobalId": "{D9BAD18B-9543-4E19-BD28-3F27FDB1621B}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-130001.jpg",
    "imagePath": "images/artwork_670_01.jpg"
  },
  {
    "arcgisGlobalId": "{D50D4ECC-7A84-4187-BFA3-18FC223D5263}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-130103.jpg",
    "imagePath": "images/artwork_655_01.jpg"
  },
  {
    "arcgisGlobalId": "{0C0E6161-94A7-4B4A-814F-DE92372F07DF}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-130239.jpg",
    "imagePath": "images/artwork_038_01.jpg"
  },
  {
    "arcgisGlobalId": "{6BC06D26-D8D0-4176-B739-E187B72B3706}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-130408.jpg",
    "imagePath": "images/artwork_316_01.jpg"
  },
  {
    "arcgisGlobalId": "{2AA97C5A-AAB7-4B6A-BE6E-C8DA2422B77B}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-130650.jpg",
    "imagePath": "images/artwork_107_01.jpg"
  },
  {
    "arcgisGlobalId": "{9369911D-1243-493C-9210-DA1388B5F73D}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-131152.jpg",
    "imagePath": "images/artwork_437_01.jpg"
  },
  {
    "arcgisGlobalId": "{B2E4DD3F-410C-43D3-9DAA-780D75C5B570}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-131329.jpg",
    "imagePath": "images/artwork_546_01.jpg"
  },
  {
    "arcgisGlobalId": "{4A19A0E6-33A4-4EAC-98A5-2BA4535819B1}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-132240.jpg",
    "imagePath": "images/artwork_200_01.jpg"
  },
  {
    "arcgisGlobalId": "{49AEE689-7642-4D79-90BA-1351B4374EF0}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-132418.jpg",
    "imagePath": "images/artwork_198_01.jpg"
  },
  {
    "arcgisGlobalId": "{AB362B87-4AEA-4ABD-8679-8D3B50A33078}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-132441.jpg",
    "imagePath": "images/artwork_517_01.jpg"
  },
  {
    "arcgisGlobalId": "{054C8F19-8A3C-4B1D-A26E-8ECC52599B05}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-132522.jpg",
    "imagePath": "images/artwork_016_01.jpg"
  },
  {
    "arcgisGlobalId": "{BCE6EC74-D184-4A08-A3B3-D21A79243D1C}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-132714.jpg",
    "imagePath": "images/artwork_584_01.jpg"
  },
  {
    "arcgisGlobalId": "{DA42B463-4B15-4F1A-B1B1-01BFC1EABD32}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-133150.jpg",
    "imagePath": "images/artwork_672_01.jpg"
  },
  {
    "arcgisGlobalId": "{CBE4A83E-9F29-44FB-981A-B75E4965A477}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-133211.jpg",
    "imagePath": "images/artwork_625_01.jpg"
  },
  {
    "arcgisGlobalId": "{D5A825C7-0CB1-41B8-92E5-21CC28BBE02D}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-133304.jpg",
    "imagePath": "images/artwork_658_01.jpg"
  },
  {
    "arcgisGlobalId": "{E615A8CC-686F-41FC-9F03-D9503789DA96}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-133920.jpg",
    "imagePath": "images/artwork_704_01.jpg"
  },
  {
    "arcgisGlobalId": "{74745000-12A2-4549-ABE1-7D8EC01FA18D}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-134515.jpg",
    "imagePath": "images/artwork_340_01.jpg"
  },
  {
    "arcgisGlobalId": "{F877C560-47EA-4177-873E-57BBC9140532}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-134852.jpg",
    "imagePath": "images/artwork_759_01.jpg"
  },
  {
    "arcgisGlobalId": "{BB098D57-AABC-452F-8386-F691C8856B14}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-135329.jpg",
    "imagePath": "images/artwork_578_01.jpg"
  },
  {
    "arcgisGlobalId": "{D6F4F1F3-E4DA-44E3-8D06-26585B4332D0}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-135510.jpg",
    "imagePath": "images/artwork_664_01.jpg"
  },
  {
    "arcgisGlobalId": "{F76655EC-F06B-4F6A-8898-C7495BCD110C}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-140252.jpg",
    "imagePath": "images/artwork_754_01.jpg"
  },
  {
    "arcgisGlobalId": "{0877D3E2-E85B-4CC0-A0C9-F0CBFB695CE1}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-140700.jpg",
    "imagePath": "images/artwork_029_01.jpg"
  },
  {
    "arcgisGlobalId": "{1B83843A-3F47-4815-8CBB-626FE70947DA}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-140840.jpg",
    "imagePath": "images/artwork_076_01.jpg"
  },
  {
    "arcgisGlobalId": "{D4F91AA7-DE45-44BE-A6B1-C583852794C3}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-141843.jpg",
    "imagePath": "images/artwork_653_01.jpg"
  },
  {
    "arcgisGlobalId": "{87C9C2C6-4F0E-40CE-8A07-5614160FA926}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-142224.jpg",
    "imagePath": "images/artwork_409_01.jpg"
  },
  {
    "arcgisGlobalId": "{99BF8603-DDAA-4AA5-8617-E9963378B977}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-142617.jpg",
    "imagePath": "images/artwork_456_01.jpg"
  },
  {
    "arcgisGlobalId": "{6E2B53A2-A7C3-4636-B12E-AD07103EA905}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-142853.jpg",
    "imagePath": "images/artwork_321_01.jpg"
  },
  {
    "arcgisGlobalId": "{E591556E-F62D-4407-BFE4-D4D6CA7A75D3}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-142930.jpg",
    "imagePath": "images/artwork_703_01.jpg"
  },
  {
    "arcgisGlobalId": "{364FAC29-D910-4A65-AE6C-0C90BF74F43E}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-143009.jpg",
    "imagePath": "images/artwork_145_01.jpg"
  },
  {
    "arcgisGlobalId": "{7B2E095B-02BD-4609-901B-5F1AD9D85CF7}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-143223.jpg",
    "imagePath": "images/artwork_363_01.jpg"
  },
  {
    "arcgisGlobalId": "{F0C47E2D-9527-4810-A75B-5A1C369F60E3}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-143253.jpg",
    "imagePath": "images/artwork_733_01.jpg"
  },
  {
    "arcgisGlobalId": "{400E4AB5-B590-4AF3-875E-65C0568E6775}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-143426.jpg",
    "imagePath": "images/artwork_169_01.jpg"
  },
  {
    "arcgisGlobalId": "{84517065-C8D0-44C8-B3D8-B42AFC874016}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-143805.jpg",
    "imagePath": "images/artwork_396_01.jpg"
  },
  {
    "arcgisGlobalId": "{366FAB3F-953C-4604-89CD-5C0BAC42D74A}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-143924.jpg",
    "imagePath": "images/artwork_146_01.jpg"
  },
  {
    "arcgisGlobalId": "{7D8A7202-89BC-4199-81DD-80870D29E688}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-144617.jpg",
    "imagePath": "images/artwork_375_01.jpg"
  },
  {
    "arcgisGlobalId": "{79AFE4C1-71B5-4ABC-80CF-983377911345}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-144859.jpg",
    "imagePath": "images/artwork_359_01.jpg"
  },
  {
    "arcgisGlobalId": "{E7B521A9-7652-456D-8BF6-FBE13671276C}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-145204.jpg",
    "imagePath": "images/artwork_707_01.jpg"
  },
  {
    "arcgisGlobalId": "{62AF9F24-C25D-493B-B870-1FF20A343BD8}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-145419.jpg",
    "imagePath": "images/artwork_283_01.jpg"
  },
  {
    "arcgisGlobalId": "{B589A786-D1F4-4528-98C2-8294DFD0F4BF}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-145433.jpg",
    "imagePath": "images/artwork_558_01.jpg"
  },
  {
    "arcgisGlobalId": "{CF2EA4D7-BAB6-4742-BB07-BFF6D809E0C8}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-150045.jpg",
    "imagePath": "images/artwork_635_01.jpg"
  },
  {
    "arcgisGlobalId": "{694130CE-440F-4F9E-9A70-FD2FCBA7862F}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-150712.jpg",
    "imagePath": "images/artwork_301_01.jpg"
  },
  {
    "arcgisGlobalId": "{49A3DD4A-BBF4-43CB-8D86-FA0BEBD739CD}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-160032.jpg",
    "imagePath": "images/artwork_197_01.jpg"
  },
  {
    "arcgisGlobalId": "{B8042EA5-7798-4701-B5F6-A111D256FF39}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-160054.jpg",
    "imagePath": "images/artwork_565_01.jpg"
  },
  {
    "arcgisGlobalId": "{02C36CE3-04DF-44A4-A5F0-F02E5117DD5D}",
    "attachmentId": null,
    "originalFilename": "photos-20261102-160237.jpg",
    "imagePath": "images/artwork_006_01.jpg"
  },
  {
    "arcgisGlobalId": "{7C47ADFA-A044-4E47-BF01-BACC6997E152}",
    "attachmentId": null,
    "originalFilename": "photos-20261103-131541.jpg",
    "imagePath": "images/artwork_370_01.jpg"
  },
  {
    "arcgisGlobalId": "{1EA5E277-6D53-42CC-B0CC-7B980AF66257}",
    "attachmentId": null,
    "originalFilename": "photos-20261103-114833.jpg",
    "imagePath": "images/artwork_083_01.jpg"
  },
  {
    "arcgisGlobalId": "{243127F9-3280-46DC-9DF1-FB27158F284E}",
    "attachmentId": null,
    "originalFilename": "photos-20261103-115313.jpg",
    "imagePath": "images/artwork_097_01.jpg"
  },
  {
    "arcgisGlobalId": "{63C964B8-B4DA-4EAA-B0B1-686DB8EB8CBC}",
    "attachmentId": null,
    "originalFilename": "photos-20261103-115431.jpg",
    "imagePath": "images/artwork_288_01.jpg"
  },
  {
    "arcgisGlobalId": "{D6B09302-00AA-474C-AD8A-CBA1227E457E}",
    "attachmentId": null,
    "originalFilename": "photos-20261103-121259.jpg",
    "imagePath": "images/artwork_661_01.jpg"
  },
  {
    "arcgisGlobalId": "{9F1A823B-FDFA-4B04-BCFB-E27E973573B1}",
    "attachmentId": null,
    "originalFilename": "photos-20261103-122034.jpg",
    "imagePath": "images/artwork_478_01.jpg"
  },
  {
    "arcgisGlobalId": "{27477BCD-C71D-4B61-A0B1-81515A87BCB4}",
    "attachmentId": null,
    "originalFilename": "photos-20261103-122253.jpg",
    "imagePath": "images/artwork_099_01.jpg"
  },
  {
    "arcgisGlobalId": "{F95486B9-E2CC-4446-8138-CFEA832EF1B9}",
    "attachmentId": null,
    "originalFilename": "photos-20261103-122445.jpg",
    "imagePath": "images/artwork_764_01.jpg"
  },
  {
    "arcgisGlobalId": "{8093FF1C-2CF2-42DE-AC57-1DF2A9190C4E}",
    "attachmentId": null,
    "originalFilename": "photos-20261103-124723.jpg",
    "imagePath": "images/artwork_382_01.jpg"
  },
  {
    "arcgisGlobalId": "{8093FF1C-2CF2-42DE-AC57-1DF2A9190C4E}",
    "attachmentId": null,
    "originalFilename": "photos-20261103-124727.jpg",
    "imagePath": "images/artwork_382_02.jpg"
  },
  {
    "arcgisGlobalId": "{8093FF1C-2CF2-42DE-AC57-1DF2A9190C4E}",
    "attachmentId": null,
    "originalFilename": "photos-20261103-124730.jpg",
    "imagePath": "images/artwork_382_03.jpg"
  },
  {
    "arcgisGlobalId": "{FC706AC2-5A4C-4F78-B29A-F4CBB2609B96}",
    "attachmentId": null,
    "originalFilename": "photos-20261103-125821.jpg",
    "imagePath": "images/artwork_775_01.jpg"
  },
  {
    "arcgisGlobalId": "{6A86FA87-5F4B-4739-952F-0EF1DBC9D671}",
    "attachmentId": null,
    "originalFilename": "photos-20261103-125913.jpg",
    "imagePath": "images/artwork_310_01.jpg"
  },
  {
    "arcgisGlobalId": "{1689FBB2-A234-41A3-990B-994AB15D74DE}",
    "attachmentId": null,
    "originalFilename": "photos-20261103-130042.jpg",
    "imagePath": "images/artwork_069_01.jpg"
  },
  {
    "arcgisGlobalId": "{C08CBF09-7865-4DAE-AEF1-78D559FBA977}",
    "attachmentId": null,
    "originalFilename": "photos-20261103-130230.jpg",
    "imagePath": "images/artwork_595_01.jpg"
  },
  {
    "arcgisGlobalId": "{7153C2E8-87EA-4FEB-B562-9845D89DE87C}",
    "attachmentId": null,
    "originalFilename": "photos-20261103-130300.jpg",
    "imagePath": "images/artwork_328_01.jpg"
  },
  {
    "arcgisGlobalId": "{AA77FF96-DC3D-4388-9D41-1CD51611267D}",
    "attachmentId": null,
    "originalFilename": "photos-20261103-132420.jpg",
    "imagePath": "images/artwork_515_01.jpg"
  },
  {
    "arcgisGlobalId": "{7CA5EDD0-BAD2-45B8-9AE5-E5E1032A4C37}",
    "attachmentId": null,
    "originalFilename": "photos-20261103-114610.jpg",
    "imagePath": "images/artwork_371_01.jpg"
  },
  {
    "arcgisGlobalId": "{524A3079-4F2F-424F-B874-BC40E4A3AC5C}",
    "attachmentId": null,
    "originalFilename": "photos-20261103-120015.jpg",
    "imagePath": "images/artwork_225_01.jpg"
  },
  {
    "arcgisGlobalId": "{E0DD57CF-C215-41CF-8196-C7083EC82709}",
    "attachmentId": null,
    "originalFilename": "photos-20261103-120202.jpg",
    "imagePath": "images/artwork_693_01.jpg"
  },
  {
    "arcgisGlobalId": "{59E2F898-B26F-49A0-926C-0FF1D487FD15}",
    "attachmentId": null,
    "originalFilename": "photos-20261103-120233.jpg",
    "imagePath": "images/artwork_246_01.jpg"
  },
  {
    "arcgisGlobalId": "{EFD9FE97-5D94-4724-B6C7-E5E70247E990}",
    "attachmentId": null,
    "originalFilename": "photos-20261103-120412.jpg",
    "imagePath": "images/artwork_731_01.jpg"
  },
  {
    "arcgisGlobalId": "{74BB1C21-8299-46F1-946A-0D1D1948185A}",
    "attachmentId": null,
    "originalFilename": "photos-20261103-120425.jpg",
    "imagePath": "images/artwork_341_01.jpg"
  },
  {
    "arcgisGlobalId": "{03574FD6-11F9-45AA-AF22-D3D185D069ED}",
    "attachmentId": null,
    "originalFilename": "photos-20261103-120600.jpg",
    "imagePath": "images/artwork_011_01.jpg"
  },
  {
    "arcgisGlobalId": "{0C2FB14A-948D-4DA3-A982-DD7A1964137A}",
    "attachmentId": null,
    "originalFilename": "photos-20261103-131605.jpg",
    "imagePath": "images/artwork_039_01.jpg"
  },
  {
    "arcgisGlobalId": "{2DF4CE92-1FCA-4FF5-A9C1-297E076A0FAF}",
    "attachmentId": null,
    "originalFilename": "photos-20261105-103131.jpg",
    "imagePath": "images/artwork_116_01.jpg"
  },
  {
    "arcgisGlobalId": "{1576C170-B138-49DF-99FB-E106093908BA}",
    "attachmentId": null,
    "originalFilename": "photos-20261105-103729.jpg",
    "imagePath": "images/artwork_065_01.jpg"
  },
  {
    "arcgisGlobalId": "{A9B761FF-2FAB-4AB8-B73D-AB837D7CF1B5}",
    "attachmentId": null,
    "originalFilename": "photos-20261105-103812.jpg",
    "imagePath": "images/artwork_510_01.jpg"
  },
  {
    "arcgisGlobalId": "{342C760F-3EB4-46F3-8CBD-462A8C3BE10A}",
    "attachmentId": null,
    "originalFilename": "photos-20261105-105756.jpg",
    "imagePath": "images/artwork_138_01.jpg"
  },
  {
    "arcgisGlobalId": "{C6F5A06C-DED1-4C87-BC77-9B70E09AD65C}",
    "attachmentId": null,
    "originalFilename": "photos-20261105-105837.jpg",
    "imagePath": "images/artwork_614_01.jpg"
  },
  {
    "arcgisGlobalId": "{FBF458E1-AF24-4D62-A7C1-50AF85D8F200}",
    "attachmentId": null,
    "originalFilename": "photos-20261105-105904.jpg",
    "imagePath": "images/artwork_773_01.jpg"
  },
  {
    "arcgisGlobalId": "{FBF458E1-AF24-4D62-A7C1-50AF85D8F200}",
    "attachmentId": null,
    "originalFilename": "photos-20261105-105909.jpg",
    "imagePath": "images/artwork_773_02.jpg"
  },
  {
    "arcgisGlobalId": "{AF8068D0-2037-4C83-9B99-06A76C68C20C}",
    "attachmentId": null,
    "originalFilename": "photos-20261105-110136.jpg",
    "imagePath": "images/artwork_531_01.jpg"
  },
  {
    "arcgisGlobalId": "{AF8068D0-2037-4C83-9B99-06A76C68C20C}",
    "attachmentId": null,
    "originalFilename": "photos-20261105-110153.jpg",
    "imagePath": "images/artwork_531_02.jpg"
  },
  {
    "arcgisGlobalId": "{AF8068D0-2037-4C83-9B99-06A76C68C20C}",
    "attachmentId": null,
    "originalFilename": "photos-20261105-110202.jpg",
    "imagePath": "images/artwork_531_03.jpg"
  },
  {
    "arcgisGlobalId": "{D989995E-12CE-441D-AF88-0417BDCF22FD}",
    "attachmentId": null,
    "originalFilename": "photos-20261105-114949.jpg",
    "imagePath": "images/artwork_669_01.jpg"
  },
  {
    "arcgisGlobalId": "{D989995E-12CE-441D-AF88-0417BDCF22FD}",
    "attachmentId": null,
    "originalFilename": "photos-20261105-115021.jpg",
    "imagePath": "images/artwork_669_02.jpg"
  },
  {
    "arcgisGlobalId": "{78F53B42-46C1-432F-A75E-9230D94C0533}",
    "attachmentId": null,
    "originalFilename": "photos-20261105-104300.jpg",
    "imagePath": "images/artwork_355_01.jpg"
  },
  {
    "arcgisGlobalId": "{E03437B0-4C76-4B4E-9863-4DE967BB8E65}",
    "attachmentId": null,
    "originalFilename": "photos-20261105-104906.jpg",
    "imagePath": "images/artwork_691_01.jpg"
  },
  {
    "arcgisGlobalId": "{2E1BA89E-63D6-4CBE-995D-7A4A6D4AA127}",
    "attachmentId": null,
    "originalFilename": "photos-20261105-105647.jpg",
    "imagePath": "images/artwork_117_01.jpg"
  },
  {
    "arcgisGlobalId": "{CDCE3168-2A4E-48E7-8AE7-EB6BF8EA53E0}",
    "attachmentId": null,
    "originalFilename": "photos-20261105-105714.jpg",
    "imagePath": "images/artwork_628_01.jpg"
  },
  {
    "arcgisGlobalId": "{47213C70-78C6-426B-A61C-0A24812C1CD6}",
    "attachmentId": null,
    "originalFilename": "photos-20261105-110419.jpg",
    "imagePath": "images/artwork_186_01.jpg"
  },
  {
    "arcgisGlobalId": "{11598798-62CD-44B9-8950-2083045EE5EF}",
    "attachmentId": null,
    "originalFilename": "photos-20261105-110605.jpg",
    "imagePath": "images/artwork_056_01.jpg"
  },
  {
    "arcgisGlobalId": "{EDDB028F-953C-4308-B21B-A1A065C1E4A6}",
    "attachmentId": null,
    "originalFilename": "photos-20261105-111045.jpg",
    "imagePath": "images/artwork_726_01.jpg"
  },
  {
    "arcgisGlobalId": "{025DD28E-62F1-48A8-BD48-65BC1C48D375}",
    "attachmentId": null,
    "originalFilename": "photos-20261105-112125.jpg",
    "imagePath": "images/artwork_004_01.jpg"
  },
  {
    "arcgisGlobalId": "{025DD28E-62F1-48A8-BD48-65BC1C48D375}",
    "attachmentId": null,
    "originalFilename": "photos-20261105-112130.jpg",
    "imagePath": "images/artwork_004_02.jpg"
  },
  {
    "arcgisGlobalId": "{95EAFDB8-B5B5-4E37-8CE3-321AE892DD25}",
    "attachmentId": null,
    "originalFilename": "photos-20261105-112413.jpg",
    "imagePath": "images/artwork_442_01.jpg"
  },
  {
    "arcgisGlobalId": "{95EAFDB8-B5B5-4E37-8CE3-321AE892DD25}",
    "attachmentId": null,
    "originalFilename": "photos-20261105-112418.jpg",
    "imagePath": "images/artwork_442_02.jpg"
  },
  {
    "arcgisGlobalId": "{D2183590-6D98-494D-9CCE-73CF54F3EE60}",
    "attachmentId": null,
    "originalFilename": "photos-20261105-112854.jpg",
    "imagePath": "images/artwork_644_01.jpg"
  },
  {
    "arcgisGlobalId": "{C901AD10-74F3-4AAB-9699-DB5AB7A6FBCC}",
    "attachmentId": null,
    "originalFilename": "photos-20261105-113355.jpg",
    "imagePath": "images/artwork_618_01.jpg"
  },
  {
    "arcgisGlobalId": "{7E208272-05F8-4AA9-97E1-C44C945C3DE1}",
    "attachmentId": null,
    "originalFilename": "photos-20261105-114943.jpg",
    "imagePath": "images/artwork_378_01.jpg"
  },
  {
    "arcgisGlobalId": "{E029CF4E-4546-4E5F-9118-32F25FD16D47}",
    "attachmentId": null,
    "originalFilename": "photos-20261105-115337.jpg",
    "imagePath": "images/artwork_690_01.jpg"
  },
  {
    "arcgisGlobalId": "{E029CF4E-4546-4E5F-9118-32F25FD16D47}",
    "attachmentId": null,
    "originalFilename": "photos-20261105-115341.jpg",
    "imagePath": "images/artwork_690_02.jpg"
  },
  {
    "arcgisGlobalId": "{F536709D-7B6B-4244-841D-EC1B0FDAE69D}",
    "attachmentId": null,
    "originalFilename": "photos-20261105-120802.jpg",
    "imagePath": "images/artwork_748_01.jpg"
  },
  {
    "arcgisGlobalId": "{FC55B6B1-69F9-4CA6-98E3-8D0D32004EB8}",
    "attachmentId": null,
    "originalFilename": "photos-20261110-122656.jpg",
    "imagePath": "images/artwork_774_01.jpg"
  },
  {
    "arcgisGlobalId": "{3A41D946-72B2-4C3F-A143-D59E259ACC56}",
    "attachmentId": null,
    "originalFilename": "photos-20261110-124447.jpg",
    "imagePath": "images/artwork_159_01.jpg"
  },
  {
    "arcgisGlobalId": "{8AD046F9-F0F4-429B-8328-7BC8529E9696}",
    "attachmentId": null,
    "originalFilename": "photos-20261110-124715.jpg",
    "imagePath": "images/artwork_418_01.jpg"
  },
  {
    "arcgisGlobalId": "{1F93976F-A255-492F-9AE5-E71657247C2E}",
    "attachmentId": null,
    "originalFilename": "photos-20261110-125152.jpg",
    "imagePath": "images/artwork_085_01.jpg"
  },
  {
    "arcgisGlobalId": "{2ED876F0-8020-4557-8500-A8C2B88344A5}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-115802.jpg",
    "imagePath": "images/artwork_120_01.jpg"
  },
  {
    "arcgisGlobalId": "{FE9749EE-6288-4F8C-BE32-4BAF9DD1D3EB}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-112734.jpg",
    "imagePath": "images/artwork_783_01.jpg"
  },
  {
    "arcgisGlobalId": "{7FC145BB-58C8-4CE6-9947-73F117949ABC}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-114207.jpg",
    "imagePath": "images/artwork_380_01.jpg"
  },
  {
    "arcgisGlobalId": "{0FD06CA2-71BA-4414-8D8F-33E7FA7CDFF8}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-114452.jpg",
    "imagePath": "images/artwork_047_01.jpg"
  },
  {
    "arcgisGlobalId": "{EA290E17-78C1-452B-859D-80DF3908E89C}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-115149.jpg",
    "imagePath": "images/artwork_716_01.jpg"
  },
  {
    "arcgisGlobalId": "{49424E31-DE07-4A9C-A84E-B59682FEF4C9}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-115355.jpg",
    "imagePath": "images/artwork_195_01.jpg"
  },
  {
    "arcgisGlobalId": "{9097C0C8-972B-4961-A74F-8ACEFF485B44}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-121231.jpg",
    "imagePath": "images/artwork_429_01.jpg"
  },
  {
    "arcgisGlobalId": "{C6AA1298-FF03-4D0E-89E6-1DD0615B4DBB}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-123453.jpg",
    "imagePath": "images/artwork_612_01.jpg"
  },
  {
    "arcgisGlobalId": "{822D885E-D8AE-45A1-9960-D7E5352C2CE7}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-123509.jpg",
    "imagePath": "images/artwork_388_01.jpg"
  },
  {
    "arcgisGlobalId": "{32E69126-BB5C-4774-B4B2-6005BFD59612}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-124650.jpg",
    "imagePath": "images/artwork_133_01.jpg"
  },
  {
    "arcgisGlobalId": "{58CCB3BD-B647-4AE8-99E8-8181404D91FC}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-124800.jpg",
    "imagePath": "images/artwork_240_01.jpg"
  },
  {
    "arcgisGlobalId": "{F207FE91-896C-4FB8-846E-EFFCFA6AFCA0}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-124853.jpg",
    "imagePath": "images/artwork_737_01.jpg"
  },
  {
    "arcgisGlobalId": "{F207FE91-896C-4FB8-846E-EFFCFA6AFCA0}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-124858.jpg",
    "imagePath": "images/artwork_737_02.jpg"
  },
  {
    "arcgisGlobalId": "{F8743A32-F101-48BE-B91D-B8F34C41BB4D}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-124935.jpg",
    "imagePath": "images/artwork_758_01.jpg"
  },
  {
    "arcgisGlobalId": "{71E0FC90-9890-4863-A04C-C68E3400D485}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-125351.jpg",
    "imagePath": "images/artwork_330_01.jpg"
  },
  {
    "arcgisGlobalId": "{595C3A20-11A5-454E-BBD2-8C1DE22388F0}",
    "attachmentId": null,
    "originalFilename": "photos-20261110-105915.jpg",
    "imagePath": "images/artwork_244_01.jpg"
  },
  {
    "arcgisGlobalId": "{595C3A20-11A5-454E-BBD2-8C1DE22388F0}",
    "attachmentId": null,
    "originalFilename": "photos-20261110-105919.jpg",
    "imagePath": "images/artwork_244_02.jpg"
  },
  {
    "arcgisGlobalId": "{595C3A20-11A5-454E-BBD2-8C1DE22388F0}",
    "attachmentId": null,
    "originalFilename": "photos-20261110-105923.jpg",
    "imagePath": "images/artwork_244_03.jpg"
  },
  {
    "arcgisGlobalId": "{4075EFBA-DBD4-473A-AA92-71356DFA82EE}",
    "attachmentId": null,
    "originalFilename": "photos-20261110-110341.jpg",
    "imagePath": "images/artwork_171_01.jpg"
  },
  {
    "arcgisGlobalId": "{4A3F1C57-2342-4B45-B5CE-1300A911664B}",
    "attachmentId": null,
    "originalFilename": "photos-20261110-124215.jpg",
    "imagePath": "images/artwork_201_01.jpg"
  },
  {
    "arcgisGlobalId": "{4C9B4F72-1166-4A7B-BF4A-570BA83068AF}",
    "attachmentId": null,
    "originalFilename": "photos-20261110-124326.jpg",
    "imagePath": "images/artwork_211_01.jpg"
  },
  {
    "arcgisGlobalId": "{42737E41-10E0-4253-AF0B-3281E6FED60C}",
    "attachmentId": null,
    "originalFilename": "photos-20261110-124357.jpg",
    "imagePath": "images/artwork_175_01.jpg"
  },
  {
    "arcgisGlobalId": "{643CD7AF-7CDA-4F79-BEB1-28444F2F93D0}",
    "attachmentId": null,
    "originalFilename": "photos-20261110-124522.jpg",
    "imagePath": "images/artwork_290_01.jpg"
  },
  {
    "arcgisGlobalId": "{643CD7AF-7CDA-4F79-BEB1-28444F2F93D0}",
    "attachmentId": null,
    "originalFilename": "photos-20261110-124537.jpg",
    "imagePath": "images/artwork_290_02.jpg"
  },
  {
    "arcgisGlobalId": "{643CD7AF-7CDA-4F79-BEB1-28444F2F93D0}",
    "attachmentId": null,
    "originalFilename": "photos-20261110-124555.jpg",
    "imagePath": "images/artwork_290_03.jpg"
  },
  {
    "arcgisGlobalId": "{643CD7AF-7CDA-4F79-BEB1-28444F2F93D0}",
    "attachmentId": null,
    "originalFilename": "photos-20261110-124612.jpg",
    "imagePath": "images/artwork_290_04.jpg"
  },
  {
    "arcgisGlobalId": "{B1F1F8F8-4C42-4F99-9813-BB4920C9D284}",
    "attachmentId": null,
    "originalFilename": "photos-20261110-124701.jpg",
    "imagePath": "images/artwork_542_01.jpg"
  },
  {
    "arcgisGlobalId": "{4664476D-D5F1-4826-8F5B-77BD65512626}",
    "attachmentId": null,
    "originalFilename": "photos-20261110-124741.jpg",
    "imagePath": "images/artwork_184_01.jpg"
  },
  {
    "arcgisGlobalId": "{1261FDE9-7DE0-49D2-9B97-70DDF567A4F7}",
    "attachmentId": null,
    "originalFilename": "photos-20261110-125110.jpg",
    "imagePath": "images/artwork_057_01.jpg"
  },
  {
    "arcgisGlobalId": "{DCEB3C66-84A1-40A3-846A-4144B6686FB0}",
    "attachmentId": null,
    "originalFilename": "photos-20261110-125621.jpg",
    "imagePath": "images/artwork_679_01.jpg"
  },
  {
    "arcgisGlobalId": "{4FFD1B13-2485-4248-99CE-FE51C2D72BE5}",
    "attachmentId": null,
    "originalFilename": "photos-20261110-125717.jpg",
    "imagePath": "images/artwork_220_01.jpg"
  },
  {
    "arcgisGlobalId": "{85C4ED78-9C75-432E-A9D8-417440BE39AC}",
    "attachmentId": null,
    "originalFilename": "photos-20261110-130503.jpg",
    "imagePath": "images/artwork_403_01.jpg"
  },
  {
    "arcgisGlobalId": "{5F07360A-4942-43D8-A586-32386F42C3DB}",
    "attachmentId": null,
    "originalFilename": "photos-20261110-130622.jpg",
    "imagePath": "images/artwork_262_01.jpg"
  },
  {
    "arcgisGlobalId": "{C3921844-FD99-4236-A209-9DC1E32F7482}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-113522.jpg",
    "imagePath": "images/artwork_603_01.jpg"
  },
  {
    "arcgisGlobalId": "{97695DE7-6C7A-414F-9754-0232462F75A9}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-113821.jpg",
    "imagePath": "images/artwork_449_01.jpg"
  },
  {
    "arcgisGlobalId": "{C282E4D4-C65A-4DA3-8916-28428865ADE8}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-113843.jpg",
    "imagePath": "images/artwork_600_01.jpg"
  },
  {
    "arcgisGlobalId": "{490C0E1A-8B2E-42B4-8E19-61F5DE30AB29}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-113937.jpg",
    "imagePath": "images/artwork_193_01.jpg"
  },
  {
    "arcgisGlobalId": "{B4F1C731-5600-4770-B345-288BB773C0F9}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-114527.jpg",
    "imagePath": "images/artwork_555_01.jpg"
  },
  {
    "arcgisGlobalId": "{75562597-35E4-4F12-977C-40C8446E77AC}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-115127.jpg",
    "imagePath": "images/artwork_343_01.jpg"
  },
  {
    "arcgisGlobalId": "{931DEDD7-D133-4AE8-B53E-3A8F3F81E2AF}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-115246.jpg",
    "imagePath": "images/artwork_436_01.jpg"
  },
  {
    "arcgisGlobalId": "{03A15660-F321-41D1-B392-5AFF98E79CEB}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-115308.jpg",
    "imagePath": "images/artwork_013_01.jpg"
  },
  {
    "arcgisGlobalId": "{68BB9354-7363-49AE-A7B1-C1D4D1C81269}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-115715.jpg",
    "imagePath": "images/artwork_299_01.jpg"
  },
  {
    "arcgisGlobalId": "{CCA0376B-8F45-4314-B15F-4E30D112E116}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-120833.jpg",
    "imagePath": "images/artwork_627_01.jpg"
  },
  {
    "arcgisGlobalId": "{4652E559-E820-493D-8E4C-82CCE112E373}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-120923.jpg",
    "imagePath": "images/artwork_183_01.jpg"
  },
  {
    "arcgisGlobalId": "{88C6D3DA-538F-41D7-8B39-37494FB6E256}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-121027.jpg",
    "imagePath": "images/artwork_412_01.jpg"
  },
  {
    "arcgisGlobalId": "{E98BB032-41D4-43F8-9208-693C3FD70C16}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-121040.jpg",
    "imagePath": "images/artwork_713_01.jpg"
  },
  {
    "arcgisGlobalId": "{12D0BD40-ACB9-4BEB-BA5C-D54C01124542}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-121114.jpg",
    "imagePath": "images/artwork_059_01.jpg"
  },
  {
    "arcgisGlobalId": "{48500D82-43E9-4DF9-A5B1-F0C5B2E3A881}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-121140.jpg",
    "imagePath": "images/artwork_190_01.jpg"
  },
  {
    "arcgisGlobalId": "{A43148FF-1846-45B0-AD3E-6E5FFAD00EAC}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-121204.jpg",
    "imagePath": "images/artwork_493_01.jpg"
  },
  {
    "arcgisGlobalId": "{6B46AB3B-B00D-4016-9DA2-EFF32F3816B5}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-121443.jpg",
    "imagePath": "images/artwork_314_01.jpg"
  },
  {
    "arcgisGlobalId": "{5F14CF6D-6668-4998-86D4-87E7C2E7FE28}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-121604.jpg",
    "imagePath": "images/artwork_263_01.jpg"
  },
  {
    "arcgisGlobalId": "{A91A018D-40FC-4975-B004-46D38A59F611}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-121822.jpg",
    "imagePath": "images/artwork_508_01.jpg"
  },
  {
    "arcgisGlobalId": "{B8C7743F-3571-43F6-A33A-3B20AE0959BF}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-122115.jpg",
    "imagePath": "images/artwork_568_01.jpg"
  },
  {
    "arcgisGlobalId": "{B8C7743F-3571-43F6-A33A-3B20AE0959BF}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-122120.jpg",
    "imagePath": "images/artwork_568_02.jpg"
  },
  {
    "arcgisGlobalId": "{543D7392-844D-4E73-9D43-2C64745C2A34}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-122131.jpg",
    "imagePath": "images/artwork_232_01.jpg"
  },
  {
    "arcgisGlobalId": "{ED7FB2A2-9491-4E18-8659-4EF4617CC788}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-122723.jpg",
    "imagePath": "images/artwork_725_01.jpg"
  },
  {
    "arcgisGlobalId": "{078FDE6B-DFAB-4990-AEF2-11BC1B62B853}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-122835.jpg",
    "imagePath": "images/artwork_025_01.jpg"
  },
  {
    "arcgisGlobalId": "{74CE24A5-507A-41B5-81ED-6BBADFB461AE}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-123129.jpg",
    "imagePath": "images/artwork_342_01.jpg"
  },
  {
    "arcgisGlobalId": "{74CE24A5-507A-41B5-81ED-6BBADFB461AE}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-123136.jpg",
    "imagePath": "images/artwork_342_02.jpg"
  },
  {
    "arcgisGlobalId": "{C2C7E1DF-0136-4CE8-B966-A641F575AF10}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-124010.jpg",
    "imagePath": "images/artwork_601_01.jpg"
  },
  {
    "arcgisGlobalId": "{5E7073A2-64E9-4588-92E7-5986E67070AA}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-124322.jpg",
    "imagePath": "images/artwork_258_01.jpg"
  },
  {
    "arcgisGlobalId": "{8316DDEC-F829-468C-94DD-94D800EF2D2E}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-124640.jpg",
    "imagePath": "images/artwork_390_01.jpg"
  },
  {
    "arcgisGlobalId": "{A8512DEC-6E24-4EEC-A471-48DA9BFC9D52}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-125639.jpg",
    "imagePath": "images/artwork_502_01.jpg"
  },
  {
    "arcgisGlobalId": "{F46A9E8D-31C6-4B73-839D-A80D1F63674A}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-125742.jpg",
    "imagePath": "images/artwork_744_01.jpg"
  },
  {
    "arcgisGlobalId": "{6AFC7F0A-652F-4E8B-9798-F71FA66C5816}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-130148.jpg",
    "imagePath": "images/artwork_312_01.jpg"
  },
  {
    "arcgisGlobalId": "{8D3D80D8-8033-492D-B11C-FE62F28EFB9D}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-130850.jpg",
    "imagePath": "images/artwork_422_01.jpg"
  },
  {
    "arcgisGlobalId": "{C6E397CB-D460-4B48-B0E2-5777A5FCE67F}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-131041.jpg",
    "imagePath": "images/artwork_613_01.jpg"
  },
  {
    "arcgisGlobalId": "{E463F7A5-8F52-4100-9FAD-0BDCF2A64E1F}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-131742.jpg",
    "imagePath": "images/artwork_702_01.jpg"
  },
  {
    "arcgisGlobalId": "{8450E147-F002-40E5-BA89-240084641890}",
    "attachmentId": null,
    "originalFilename": "photos-20261105-101736.jpg",
    "imagePath": "images/artwork_395_01.jpg"
  },
  {
    "arcgisGlobalId": "{A1E05A70-B3BF-46E6-8FF3-B111ED52D628}",
    "attachmentId": null,
    "originalFilename": "photos-20261105-102022.jpg",
    "imagePath": "images/artwork_487_01.jpg"
  },
  {
    "arcgisGlobalId": "{9F03BBF3-770F-493F-B41C-9538E2EABD60}",
    "attachmentId": null,
    "originalFilename": "photos-20261105-102916.jpg",
    "imagePath": "images/artwork_477_01.jpg"
  },
  {
    "arcgisGlobalId": "{61436E09-2990-4880-B4DD-B458B0B99809}",
    "attachmentId": null,
    "originalFilename": "photos-20261105-103538.jpg",
    "imagePath": "images/artwork_277_01.jpg"
  },
  {
    "arcgisGlobalId": "{61436E09-2990-4880-B4DD-B458B0B99809}",
    "attachmentId": null,
    "originalFilename": "photos-20261105-103555.jpg",
    "imagePath": "images/artwork_277_02.jpg"
  },
  {
    "arcgisGlobalId": "{45F75B84-5EE8-4084-8A69-9E4E44E009F6}",
    "attachmentId": null,
    "originalFilename": "photos-20261105-110312.jpg",
    "imagePath": "images/artwork_180_01.jpg"
  },
  {
    "arcgisGlobalId": "{CEC0C0A7-81A8-4022-AC2C-54E0668FBA42}",
    "attachmentId": null,
    "originalFilename": "photos-20261105-110327.jpg",
    "imagePath": "images/artwork_631_01.jpg"
  },
  {
    "arcgisGlobalId": "{767E6335-579C-4D40-AEEB-9B031D0A6110}",
    "attachmentId": null,
    "originalFilename": "photos-20261105-110400.jpg",
    "imagePath": "images/artwork_347_01.jpg"
  },
  {
    "arcgisGlobalId": "{6AB134E8-EC1C-45FD-A649-8DD2B63C546F}",
    "attachmentId": null,
    "originalFilename": "photos-20261105-114956.jpg",
    "imagePath": "images/artwork_311_01.jpg"
  },
  {
    "arcgisGlobalId": "{D0B80BDB-E814-4561-B01B-06E023534A3B}",
    "attachmentId": null,
    "originalFilename": "photos-20261110-113927.jpg",
    "imagePath": "images/artwork_642_01.jpg"
  },
  {
    "arcgisGlobalId": "{7C1829CD-7E94-43CE-AF5F-BC89115D0D64}",
    "attachmentId": null,
    "originalFilename": "photos-20261110-122317.jpg",
    "imagePath": "images/artwork_369_01.jpg"
  },
  {
    "arcgisGlobalId": "{8FBBE644-17DA-45BD-933A-54D1AC6EB40A}",
    "attachmentId": null,
    "originalFilename": "photos-20261110-124437.jpg",
    "imagePath": "images/artwork_426_01.jpg"
  },
  {
    "arcgisGlobalId": "{9E47A074-0593-4B3F-9EF3-029E01CF3B4E}",
    "attachmentId": null,
    "originalFilename": "photos-20261110-125328.jpg",
    "imagePath": "images/artwork_470_01.jpg"
  },
  {
    "arcgisGlobalId": "{4FF56EC8-6B69-496F-83F8-9E06B262ED52}",
    "attachmentId": null,
    "originalFilename": "photos-20261110-125357.jpg",
    "imagePath": "images/artwork_219_01.jpg"
  },
  {
    "arcgisGlobalId": "{C436C3CC-5AFD-444A-BA64-6149309EF30E}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-112304.jpg",
    "imagePath": "images/artwork_605_01.jpg"
  },
  {
    "arcgisGlobalId": "{0BFD96AA-E7C4-4B0C-BB83-9F0613E53BDC}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-112739.jpg",
    "imagePath": "images/artwork_037_01.jpg"
  },
  {
    "arcgisGlobalId": "{10F7F55A-11AE-46E4-B9B9-069B8FE487A1}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-113316.jpg",
    "imagePath": "images/artwork_053_01.jpg"
  },
  {
    "arcgisGlobalId": "{E1B4C38F-902A-4ED4-A0A1-2BA08E994C21}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-113550.jpg",
    "imagePath": "images/artwork_696_01.jpg"
  },
  {
    "arcgisGlobalId": "{E1B4C38F-902A-4ED4-A0A1-2BA08E994C21}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-113559.jpg",
    "imagePath": "images/artwork_696_02.jpg"
  },
  {
    "arcgisGlobalId": "{F59CF3EE-69A3-4DFE-9DBC-3A67BF435AC2}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-114213.jpg",
    "imagePath": "images/artwork_749_01.jpg"
  },
  {
    "arcgisGlobalId": "{AC24C918-EC43-4705-A575-EFBA910F0232}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-114411.jpg",
    "imagePath": "images/artwork_519_01.jpg"
  },
  {
    "arcgisGlobalId": "{4A42C5C6-3728-433A-B901-7636FCB805FD}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-114445.jpg",
    "imagePath": "images/artwork_202_01.jpg"
  },
  {
    "arcgisGlobalId": "{DE19B876-9D9A-481D-8CB0-5485C42D27B5}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-114814.jpg",
    "imagePath": "images/artwork_682_01.jpg"
  },
  {
    "arcgisGlobalId": "{B6963ECF-D608-4283-AA39-D4C8C47DB8DA}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-114938.jpg",
    "imagePath": "images/artwork_560_01.jpg"
  },
  {
    "arcgisGlobalId": "{9E663F8C-5EF8-43D4-A2AB-80F630B2D916}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-115003.jpg",
    "imagePath": "images/artwork_471_01.jpg"
  },
  {
    "arcgisGlobalId": "{9AEECB8D-37C2-42CD-B0DF-C7B4224769E0}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-115023.jpg",
    "imagePath": "images/artwork_459_01.jpg"
  },
  {
    "arcgisGlobalId": "{9CD4BF04-8E94-4EE1-A05C-63F90C16DEFF}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-115159.jpg",
    "imagePath": "images/artwork_465_01.jpg"
  },
  {
    "arcgisGlobalId": "{93913CC4-7246-44C1-AB94-D5AEA73C732D}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-115225.jpg",
    "imagePath": "images/artwork_438_01.jpg"
  },
  {
    "arcgisGlobalId": "{FF0BD287-235B-4E74-A16E-B0113F4733C5}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-115641.jpg",
    "imagePath": "images/artwork_786_01.jpg"
  },
  {
    "arcgisGlobalId": "{BD2C3C79-E966-488D-99BD-50E72EEE5CD5}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-115724.jpg",
    "imagePath": "images/artwork_585_01.jpg"
  },
  {
    "arcgisGlobalId": "{08124E77-B778-46EC-985A-24F83F074482}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-121045.jpg",
    "imagePath": "images/artwork_028_01.jpg"
  },
  {
    "arcgisGlobalId": "{08124E77-B778-46EC-985A-24F83F074482}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-121052.jpg",
    "imagePath": "images/artwork_028_02.jpg"
  },
  {
    "arcgisGlobalId": "{08124E77-B778-46EC-985A-24F83F074482}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-121059.jpg",
    "imagePath": "images/artwork_028_03.jpg"
  },
  {
    "arcgisGlobalId": "{317695C9-18D7-436D-BCBF-D980E360D8B6}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-121313.jpg",
    "imagePath": "images/artwork_126_01.jpg"
  },
  {
    "arcgisGlobalId": "{B982E952-92A3-4A54-9AE8-670E26904676}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-121412.jpg",
    "imagePath": "images/artwork_572_01.jpg"
  },
  {
    "arcgisGlobalId": "{FFE3F2DA-E84A-4ADB-B750-C419212771A8}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-121432.jpg",
    "imagePath": "images/artwork_789_01.jpg"
  },
  {
    "arcgisGlobalId": "{D3512E37-2C1F-45FC-B6CD-8D0F5C370ADA}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-124928.jpg",
    "imagePath": "images/artwork_647_01.jpg"
  },
  {
    "arcgisGlobalId": "{D3512E37-2C1F-45FC-B6CD-8D0F5C370ADA}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-124933.jpg",
    "imagePath": "images/artwork_647_02.jpg"
  },
  {
    "arcgisGlobalId": "{D3512E37-2C1F-45FC-B6CD-8D0F5C370ADA}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-124942.jpg",
    "imagePath": "images/artwork_647_03.jpg"
  },
  {
    "arcgisGlobalId": "{D3512E37-2C1F-45FC-B6CD-8D0F5C370ADA}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-124951.jpg",
    "imagePath": "images/artwork_647_04.jpg"
  },
  {
    "arcgisGlobalId": "{D3512E37-2C1F-45FC-B6CD-8D0F5C370ADA}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-125001.jpg",
    "imagePath": "images/artwork_647_05.jpg"
  },
  {
    "arcgisGlobalId": "{D3512E37-2C1F-45FC-B6CD-8D0F5C370ADA}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-125008.jpg",
    "imagePath": "images/artwork_647_06.jpg"
  },
  {
    "arcgisGlobalId": "{DD0C8833-C020-4DFC-89F9-F5D834C1475F}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-125801.jpg",
    "imagePath": "images/artwork_681_01.jpg"
  },
  {
    "arcgisGlobalId": "{96754920-043E-43E7-B3A6-7D91F10A1B1E}",
    "attachmentId": null,
    "originalFilename": "photos-20261111-130228.jpg",
    "imagePath": "images/artwork_446_01.jpg"
  },
  {
    "arcgisGlobalId": "{B346215D-6F7E-4A89-AE8E-59D373A3C382}",
    "attachmentId": null,
    "originalFilename": "photos-20261117-134344.jpg",
    "imagePath": "images/artwork_549_01.jpg"
  },
  {
    "arcgisGlobalId": "{096E4FE9-B890-452A-8730-0B1720739255}",
    "attachmentId": null,
    "originalFilename": "photos-20261117-145150.jpg",
    "imagePath": "images/artwork_032_01.jpg"
  },
  {
    "arcgisGlobalId": "{096E4FE9-B890-452A-8730-0B1720739255}",
    "attachmentId": null,
    "originalFilename": "photos-20261117-145206.jpg",
    "imagePath": "images/artwork_032_02.jpg"
  },
  {
    "arcgisGlobalId": "{A286B3F5-85AE-4DF6-BDAC-07F463DE3D3E}",
    "attachmentId": null,
    "originalFilename": "photos-20261117-145610.jpg",
    "imagePath": "images/artwork_490_01.jpg"
  },
  {
    "arcgisGlobalId": "{A9419F25-5C36-4B4D-B31E-CDEFA76A0E6D}",
    "attachmentId": null,
    "originalFilename": "photos-20261117-132617.jpg",
    "imagePath": "images/artwork_509_01.jpg"
  },
  {
    "arcgisGlobalId": "{F00A61BF-BAFA-42C2-BE09-D22DE1D86B77}",
    "attachmentId": null,
    "originalFilename": "photos-20261117-134221.jpg",
    "imagePath": "images/artwork_732_01.jpg"
  },
  {
    "arcgisGlobalId": "{224696F2-A686-40C4-8381-42676C821E3E}",
    "attachmentId": null,
    "originalFilename": "photos-20261117-144721.jpg",
    "imagePath": "images/artwork_088_01.jpg"
  },
  {
    "arcgisGlobalId": "{1AF1230A-A91E-4401-A771-A91F8BE17DA8}",
    "attachmentId": null,
    "originalFilename": "photos-20261117-144737.jpg",
    "imagePath": "images/artwork_075_01.jpg"
  },
  {
    "arcgisGlobalId": "{6A42E0E2-92CC-4426-AB5D-FB251BBF647A}",
    "attachmentId": null,
    "originalFilename": "photos-20261117-144808.jpg",
    "imagePath": "images/artwork_308_01.jpg"
  },
  {
    "arcgisGlobalId": "{61C0AC56-4748-464B-8117-6363D002C414}",
    "attachmentId": null,
    "originalFilename": "photos-20261117-144830.jpg",
    "imagePath": "images/artwork_279_01.jpg"
  },
  {
    "arcgisGlobalId": "{F89ECA17-EF2C-4B19-9A3E-DAA5218A9188}",
    "attachmentId": null,
    "originalFilename": "photos-20261117-144843.jpg",
    "imagePath": "images/artwork_760_01.jpg"
  },
  {
    "arcgisGlobalId": "{5A8DB99F-FA2D-4673-B517-7293A75EF132}",
    "attachmentId": null,
    "originalFilename": "photos-20261117-144932.jpg",
    "imagePath": "images/artwork_248_01.jpg"
  },
  {
    "arcgisGlobalId": "{476B750B-2830-4669-A762-47C0CBF18895}",
    "attachmentId": null,
    "originalFilename": "photos-20261117-145006.jpg",
    "imagePath": "images/artwork_187_01.jpg"
  },
  {
    "arcgisGlobalId": "{2375A13D-7C37-43C6-8D0E-6E52CEB3B34D}",
    "attachmentId": null,
    "originalFilename": "photos-20261117-145650.jpg",
    "imagePath": "images/artwork_092_01.jpg"
  },
  {
    "arcgisGlobalId": "{5F835D83-7F68-4930-916C-8D8430971C56}",
    "attachmentId": null,
    "originalFilename": "photos-20261117-145752.jpg",
    "imagePath": "images/artwork_266_01.jpg"
  },
  {
    "arcgisGlobalId": "{4AFFC815-9DB9-4A07-BCD1-15038AF77E0A}",
    "attachmentId": null,
    "originalFilename": "photos-20261117-133609.jpg",
    "imagePath": "images/artwork_205_01.jpg"
  },
  {
    "arcgisGlobalId": "{F204D0B0-AEC8-4BBA-AB06-50F6227418E3}",
    "attachmentId": null,
    "originalFilename": "photos-20261117-133953.jpg",
    "imagePath": "images/artwork_736_01.jpg"
  },
  {
    "arcgisGlobalId": "{661743A8-DC7D-41BA-B30E-4D01F1884312}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-082918.jpg",
    "imagePath": "images/artwork_294_01.jpg"
  },
  {
    "arcgisGlobalId": "{06A56705-EC23-473A-836C-F4ABF834A2B0}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-094900.jpg",
    "imagePath": "images/artwork_021_01.jpg"
  },
  {
    "arcgisGlobalId": "{CEF6CB2D-8745-49C4-94F2-E27F2ED0EDE5}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-085301.jpg",
    "imagePath": "images/artwork_633_01.jpg"
  },
  {
    "arcgisGlobalId": "{11145D7C-76D3-4E52-8165-E32EB453D15B}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-085456.jpg",
    "imagePath": "images/artwork_054_01.jpg"
  },
  {
    "arcgisGlobalId": "{D4E0EF93-2526-4042-A4E2-2500829CAF11}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-085636.jpg",
    "imagePath": "images/artwork_652_01.jpg"
  },
  {
    "arcgisGlobalId": "{D4E0EF93-2526-4042-A4E2-2500829CAF11}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-085641.jpg",
    "imagePath": "images/artwork_652_02.jpg"
  },
  {
    "arcgisGlobalId": "{D4E0EF93-2526-4042-A4E2-2500829CAF11}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-085649.jpg",
    "imagePath": "images/artwork_652_03.jpg"
  },
  {
    "arcgisGlobalId": "{D4E0EF93-2526-4042-A4E2-2500829CAF11}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-085701.jpg",
    "imagePath": "images/artwork_652_04.jpg"
  },
  {
    "arcgisGlobalId": "{3626AABF-E1DF-4C1D-A633-1B8337804EBD}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-093114.jpg",
    "imagePath": "images/artwork_143_01.jpg"
  },
  {
    "arcgisGlobalId": "{38BC11CB-00DD-404F-879B-FC9683D7CC53}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-093657.jpg",
    "imagePath": "images/artwork_152_01.jpg"
  },
  {
    "arcgisGlobalId": "{49E7A780-D41B-40A9-BCCE-19E64CC60DD1}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-101044.jpg",
    "imagePath": "images/artwork_199_01.jpg"
  },
  {
    "arcgisGlobalId": "{C2234E03-468D-4DC1-A1F4-090BCE04DA2A}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-101203.jpg",
    "imagePath": "images/artwork_598_01.jpg"
  },
  {
    "arcgisGlobalId": "{D5637092-1397-438B-8009-FD53897253C6}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-101317.jpg",
    "imagePath": "images/artwork_656_01.jpg"
  },
  {
    "arcgisGlobalId": "{07CD26D7-A196-463A-B415-0C5E108D6B69}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-102622.jpg",
    "imagePath": "images/artwork_027_01.jpg"
  },
  {
    "arcgisGlobalId": "{DA43EB28-3742-4E2A-8BEF-35F68C6363BB}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-104438.jpg",
    "imagePath": "images/artwork_673_01.jpg"
  },
  {
    "arcgisGlobalId": "{851E75E5-A465-48D8-89D0-C43C007DAAE6}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-104535.jpg",
    "imagePath": "images/artwork_399_01.jpg"
  },
  {
    "arcgisGlobalId": "{F6BCD287-4322-4350-90FD-F004C9CDD374}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-105353.jpg",
    "imagePath": "images/artwork_752_01.jpg"
  },
  {
    "arcgisGlobalId": "{4F0277DE-436F-49E1-A354-A4AD9375AB5D}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-105648.jpg",
    "imagePath": "images/artwork_215_01.jpg"
  },
  {
    "arcgisGlobalId": "{77A86955-5CEE-46E2-9552-9D86F6415777}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-105740.jpg",
    "imagePath": "images/artwork_350_01.jpg"
  },
  {
    "arcgisGlobalId": "{53079556-E470-477C-8AC3-76D02EED2D33}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-111420.jpg",
    "imagePath": "images/artwork_228_01.jpg"
  },
  {
    "arcgisGlobalId": "{DCFC7FCC-0703-476B-AB25-2E7B51688C7B}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-111753.jpg",
    "imagePath": "images/artwork_680_01.jpg"
  },
  {
    "arcgisGlobalId": "{DAA23ECA-68A2-4CE9-B763-CF9422FE0956}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-112114.jpg",
    "imagePath": "images/artwork_674_01.jpg"
  },
  {
    "arcgisGlobalId": "{DAA23ECA-68A2-4CE9-B763-CF9422FE0956}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-112119.jpg",
    "imagePath": "images/artwork_674_02.jpg"
  },
  {
    "arcgisGlobalId": "{B992B29C-6518-4DDE-9791-21C7C1B2D489}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-112526.jpg",
    "imagePath": "images/artwork_573_01.jpg"
  },
  {
    "arcgisGlobalId": "{B992B29C-6518-4DDE-9791-21C7C1B2D489}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-112529.jpg",
    "imagePath": "images/artwork_573_02.jpg"
  },
  {
    "arcgisGlobalId": "{B992B29C-6518-4DDE-9791-21C7C1B2D489}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-112550.jpg",
    "imagePath": "images/artwork_573_03.jpg"
  },
  {
    "arcgisGlobalId": "{387CB450-4559-427C-BAA9-E306D76DBECA}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-112913.jpg",
    "imagePath": "images/artwork_151_01.jpg"
  },
  {
    "arcgisGlobalId": "{8DDF5798-83B2-49B9-9C37-E6A391DCBAF6}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-113444.jpg",
    "imagePath": "images/artwork_423_01.jpg"
  },
  {
    "arcgisGlobalId": "{916A226D-F1C2-4252-9552-BEB45BFD5D5C}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-113553.jpg",
    "imagePath": "images/artwork_432_01.jpg"
  },
  {
    "arcgisGlobalId": "{B0C85555-15AB-431B-A38A-1E6C914D6A93}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-113750.jpg",
    "imagePath": "images/artwork_538_01.jpg"
  },
  {
    "arcgisGlobalId": "{1002C0A5-A770-4754-996D-160C6265E183}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-082426.jpg",
    "imagePath": "images/artwork_049_01.jpg"
  },
  {
    "arcgisGlobalId": "{83B1D0D5-7490-4B24-A1C6-2D9F537837A3}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-082634.jpg",
    "imagePath": "images/artwork_392_01.jpg"
  },
  {
    "arcgisGlobalId": "{B42B0E6F-126B-4F45-B71F-F8538F2ACA1B}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-082730.jpg",
    "imagePath": "images/artwork_554_01.jpg"
  },
  {
    "arcgisGlobalId": "{A2A10996-D36B-44AA-877B-AF12B678BABE}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-082837.jpg",
    "imagePath": "images/artwork_491_01.jpg"
  },
  {
    "arcgisGlobalId": "{A2A10996-D36B-44AA-877B-AF12B678BABE}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-082843.jpg",
    "imagePath": "images/artwork_491_02.jpg"
  },
  {
    "arcgisGlobalId": "{7402A14E-43BF-4E9A-8A60-E8CB8FAE916B}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-084014.jpg",
    "imagePath": "images/artwork_337_01.jpg"
  },
  {
    "arcgisGlobalId": "{B0B65535-D9A7-458D-9E7F-19C084AAFB94}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-084430.jpg",
    "imagePath": "images/artwork_537_01.jpg"
  },
  {
    "arcgisGlobalId": "{FBB80E89-3315-4953-A7BA-2D7F19233172}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-085558.jpg",
    "imagePath": "images/artwork_772_01.jpg"
  },
  {
    "arcgisGlobalId": "{09A9384C-CBB0-46A4-BA89-BD66133989F6}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-085633.jpg",
    "imagePath": "images/artwork_033_01.jpg"
  },
  {
    "arcgisGlobalId": "{8FF6D082-2E60-4F78-9759-0840032F184F}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-085853.jpg",
    "imagePath": "images/artwork_427_01.jpg"
  },
  {
    "arcgisGlobalId": "{8FF6D082-2E60-4F78-9759-0840032F184F}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-085904.jpg",
    "imagePath": "images/artwork_427_02.jpg"
  },
  {
    "arcgisGlobalId": "{D64132F1-83DE-4C52-8A4A-5646D381CB5D}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-090444.jpg",
    "imagePath": "images/artwork_659_01.jpg"
  },
  {
    "arcgisGlobalId": "{44EA1B29-D64C-4EA0-B3CC-EC68C5511A8E}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-092444.jpg",
    "imagePath": "images/artwork_178_01.jpg"
  },
  {
    "arcgisGlobalId": "{44EA1B29-D64C-4EA0-B3CC-EC68C5511A8E}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-092455.jpg",
    "imagePath": "images/artwork_178_02.jpg"
  },
  {
    "arcgisGlobalId": "{5AAE9FEA-273F-45AD-8FFB-20CF1EF8ED50}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-092900.jpg",
    "imagePath": "images/artwork_249_01.jpg"
  },
  {
    "arcgisGlobalId": "{9CEA139D-210A-46FA-8AE6-D234F0E43F49}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-093036.jpg",
    "imagePath": "images/artwork_466_01.jpg"
  },
  {
    "arcgisGlobalId": "{98D5EF8A-A207-4D2A-B4C7-A92763C335AD}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-093152.jpg",
    "imagePath": "images/artwork_452_01.jpg"
  },
  {
    "arcgisGlobalId": "{98D5EF8A-A207-4D2A-B4C7-A92763C335AD}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-093202.jpg",
    "imagePath": "images/artwork_452_02.jpg"
  },
  {
    "arcgisGlobalId": "{02CAF441-15C1-473C-94AA-64A13D714084}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-093311.jpg",
    "imagePath": "images/artwork_007_01.jpg"
  },
  {
    "arcgisGlobalId": "{39E95CF0-B0A3-44F7-85C5-3ED38116C211}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-093505.jpg",
    "imagePath": "images/artwork_158_01.jpg"
  },
  {
    "arcgisGlobalId": "{39E95CF0-B0A3-44F7-85C5-3ED38116C211}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-093510.jpg",
    "imagePath": "images/artwork_158_02.jpg"
  },
  {
    "arcgisGlobalId": "{7CE19088-6DD9-4630-B976-06D6DF97BE37}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-093726.jpg",
    "imagePath": "images/artwork_373_01.jpg"
  },
  {
    "arcgisGlobalId": "{09153F77-C63E-4B6B-B2A5-C9A201C4E1AB}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-093807.jpg",
    "imagePath": "images/artwork_031_01.jpg"
  },
  {
    "arcgisGlobalId": "{09153F77-C63E-4B6B-B2A5-C9A201C4E1AB}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-093816.jpg",
    "imagePath": "images/artwork_031_02.jpg"
  },
  {
    "arcgisGlobalId": "{09153F77-C63E-4B6B-B2A5-C9A201C4E1AB}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-093822.jpg",
    "imagePath": "images/artwork_031_03.jpg"
  },
  {
    "arcgisGlobalId": "{09153F77-C63E-4B6B-B2A5-C9A201C4E1AB}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-093830.jpg",
    "imagePath": "images/artwork_031_04.jpg"
  },
  {
    "arcgisGlobalId": "{ACE23CB5-E9CF-4C29-9E83-160F05F6027F}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-094718.jpg",
    "imagePath": "images/artwork_521_01.jpg"
  },
  {
    "arcgisGlobalId": "{660840D4-AA6D-49D3-A15D-BD0227114587}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-094809.jpg",
    "imagePath": "images/artwork_293_01.jpg"
  },
  {
    "arcgisGlobalId": "{2353F9B1-D47D-4B74-BB3B-BE9DAC89DBE6}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-094851.jpg",
    "imagePath": "images/artwork_091_01.jpg"
  },
  {
    "arcgisGlobalId": "{8A4BF66F-5762-407D-998F-55CD9EEF17BD}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-095158.jpg",
    "imagePath": "images/artwork_416_01.jpg"
  },
  {
    "arcgisGlobalId": "{BA35B315-515F-4AC7-A75C-152549E3D255}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-100031.jpg",
    "imagePath": "images/artwork_575_01.jpg"
  },
  {
    "arcgisGlobalId": "{66629399-B0BC-43B3-8A41-D0A16026905E}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-073638.jpg",
    "imagePath": "images/artwork_296_01.jpg"
  },
  {
    "arcgisGlobalId": "{85BCF5D2-87FB-46C5-9780-27B76062CCFB}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-100057.jpg",
    "imagePath": "images/artwork_402_01.jpg"
  },
  {
    "arcgisGlobalId": "{6032BE4B-D26E-4785-BAA0-E1849863C1DF}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-100512.jpg",
    "imagePath": "images/artwork_269_01.jpg"
  },
  {
    "arcgisGlobalId": "{6032BE4B-D26E-4785-BAA0-E1849863C1DF}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-100519.jpg",
    "imagePath": "images/artwork_269_02.jpg"
  },
  {
    "arcgisGlobalId": "{4A5B06B2-C3EE-46A6-9364-BA4DB644A79E}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-074200.jpg",
    "imagePath": "images/artwork_203_01.jpg"
  },
  {
    "arcgisGlobalId": "{58F415DB-EAEA-4C56-B0BC-E57A7508C7DD}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-100755.jpg",
    "imagePath": "images/artwork_241_01.jpg"
  },
  {
    "arcgisGlobalId": "{D0C5AD36-801C-4622-B410-041395AA0688}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-101232.jpg",
    "imagePath": "images/artwork_643_01.jpg"
  },
  {
    "arcgisGlobalId": "{CF435485-F6F9-4D17-A687-5D65D44D10CE}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-101304.jpg",
    "imagePath": "images/artwork_636_01.jpg"
  },
  {
    "arcgisGlobalId": "{364097D7-93EB-4C6A-AA68-49D2A5B97DEF}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-101328.jpg",
    "imagePath": "images/artwork_144_01.jpg"
  },
  {
    "arcgisGlobalId": "{C0ED3E1A-65F2-412C-AA92-1BF43247D828}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-074741.jpg",
    "imagePath": "images/artwork_596_01.jpg"
  },
  {
    "arcgisGlobalId": "{C971D641-9339-4EC4-9CAB-28CF035EFB68}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-101347.jpg",
    "imagePath": "images/artwork_619_01.jpg"
  },
  {
    "arcgisGlobalId": "{7E1920B7-6C6E-4CD6-A680-FFBBB0B65C80}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-101903.jpg",
    "imagePath": "images/artwork_377_01.jpg"
  },
  {
    "arcgisGlobalId": "{7E1920B7-6C6E-4CD6-A680-FFBBB0B65C80}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-101913.jpg",
    "imagePath": "images/artwork_377_02.jpg"
  },
  {
    "arcgisGlobalId": "{1C5DF56B-260B-4357-965B-B826E759B140}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-102016.jpg",
    "imagePath": "images/artwork_078_01.jpg"
  },
  {
    "arcgisGlobalId": "{B9788472-7A5E-4269-BF54-87A837468F76}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-102135.jpg",
    "imagePath": "images/artwork_571_01.jpg"
  },
  {
    "arcgisGlobalId": "{7D9EFB8F-7219-4BBF-8A4A-17A338C78DEE}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-102346.jpg",
    "imagePath": "images/artwork_376_01.jpg"
  },
  {
    "arcgisGlobalId": "{299BF3C0-CF9F-428C-984A-1A41A651624B}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-102814.jpg",
    "imagePath": "images/artwork_104_01.jpg"
  },
  {
    "arcgisGlobalId": "{D3718472-9188-4D76-B3A6-182F9230EA7F}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-103002.jpg",
    "imagePath": "images/artwork_648_01.jpg"
  },
  {
    "arcgisGlobalId": "{B40D0C88-149A-4070-856F-855586E6C40E}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-103457.jpg",
    "imagePath": "images/artwork_551_01.jpg"
  },
  {
    "arcgisGlobalId": "{E8C25229-B5C2-45F9-91ED-DAEAE7E8B74D}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-074909.jpg",
    "imagePath": "images/artwork_711_01.jpg"
  },
  {
    "arcgisGlobalId": "{BA2D2B77-6D71-40E1-9E5B-493F89943576}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-075022.jpg",
    "imagePath": "images/artwork_574_01.jpg"
  },
  {
    "arcgisGlobalId": "{62D6674C-BAEC-4F8E-8B3D-AD4D575FF663}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-075337.jpg",
    "imagePath": "images/artwork_284_01.jpg"
  },
  {
    "arcgisGlobalId": "{AF57EBBB-EDF7-4FAD-9158-96178AD63917}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-075600.jpg",
    "imagePath": "images/artwork_529_01.jpg"
  },
  {
    "arcgisGlobalId": "{9E987EFE-BCF7-4D4C-9D89-28CF0A895212}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-080130.jpg",
    "imagePath": "images/artwork_473_01.jpg"
  },
  {
    "arcgisGlobalId": "{92976540-C905-4EB9-A29A-494491E64891}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-080422.jpg",
    "imagePath": "images/artwork_435_01.jpg"
  },
  {
    "arcgisGlobalId": "{39CDF230-F286-485D-AE35-DBD9AB8BFE56}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-080626.jpg",
    "imagePath": "images/artwork_157_01.jpg"
  },
  {
    "arcgisGlobalId": "{9D67B3BD-B380-48A2-BDE3-F5A526416549}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-080818.jpg",
    "imagePath": "images/artwork_469_01.jpg"
  },
  {
    "arcgisGlobalId": "{F4C85C5F-A049-4C34-A5E8-AF64640C00BB}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-082906.jpg",
    "imagePath": "images/artwork_745_01.jpg"
  },
  {
    "arcgisGlobalId": "{F2D1315C-CF0B-4363-83DD-971047F3833C}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-083110.jpg",
    "imagePath": "images/artwork_739_01.jpg"
  },
  {
    "arcgisGlobalId": "{65F6B704-974A-41A0-ACCF-14851EF644BA}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-085500.jpg",
    "imagePath": "images/artwork_292_01.jpg"
  },
  {
    "arcgisGlobalId": "{5EC12F1A-48C9-41E9-A7C0-16DF772B48CB}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-090203.jpg",
    "imagePath": "images/artwork_261_01.jpg"
  },
  {
    "arcgisGlobalId": "{5EC12F1A-48C9-41E9-A7C0-16DF772B48CB}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-090224.jpg",
    "imagePath": "images/artwork_261_02.jpg"
  },
  {
    "arcgisGlobalId": "{5EC12F1A-48C9-41E9-A7C0-16DF772B48CB}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-090249.jpg",
    "imagePath": "images/artwork_261_03.jpg"
  },
  {
    "arcgisGlobalId": "{5EC12F1A-48C9-41E9-A7C0-16DF772B48CB}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-090312.jpg",
    "imagePath": "images/artwork_261_04.jpg"
  },
  {
    "arcgisGlobalId": "{E9F761C2-6E56-481C-90A2-3A6C55D366D2}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-093217.jpg",
    "imagePath": "images/artwork_715_01.jpg"
  },
  {
    "arcgisGlobalId": "{ECF36F06-0BE4-4741-AD34-1CC56BBD40A8}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-093235.jpg",
    "imagePath": "images/artwork_724_01.jpg"
  },
  {
    "arcgisGlobalId": "{0A4D2AA8-2485-44EC-B08B-D623D528ED2A}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-093757.jpg",
    "imagePath": "images/artwork_034_01.jpg"
  },
  {
    "arcgisGlobalId": "{0A4D2AA8-2485-44EC-B08B-D623D528ED2A}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-093801.jpg",
    "imagePath": "images/artwork_034_02.jpg"
  },
  {
    "arcgisGlobalId": "{0A4D2AA8-2485-44EC-B08B-D623D528ED2A}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-093809.jpg",
    "imagePath": "images/artwork_034_03.jpg"
  },
  {
    "arcgisGlobalId": "{0A4D2AA8-2485-44EC-B08B-D623D528ED2A}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-093816.jpg",
    "imagePath": "images/artwork_034_04.jpg"
  },
  {
    "arcgisGlobalId": "{0A4D2AA8-2485-44EC-B08B-D623D528ED2A}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-093823.jpg",
    "imagePath": "images/artwork_034_05.jpg"
  },
  {
    "arcgisGlobalId": "{0A4D2AA8-2485-44EC-B08B-D623D528ED2A}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-093828.jpg",
    "imagePath": "images/artwork_034_06.jpg"
  },
  {
    "arcgisGlobalId": "{0A4D2AA8-2485-44EC-B08B-D623D528ED2A}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-093838.jpg",
    "imagePath": "images/artwork_034_07.jpg"
  },
  {
    "arcgisGlobalId": "{0A4D2AA8-2485-44EC-B08B-D623D528ED2A}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-093844.jpg",
    "imagePath": "images/artwork_034_08.jpg"
  },
  {
    "arcgisGlobalId": "{0A4D2AA8-2485-44EC-B08B-D623D528ED2A}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-093907.jpg",
    "imagePath": "images/artwork_034_09.jpg"
  },
  {
    "arcgisGlobalId": "{11181451-D985-4683-9AB5-98E530EA3F83}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-094541.jpg",
    "imagePath": "images/artwork_055_01.jpg"
  },
  {
    "arcgisGlobalId": "{4636E353-3E46-42D2-9364-FE318942ECF1}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-094907.jpg",
    "imagePath": "images/artwork_182_01.jpg"
  },
  {
    "arcgisGlobalId": "{DF54E74F-7007-461A-ACAF-E69AC4AFC6B7}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-095022.jpg",
    "imagePath": "images/artwork_686_01.jpg"
  },
  {
    "arcgisGlobalId": "{992E9349-DFB9-4F98-9457-DFAD0CA703B0}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-095148.jpg",
    "imagePath": "images/artwork_455_01.jpg"
  },
  {
    "arcgisGlobalId": "{5543C792-7A1F-43E0-B686-23DC856FA742}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-095833.jpg",
    "imagePath": "images/artwork_239_01.jpg"
  },
  {
    "arcgisGlobalId": "{BBFE4BA3-5FA5-44B6-AECC-D648AC17E4E5}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-100525.jpg",
    "imagePath": "images/artwork_581_01.jpg"
  },
  {
    "arcgisGlobalId": "{C5AE153A-C122-4C16-904B-30E3ABE33F97}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-101023.jpg",
    "imagePath": "images/artwork_609_01.jpg"
  },
  {
    "arcgisGlobalId": "{FF6A176C-1701-49EB-A465-3BA0D5704880}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-081913.jpg",
    "imagePath": "images/artwork_788_01.jpg"
  },
  {
    "arcgisGlobalId": "{6C3606D1-B71F-4F20-9423-AFEF4ED80F4C}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-082859.jpg",
    "imagePath": "images/artwork_318_01.jpg"
  },
  {
    "arcgisGlobalId": "{4965E862-AAE7-471C-B387-43752BB842C4}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-083338.jpg",
    "imagePath": "images/artwork_196_01.jpg"
  },
  {
    "arcgisGlobalId": "{4965E862-AAE7-471C-B387-43752BB842C4}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-083407.jpg",
    "imagePath": "images/artwork_196_02.jpg"
  },
  {
    "arcgisGlobalId": "{A1173DA9-EDB1-4980-84D2-67B2D5B765C5}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-084042.jpg",
    "imagePath": "images/artwork_484_01.jpg"
  },
  {
    "arcgisGlobalId": "{822815DC-0586-45D0-93AA-D7B7496CD25F}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-084637.jpg",
    "imagePath": "images/artwork_387_01.jpg"
  },
  {
    "arcgisGlobalId": "{8450CB6A-2B9C-4F4B-820D-C09D94E561DF}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-085024.jpg",
    "imagePath": "images/artwork_394_01.jpg"
  },
  {
    "arcgisGlobalId": "{A017BE2C-125D-42D8-A440-30D54EAC6CD4}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-085552.jpg",
    "imagePath": "images/artwork_482_01.jpg"
  },
  {
    "arcgisGlobalId": "{7BEADDDB-465B-4051-A057-25CA5FE5ED14}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-085813.jpg",
    "imagePath": "images/artwork_367_01.jpg"
  },
  {
    "arcgisGlobalId": "{69660F78-2039-460A-9F7A-96E486E0AB5F}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-085848.jpg",
    "imagePath": "images/artwork_302_01.jpg"
  },
  {
    "arcgisGlobalId": "{4C387B25-B23C-4739-94AD-2715114841DB}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-090110.jpg",
    "imagePath": "images/artwork_208_01.jpg"
  },
  {
    "arcgisGlobalId": "{03639DC4-35F7-4485-97F1-C75E570D1D6B}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-090209.jpg",
    "imagePath": "images/artwork_012_01.jpg"
  },
  {
    "arcgisGlobalId": "{2CD9DAE9-EE8A-4BE1-80AE-61B3603FE02A}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-090249.jpg",
    "imagePath": "images/artwork_114_01.jpg"
  },
  {
    "arcgisGlobalId": "{1614A432-A5AA-4818-BE74-87C54DB719C1}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-091422.jpg",
    "imagePath": "images/artwork_068_01.jpg"
  },
  {
    "arcgisGlobalId": "{AFDD60A2-6ED1-4D24-A959-21B47D8FA233}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-092348.jpg",
    "imagePath": "images/artwork_533_01.jpg"
  },
  {
    "arcgisGlobalId": "{0DF150A3-9C48-4DBB-AF97-7134A76FE80E}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-092536.jpg",
    "imagePath": "images/artwork_043_01.jpg"
  },
  {
    "arcgisGlobalId": "{39BA48B6-2BA2-477D-937D-60A353281296}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-092752.jpg",
    "imagePath": "images/artwork_156_01.jpg"
  },
  {
    "arcgisGlobalId": "{FB684C3C-3514-4568-B3C8-1B5D123AEE00}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-093227.jpg",
    "imagePath": "images/artwork_771_01.jpg"
  },
  {
    "arcgisGlobalId": "{5F96B420-9B24-4581-859C-505662288FCE}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-093635.jpg",
    "imagePath": "images/artwork_268_01.jpg"
  },
  {
    "arcgisGlobalId": "{954ECF83-ADE0-4A0F-8C37-1B28577A612C}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-093729.jpg",
    "imagePath": "images/artwork_440_01.jpg"
  },
  {
    "arcgisGlobalId": "{68C21C81-2E17-4BA0-8369-B0D29680C429}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-094258.jpg",
    "imagePath": "images/artwork_300_01.jpg"
  },
  {
    "arcgisGlobalId": "{22798D85-B616-43A9-8CA2-5BAD291B4ABC}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-094645.jpg",
    "imagePath": "images/artwork_089_01.jpg"
  },
  {
    "arcgisGlobalId": "{64181AF6-A51A-4D34-AE37-EB89A1B96989}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-100118.jpg",
    "imagePath": "images/artwork_289_01.jpg"
  },
  {
    "arcgisGlobalId": "{700DA2DC-D949-4A84-A4C1-7D57CBE13556}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-100300.jpg",
    "imagePath": "images/artwork_325_01.jpg"
  },
  {
    "arcgisGlobalId": "{F9E97A0F-5E39-4EFE-8E15-6A4365E864F8}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-100706.jpg",
    "imagePath": "images/artwork_767_01.jpg"
  },
  {
    "arcgisGlobalId": "{F9E97A0F-5E39-4EFE-8E15-6A4365E864F8}",
    "attachmentId": null,
    "originalFilename": "photos-20261118-100711.jpg",
    "imagePath": "images/artwork_767_02.jpg"
  },
  {
    "arcgisGlobalId": "{326C0487-BB3C-415D-BC42-A607D0577DEE}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-120810.jpg",
    "imagePath": "images/artwork_130_01.jpg"
  },
  {
    "arcgisGlobalId": "{A09BBD4A-7F9A-4940-878F-439082F7EC8C}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-120858.jpg",
    "imagePath": "images/artwork_483_01.jpg"
  },
  {
    "arcgisGlobalId": "{C3C1BF3F-1B5E-4DD2-95CE-803EFE1570B2}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-121053.jpg",
    "imagePath": "images/artwork_604_01.jpg"
  },
  {
    "arcgisGlobalId": "{3709D73C-938B-4D98-9666-317F3DEE1801}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-121139.jpg",
    "imagePath": "images/artwork_148_01.jpg"
  },
  {
    "arcgisGlobalId": "{3709D73C-938B-4D98-9666-317F3DEE1801}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-121144.jpg",
    "imagePath": "images/artwork_148_02.jpg"
  },
  {
    "arcgisGlobalId": "{EBF7DD09-458A-40DE-9712-42E01B13EB93}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-121158.jpg",
    "imagePath": "images/artwork_722_01.jpg"
  },
  {
    "arcgisGlobalId": "{F68C03AE-AE30-43AD-8D11-9F9091ECD010}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-121331.jpg",
    "imagePath": "images/artwork_751_01.jpg"
  },
  {
    "arcgisGlobalId": "{C2731CC2-B677-4531-86E9-D36C09B97B93}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-123541.jpg",
    "imagePath": "images/artwork_599_01.jpg"
  },
  {
    "arcgisGlobalId": "{405F9280-ACB1-437E-81E7-3D213156804C}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-134706.JPG",
    "imagePath": "images/artwork_170_01.jpg"
  },
  {
    "arcgisGlobalId": "{E7066C55-BE39-40E1-BB26-2639BDFF9457}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-134738.JPG",
    "imagePath": "images/artwork_705_01.jpg"
  },
  {
    "arcgisGlobalId": "{D6E86937-8C30-45AC-8A23-8F53C655F1A0}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-105738.jpg",
    "imagePath": "images/artwork_663_01.jpg"
  },
  {
    "arcgisGlobalId": "{F76EE6A9-3059-451E-BC58-950B91AA6D4A}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-121810.jpg",
    "imagePath": "images/artwork_755_01.jpg"
  },
  {
    "arcgisGlobalId": "{F76EE6A9-3059-451E-BC58-950B91AA6D4A}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-121840.jpg",
    "imagePath": "images/artwork_755_02.jpg"
  },
  {
    "arcgisGlobalId": "{F76EE6A9-3059-451E-BC58-950B91AA6D4A}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-121900.jpg",
    "imagePath": "images/artwork_755_03.jpg"
  },
  {
    "arcgisGlobalId": "{F76EE6A9-3059-451E-BC58-950B91AA6D4A}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-121909.jpg",
    "imagePath": "images/artwork_755_04.jpg"
  },
  {
    "arcgisGlobalId": "{F76EE6A9-3059-451E-BC58-950B91AA6D4A}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-121947.jpg",
    "imagePath": "images/artwork_755_05.jpg"
  },
  {
    "arcgisGlobalId": "{966216E3-BD31-477D-A63F-81D09804DFFF}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-122158.jpg",
    "imagePath": "images/artwork_445_01.jpg"
  },
  {
    "arcgisGlobalId": "{C16EE41A-3DA5-44BD-A2B9-8317A694AE48}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-122742.jpg",
    "imagePath": "images/artwork_597_01.jpg"
  },
  {
    "arcgisGlobalId": "{BBA9EF57-270C-4D92-AA8D-97966CC340E6}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-123134.jpg",
    "imagePath": "images/artwork_580_01.jpg"
  },
  {
    "arcgisGlobalId": "{508BD90A-76E1-4C27-A58B-3104A1171179}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-123304.jpg",
    "imagePath": "images/artwork_222_01.jpg"
  },
  {
    "arcgisGlobalId": "{F0D80CF8-D1A4-413B-8E91-66290DD78A57}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-123358.jpg",
    "imagePath": "images/artwork_734_01.jpg"
  },
  {
    "arcgisGlobalId": "{0316FF53-823E-4EE3-ABB9-1FA75A61FC8E}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-123828.jpg",
    "imagePath": "images/artwork_010_01.jpg"
  },
  {
    "arcgisGlobalId": "{98FFF98C-2331-4E9A-8357-4A3FCE11B897}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-124132.jpg",
    "imagePath": "images/artwork_454_01.jpg"
  },
  {
    "arcgisGlobalId": "{98FFF98C-2331-4E9A-8357-4A3FCE11B897}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-124146.jpg",
    "imagePath": "images/artwork_454_02.jpg"
  },
  {
    "arcgisGlobalId": "{98FFF98C-2331-4E9A-8357-4A3FCE11B897}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-124156.jpg",
    "imagePath": "images/artwork_454_03.jpg"
  },
  {
    "arcgisGlobalId": "{98FFF98C-2331-4E9A-8357-4A3FCE11B897}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-124214.jpg",
    "imagePath": "images/artwork_454_04.jpg"
  },
  {
    "arcgisGlobalId": "{98FFF98C-2331-4E9A-8357-4A3FCE11B897}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-124223.jpg",
    "imagePath": "images/artwork_454_05.jpg"
  },
  {
    "arcgisGlobalId": "{98FFF98C-2331-4E9A-8357-4A3FCE11B897}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-124232.jpg",
    "imagePath": "images/artwork_454_06.jpg"
  },
  {
    "arcgisGlobalId": "{98FFF98C-2331-4E9A-8357-4A3FCE11B897}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-124251.jpg",
    "imagePath": "images/artwork_454_07.jpg"
  },
  {
    "arcgisGlobalId": "{40E3E5EB-854E-4710-8608-756B0800F352}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-125945.jpg",
    "imagePath": "images/artwork_173_01.jpg"
  },
  {
    "arcgisGlobalId": "{EF32AB59-D3B2-48F2-BEF0-165C3AA711DF}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-130304.jpg",
    "imagePath": "images/artwork_728_01.jpg"
  },
  {
    "arcgisGlobalId": "{0057964F-6DB2-4B32-A59A-A77739DBF859}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-130833.jpg",
    "imagePath": "images/artwork_001_01.jpg"
  },
  {
    "arcgisGlobalId": "{6A11ACB8-8FAF-41F3-9C4A-2D07B954743C}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-130958.jpg",
    "imagePath": "images/artwork_305_01.jpg"
  },
  {
    "arcgisGlobalId": "{CAB2A280-BDE9-4314-B5E4-C40D28E25561}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-131608.jpg",
    "imagePath": "images/artwork_623_01.jpg"
  },
  {
    "arcgisGlobalId": "{BA8B6681-39FE-4FF3-9023-2A9938B0F705}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-131700.jpg",
    "imagePath": "images/artwork_577_01.jpg"
  },
  {
    "arcgisGlobalId": "{7A088992-36F1-4AD2-AA6A-6395A16D23AC}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-131719.jpg",
    "imagePath": "images/artwork_362_01.jpg"
  },
  {
    "arcgisGlobalId": "{5CC59852-6DB4-46A1-9D35-B483F9E18196}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-131804.jpg",
    "imagePath": "images/artwork_254_01.jpg"
  },
  {
    "arcgisGlobalId": "{A5CB9A41-28AA-467F-BB50-F46B49ADB129}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-131830.jpg",
    "imagePath": "images/artwork_496_01.jpg"
  },
  {
    "arcgisGlobalId": "{233F16F7-0290-4079-A8A2-44874B8484B1}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-133615.jpg",
    "imagePath": "images/artwork_090_01.jpg"
  },
  {
    "arcgisGlobalId": "{3262F3CD-3BA9-496B-909F-BB2EF4146C9C}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-134125.jpg",
    "imagePath": "images/artwork_129_01.jpg"
  },
  {
    "arcgisGlobalId": "{3262F3CD-3BA9-496B-909F-BB2EF4146C9C}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-134138.jpg",
    "imagePath": "images/artwork_129_02.jpg"
  },
  {
    "arcgisGlobalId": "{3262F3CD-3BA9-496B-909F-BB2EF4146C9C}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-134159.jpg",
    "imagePath": "images/artwork_129_03.jpg"
  },
  {
    "arcgisGlobalId": "{3262F3CD-3BA9-496B-909F-BB2EF4146C9C}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-134223.jpg",
    "imagePath": "images/artwork_129_04.jpg"
  },
  {
    "arcgisGlobalId": "{CC69A67A-2352-4196-94FD-587A681C4632}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-134714.jpg",
    "imagePath": "images/artwork_626_01.jpg"
  },
  {
    "arcgisGlobalId": "{E7310A83-B24C-47F4-97C4-6D186345842D}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-135144.jpg",
    "imagePath": "images/artwork_706_01.jpg"
  },
  {
    "arcgisGlobalId": "{843C5E18-BA56-424F-8CC9-BEC1D3C24056}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-135936.jpg",
    "imagePath": "images/artwork_393_01.jpg"
  },
  {
    "arcgisGlobalId": "{843C5E18-BA56-424F-8CC9-BEC1D3C24056}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-135942.jpg",
    "imagePath": "images/artwork_393_02.jpg"
  },
  {
    "arcgisGlobalId": "{70ED2BA8-F459-45B4-8C98-07FCC4AB04D0}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-140455.jpg",
    "imagePath": "images/artwork_327_01.jpg"
  },
  {
    "arcgisGlobalId": "{5E7197E9-427C-4291-A39C-D0D90174B57F}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-141008.jpg",
    "imagePath": "images/artwork_259_01.jpg"
  },
  {
    "arcgisGlobalId": "{13B7CC16-59AD-4481-83C4-4960BDFD801E}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-142811.jpg",
    "imagePath": "images/artwork_061_01.jpg"
  },
  {
    "arcgisGlobalId": "{92080FF5-268B-48F6-9BEB-AA199DF58AB5}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-142902.jpg",
    "imagePath": "images/artwork_434_01.jpg"
  },
  {
    "arcgisGlobalId": "{04B083E4-6A1F-4ACB-B2DA-3A237D52D82D}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-143116.jpg",
    "imagePath": "images/artwork_015_01.jpg"
  },
  {
    "arcgisGlobalId": "{4EC5DAD4-31B1-4130-AF28-4854A99972E9}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-143221.jpg",
    "imagePath": "images/artwork_214_01.jpg"
  },
  {
    "arcgisGlobalId": "{DFAFC05F-9F3E-4608-B38B-99ACE8EB1495}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-143318.jpg",
    "imagePath": "images/artwork_687_01.jpg"
  },
  {
    "arcgisGlobalId": "{32CB888A-0E35-4FF4-B1BC-C8EB708D0A68}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-095145.jpg",
    "imagePath": "images/artwork_132_01.jpg"
  },
  {
    "arcgisGlobalId": "{32CB888A-0E35-4FF4-B1BC-C8EB708D0A68}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-095155.jpg",
    "imagePath": "images/artwork_132_02.jpg"
  },
  {
    "arcgisGlobalId": "{32CB888A-0E35-4FF4-B1BC-C8EB708D0A68}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-095201.jpg",
    "imagePath": "images/artwork_132_03.jpg"
  },
  {
    "arcgisGlobalId": "{32CB888A-0E35-4FF4-B1BC-C8EB708D0A68}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-095214.jpg",
    "imagePath": "images/artwork_132_04.jpg"
  },
  {
    "arcgisGlobalId": "{0FB88829-3B09-4FEA-BC1E-0E985EF774A5}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-105747.jpg",
    "imagePath": "images/artwork_046_01.jpg"
  },
  {
    "arcgisGlobalId": "{8F5DC6E9-21B5-4A3C-9291-D4B8F9E0A0F1}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-105919.jpg",
    "imagePath": "images/artwork_425_01.jpg"
  },
  {
    "arcgisGlobalId": "{84A550BA-B718-402B-B334-BC71BFE7615D}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-110037.jpg",
    "imagePath": "images/artwork_397_01.jpg"
  },
  {
    "arcgisGlobalId": "{CF828A58-8482-4273-9827-919950493202}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-110050.jpg",
    "imagePath": "images/artwork_637_01.jpg"
  },
  {
    "arcgisGlobalId": "{E0E435D3-F80A-4188-B199-066D71DD692E}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-110927.jpg",
    "imagePath": "images/artwork_694_01.jpg"
  },
  {
    "arcgisGlobalId": "{9CBA6499-F09B-4513-88FE-ABA95ADAC08F}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-111014.jpg",
    "imagePath": "images/artwork_464_01.jpg"
  },
  {
    "arcgisGlobalId": "{530F3CEC-446A-49B6-B3E6-62E3ABF471D3}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-111100.jpg",
    "imagePath": "images/artwork_229_01.jpg"
  },
  {
    "arcgisGlobalId": "{BE0E63C9-476A-4E73-B0AE-716B68153ACB}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-105950.jpg",
    "imagePath": "images/artwork_589_01.jpg"
  },
  {
    "arcgisGlobalId": "{B428EDEC-AC4E-4211-B495-64F1D5C01E7B}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-110631.jpg",
    "imagePath": "images/artwork_553_01.jpg"
  },
  {
    "arcgisGlobalId": "{C873D505-A40A-42DA-82B7-FC2382E91852}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-111201.jpg",
    "imagePath": "images/artwork_615_01.jpg"
  },
  {
    "arcgisGlobalId": "{50E37351-D784-492F-86BF-C4521D6365D4}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-111423.jpg",
    "imagePath": "images/artwork_224_01.jpg"
  },
  {
    "arcgisGlobalId": "{2154B082-23BA-421B-B523-EFAEA0208B40}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-111443.jpg",
    "imagePath": "images/artwork_087_01.jpg"
  },
  {
    "arcgisGlobalId": "{BDED1DD9-A515-448A-B9FE-72FB9010CBD0}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-111242.jpg",
    "imagePath": "images/artwork_588_01.jpg"
  },
  {
    "arcgisGlobalId": "{45665E69-FE79-4101-9A45-7D3478675EF6}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-112006.jpg",
    "imagePath": "images/artwork_179_01.jpg"
  },
  {
    "arcgisGlobalId": "{1BCB80CC-FBAA-42CF-99A5-F168F5A62393}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-113141.jpg",
    "imagePath": "images/artwork_077_01.jpg"
  },
  {
    "arcgisGlobalId": "{06847BDA-E95D-471B-99AE-DCF82EF330CC}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-113239.jpg",
    "imagePath": "images/artwork_019_01.jpg"
  },
  {
    "arcgisGlobalId": "{90CC3DFF-D7C8-40AA-AA99-5EE82806B096}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-111431.jpg",
    "imagePath": "images/artwork_430_01.jpg"
  },
  {
    "arcgisGlobalId": "{833F1918-30BB-464D-AD6C-72C6172C8447}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-112008.jpg",
    "imagePath": "images/artwork_391_01.jpg"
  },
  {
    "arcgisGlobalId": "{973A1E69-1C9E-4768-9167-B7901C3C1BFD}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-123550.jpg",
    "imagePath": "images/artwork_448_01.jpg"
  },
  {
    "arcgisGlobalId": "{ABD66FD5-0F69-436E-B09E-A25201A0057C}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-112051.jpg",
    "imagePath": "images/artwork_518_01.jpg"
  },
  {
    "arcgisGlobalId": "{278ED04D-C09A-4AD6-9F45-BA1273342BF1}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-123913.jpg",
    "imagePath": "images/artwork_100_01.jpg"
  },
  {
    "arcgisGlobalId": "{CF2C50CB-22F2-469D-8926-FC5539484343}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-112226.jpg",
    "imagePath": "images/artwork_634_01.jpg"
  },
  {
    "arcgisGlobalId": "{A2217209-AABC-46A7-9525-4700E53AC814}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-124001.jpg",
    "imagePath": "images/artwork_489_01.jpg"
  },
  {
    "arcgisGlobalId": "{F5200E96-AD9C-4A7C-938C-1853B6F97D36}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-124914.jpg",
    "imagePath": "images/artwork_746_01.jpg"
  },
  {
    "arcgisGlobalId": "{44503D48-D4A9-46D3-B140-A0238A84B81D}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-112246.jpg",
    "imagePath": "images/artwork_176_01.jpg"
  },
  {
    "arcgisGlobalId": "{76FAD34A-6D3A-4572-BCC2-3958C9E52153}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-125600.jpg",
    "imagePath": "images/artwork_348_01.jpg"
  },
  {
    "arcgisGlobalId": "{E9B1B2E3-CA0F-42E3-8B03-2A7D6FA175F7}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-112350.jpg",
    "imagePath": "images/artwork_714_01.jpg"
  },
  {
    "arcgisGlobalId": "{7B6733A7-83D3-4C8A-88EB-56CAC070DB94}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-125923.jpg",
    "imagePath": "images/artwork_364_01.jpg"
  },
  {
    "arcgisGlobalId": "{0FDF87B7-8538-4278-8D72-DF6564103298}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-131205.jpg",
    "imagePath": "images/artwork_048_01.jpg"
  },
  {
    "arcgisGlobalId": "{CEC464DA-C65C-470F-AE40-56DB6FAA533B}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-131331.jpg",
    "imagePath": "images/artwork_632_01.jpg"
  },
  {
    "arcgisGlobalId": "{7438FA48-0D92-4E85-B79E-9FDE9AB15496}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-112715.jpg",
    "imagePath": "images/artwork_338_01.jpg"
  },
  {
    "arcgisGlobalId": "{E23F47B8-0D74-4436-A175-CAC83A404C88}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-131927.jpg",
    "imagePath": "images/artwork_697_01.jpg"
  },
  {
    "arcgisGlobalId": "{6D720D6D-5962-4E7A-BBA7-254876333BFA}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-112935.jpg",
    "imagePath": "images/artwork_320_01.jpg"
  },
  {
    "arcgisGlobalId": "{47733707-738D-4EEF-AFD0-8471D95F282E}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-132619.jpg",
    "imagePath": "images/artwork_188_01.jpg"
  },
  {
    "arcgisGlobalId": "{46F3D167-2A8A-44E4-ACCF-02728EE01CBE}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-133531.jpg",
    "imagePath": "images/artwork_185_01.jpg"
  },
  {
    "arcgisGlobalId": "{70BEFBBC-31FE-4A29-ABF5-457C7E447884}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-113241.jpg",
    "imagePath": "images/artwork_326_01.jpg"
  },
  {
    "arcgisGlobalId": "{860F7559-9CDE-434C-810F-82A2C3AE2E3F}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-134257.jpg",
    "imagePath": "images/artwork_406_01.jpg"
  },
  {
    "arcgisGlobalId": "{7CA9648E-B312-47C9-9656-5BD4D220EE3E}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-113305.jpg",
    "imagePath": "images/artwork_372_01.jpg"
  },
  {
    "arcgisGlobalId": "{24F36791-06E4-4A61-85FC-2238813CAC2C}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-134541.jpg",
    "imagePath": "images/artwork_098_01.jpg"
  },
  {
    "arcgisGlobalId": "{19950323-BF96-4B68-80A4-D4E93950EEEA}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-134911.jpg",
    "imagePath": "images/artwork_073_01.jpg"
  },
  {
    "arcgisGlobalId": "{44CC1C9C-FD5F-4971-83F4-6C571C08ECD3}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-135133.jpg",
    "imagePath": "images/artwork_177_01.jpg"
  },
  {
    "arcgisGlobalId": "{65A280D8-BCFE-4D65-926A-540AD2D3C4FF}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-135405.jpg",
    "imagePath": "images/artwork_291_01.jpg"
  },
  {
    "arcgisGlobalId": "{6EC7B73F-E6D4-4E2F-A8B0-A14EE89CE270}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-113329.jpg",
    "imagePath": "images/artwork_323_01.jpg"
  },
  {
    "arcgisGlobalId": "{3ADB9767-6698-4F8A-98B3-42188A4A73FF}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-122745.jpg",
    "imagePath": "images/artwork_162_01.jpg"
  },
  {
    "arcgisGlobalId": "{34663120-C8F1-4C8F-8F48-271938F9CC7D}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-122936.jpg",
    "imagePath": "images/artwork_140_01.jpg"
  },
  {
    "arcgisGlobalId": "{B8418F0F-AEBE-4321-83CE-68517F650071}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-123036.jpg",
    "imagePath": "images/artwork_566_01.jpg"
  },
  {
    "arcgisGlobalId": "{A9DAF939-0788-4FC3-AE92-6015A4E72ADD}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-123159.jpg",
    "imagePath": "images/artwork_512_01.jpg"
  },
  {
    "arcgisGlobalId": "{D0072532-63D5-4536-B0CD-B9CFDB8788C1}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-123424.jpg",
    "imagePath": "images/artwork_639_01.jpg"
  },
  {
    "arcgisGlobalId": "{A501E16B-B24B-4C3C-928F-20B2B9173601}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-123448.jpg",
    "imagePath": "images/artwork_494_01.jpg"
  },
  {
    "arcgisGlobalId": "{8111A0EB-439C-443B-86B8-D6BE26A740DC}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-123538.jpg",
    "imagePath": "images/artwork_383_01.jpg"
  },
  {
    "arcgisGlobalId": "{BB40871D-5637-49F7-A8C8-11FED795BA1C}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-123601.jpg",
    "imagePath": "images/artwork_579_01.jpg"
  },
  {
    "arcgisGlobalId": "{5BB41C7D-0821-431C-A0A9-8218F4386FE8}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-123617.jpg",
    "imagePath": "images/artwork_251_01.jpg"
  },
  {
    "arcgisGlobalId": "{FFFC07B3-198E-453D-B9CC-924AB00A3942}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-123851.jpg",
    "imagePath": "images/artwork_790_01.jpg"
  },
  {
    "arcgisGlobalId": "{69B7C9E7-6675-4BF1-AA42-70688B0C977E}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-123911.jpg",
    "imagePath": "images/artwork_303_01.jpg"
  },
  {
    "arcgisGlobalId": "{23A990B6-BBBF-4E7F-822A-792D73CF7203}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-125408.jpg",
    "imagePath": "images/artwork_094_01.jpg"
  },
  {
    "arcgisGlobalId": "{A010AB92-CEE9-4680-AAA5-90B0C48DCE3D}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-130332.jpg",
    "imagePath": "images/artwork_481_01.jpg"
  },
  {
    "arcgisGlobalId": "{C4E7217B-D215-48EE-91A9-27D22B9DD420}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-130724.jpg",
    "imagePath": "images/artwork_608_01.jpg"
  },
  {
    "arcgisGlobalId": "{F94B0F5E-366A-4EF5-8088-A0913F1A82AE}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-131131.jpg",
    "imagePath": "images/artwork_763_01.jpg"
  },
  {
    "arcgisGlobalId": "{6264CD7F-8628-4128-A55E-07A283FD60CA}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-131227.jpg",
    "imagePath": "images/artwork_281_01.jpg"
  },
  {
    "arcgisGlobalId": "{4627C0A0-7ABF-45BA-B3A8-6E85C7C56315}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-131356.jpg",
    "imagePath": "images/artwork_181_01.jpg"
  },
  {
    "arcgisGlobalId": "{4AE89562-24EB-472B-8883-DFF3633B73C9}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-131450.jpg",
    "imagePath": "images/artwork_204_01.jpg"
  },
  {
    "arcgisGlobalId": "{6D353C2B-923D-4F1A-ABC8-E9FFC8341CFF}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-131752.jpg",
    "imagePath": "images/artwork_319_01.jpg"
  },
  {
    "arcgisGlobalId": "{2B3856C1-487A-4AC3-93D3-DF3B84545F98}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-132245.jpg",
    "imagePath": "images/artwork_109_01.jpg"
  },
  {
    "arcgisGlobalId": "{9FFEB334-43BA-488E-9703-E89E8E569602}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-132845.jpg",
    "imagePath": "images/artwork_480_01.jpg"
  },
  {
    "arcgisGlobalId": "{FEC31DEC-4DE8-4FAA-9B3A-84BE62DF41CE}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-133119.jpg",
    "imagePath": "images/artwork_785_01.jpg"
  },
  {
    "arcgisGlobalId": "{890C3F24-27DB-4349-B755-601E5F21DA31}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-133304.jpg",
    "imagePath": "images/artwork_413_01.jpg"
  },
  {
    "arcgisGlobalId": "{B16AF0DE-8F0D-4275-92F0-CDC9A8EBF083}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-133504.jpg",
    "imagePath": "images/artwork_540_01.jpg"
  },
  {
    "arcgisGlobalId": "{F8677949-8A0B-4477-80F1-30462AECA6A9}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-133737.jpg",
    "imagePath": "images/artwork_757_01.jpg"
  },
  {
    "arcgisGlobalId": "{3DDAF008-41FF-417F-B87E-9288EE9627C7}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-134005.jpg",
    "imagePath": "images/artwork_165_01.jpg"
  },
  {
    "arcgisGlobalId": "{AFB76CE5-4FBB-44D9-B416-18B5D61C0F90}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-135309.jpg",
    "imagePath": "images/artwork_532_01.jpg"
  },
  {
    "arcgisGlobalId": "{FA8D98D5-1D8E-489C-86D9-56BDC914398F}",
    "attachmentId": null,
    "originalFilename": "photos-20261120-123512.jpg",
    "imagePath": "images/artwork_768_01.jpg"
  },
  {
    "arcgisGlobalId": "{B1845FC3-5C55-4B55-94BB-0C6F8F73E12F}",
    "attachmentId": null,
    "originalFilename": "photos-20261124-081007.jpg",
    "imagePath": "images/artwork_541_01.jpg"
  },
  {
    "arcgisGlobalId": "{6A7DC523-717D-4CD9-84BA-D1E17CD6C042}",
    "attachmentId": null,
    "originalFilename": "photos-20261124-081148.jpg",
    "imagePath": "images/artwork_309_01.jpg"
  },
  {
    "arcgisGlobalId": "{6A7DC523-717D-4CD9-84BA-D1E17CD6C042}",
    "attachmentId": null,
    "originalFilename": "photos-20261124-081223.jpg",
    "imagePath": "images/artwork_309_02.jpg"
  },
  {
    "arcgisGlobalId": "{02DB070F-94AC-4AF3-B159-ABC5B901237A}",
    "attachmentId": null,
    "originalFilename": "photos-20261124-082941.jpg",
    "imagePath": "images/artwork_008_01.jpg"
  },
  {
    "arcgisGlobalId": "{02DB070F-94AC-4AF3-B159-ABC5B901237A}",
    "attachmentId": null,
    "originalFilename": "photos-20261124-082958.jpg",
    "imagePath": "images/artwork_008_02.jpg"
  },
  {
    "arcgisGlobalId": "{02DB070F-94AC-4AF3-B159-ABC5B901237A}",
    "attachmentId": null,
    "originalFilename": "photos-20261124-083020.jpg",
    "imagePath": "images/artwork_008_03.jpg"
  },
  {
    "arcgisGlobalId": "{02DB070F-94AC-4AF3-B159-ABC5B901237A}",
    "attachmentId": null,
    "originalFilename": "photos-20261124-083034.jpg",
    "imagePath": "images/artwork_008_04.jpg"
  },
  {
    "arcgisGlobalId": "{AEDE5B71-DB75-45CB-9DA4-7640DA45E1C7}",
    "attachmentId": null,
    "originalFilename": "photos-20261125-113851.jpg",
    "imagePath": "images/artwork_528_01.jpg"
  },
  {
    "arcgisGlobalId": "{AEDE5B71-DB75-45CB-9DA4-7640DA45E1C7}",
    "attachmentId": null,
    "originalFilename": "photos-20261125-113904.jpg",
    "imagePath": "images/artwork_528_02.jpg"
  },
  {
    "arcgisGlobalId": "{AEDE5B71-DB75-45CB-9DA4-7640DA45E1C7}",
    "attachmentId": null,
    "originalFilename": "photos-20261125-113915.jpg",
    "imagePath": "images/artwork_528_03.jpg"
  },
  {
    "arcgisGlobalId": "{35A52279-A8B7-4E1D-9F0F-4410C95AE979}",
    "attachmentId": null,
    "originalFilename": "photos-20261125-114217.jpg",
    "imagePath": "images/artwork_141_01.jpg"
  },
  {
    "arcgisGlobalId": "{35A52279-A8B7-4E1D-9F0F-4410C95AE979}",
    "attachmentId": null,
    "originalFilename": "photos-20261125-114237.jpg",
    "imagePath": "images/artwork_141_02.jpg"
  },
  {
    "arcgisGlobalId": "{35A52279-A8B7-4E1D-9F0F-4410C95AE979}",
    "attachmentId": null,
    "originalFilename": "photos-20261125-114309.jpg",
    "imagePath": "images/artwork_141_03.jpg"
  },
  {
    "arcgisGlobalId": "{B5C9E7A0-486B-47AA-A2C8-B4BFFFED599A}",
    "attachmentId": null,
    "originalFilename": "photos-20261125-115646.jpg",
    "imagePath": "images/artwork_559_01.jpg"
  },
  {
    "arcgisGlobalId": "{B5C9E7A0-486B-47AA-A2C8-B4BFFFED599A}",
    "attachmentId": null,
    "originalFilename": "photos-20261125-115656.jpg",
    "imagePath": "images/artwork_559_02.jpg"
  },
  {
    "arcgisGlobalId": "{B5C9E7A0-486B-47AA-A2C8-B4BFFFED599A}",
    "attachmentId": null,
    "originalFilename": "photos-20261125-115714.jpg",
    "imagePath": "images/artwork_559_03.jpg"
  },
  {
    "arcgisGlobalId": "{B5C9E7A0-486B-47AA-A2C8-B4BFFFED599A}",
    "attachmentId": null,
    "originalFilename": "photos-20261125-115759.jpg",
    "imagePath": "images/artwork_559_04.jpg"
  },
  {
    "arcgisGlobalId": "{3AA7CF98-3BE4-4382-9B18-E7DD3D014E82}",
    "attachmentId": null,
    "originalFilename": "photos-20261125-115121.jpg",
    "imagePath": "images/artwork_160_01.jpg"
  },
  {
    "arcgisGlobalId": "{3AA7CF98-3BE4-4382-9B18-E7DD3D014E82}",
    "attachmentId": null,
    "originalFilename": "photos-20261125-115136.jpg",
    "imagePath": "images/artwork_160_02.jpg"
  },
  {
    "arcgisGlobalId": "{3AA7CF98-3BE4-4382-9B18-E7DD3D014E82}",
    "attachmentId": null,
    "originalFilename": "photos-20261125-115203.jpg",
    "imagePath": "images/artwork_160_03.jpg"
  },
  {
    "arcgisGlobalId": "{1E2BEDC9-6F0A-4DF6-9614-774FF1FF1169}",
    "attachmentId": null,
    "originalFilename": "photos-20261125-113727.jpg",
    "imagePath": "images/artwork_081_01.jpg"
  },
  {
    "arcgisGlobalId": "{1E2BEDC9-6F0A-4DF6-9614-774FF1FF1169}",
    "attachmentId": null,
    "originalFilename": "photos-20261125-113735.jpg",
    "imagePath": "images/artwork_081_02.jpg"
  },
  {
    "arcgisGlobalId": "{1E2BEDC9-6F0A-4DF6-9614-774FF1FF1169}",
    "attachmentId": null,
    "originalFilename": "photos-20261125-113803.jpg",
    "imagePath": "images/artwork_081_03.jpg"
  },
  {
    "arcgisGlobalId": "{1E2BEDC9-6F0A-4DF6-9614-774FF1FF1169}",
    "attachmentId": null,
    "originalFilename": "photos-20261125-113809.jpg",
    "imagePath": "images/artwork_081_04.jpg"
  },
  {
    "arcgisGlobalId": "{AA7C6C64-2633-40EC-BD8C-FE09F6CBF28D}",
    "attachmentId": null,
    "originalFilename": "photos-20261125-114218.jpg",
    "imagePath": "images/artwork_516_01.jpg"
  },
  {
    "arcgisGlobalId": "{AA7C6C64-2633-40EC-BD8C-FE09F6CBF28D}",
    "attachmentId": null,
    "originalFilename": "photos-20261125-114229.jpg",
    "imagePath": "images/artwork_516_02.jpg"
  },
  {
    "arcgisGlobalId": "{AA7C6C64-2633-40EC-BD8C-FE09F6CBF28D}",
    "attachmentId": null,
    "originalFilename": "photos-20261125-114244.jpg",
    "imagePath": "images/artwork_516_03.jpg"
  },
  {
    "arcgisGlobalId": "{47787E0A-0467-405D-8B5A-5ADFC000E3FB}",
    "attachmentId": null,
    "originalFilename": "photos-20261125-120807.jpg",
    "imagePath": "images/artwork_189_01.jpg"
  },
  {
    "arcgisGlobalId": "{47787E0A-0467-405D-8B5A-5ADFC000E3FB}",
    "attachmentId": null,
    "originalFilename": "photos-20261125-120820.jpg",
    "imagePath": "images/artwork_189_02.jpg"
  },
  {
    "arcgisGlobalId": "{47787E0A-0467-405D-8B5A-5ADFC000E3FB}",
    "attachmentId": null,
    "originalFilename": "photos-20261125-120826.jpg",
    "imagePath": "images/artwork_189_03.jpg"
  },
  {
    "arcgisGlobalId": "{47787E0A-0467-405D-8B5A-5ADFC000E3FB}",
    "attachmentId": null,
    "originalFilename": "photos-20261125-120836.jpg",
    "imagePath": "images/artwork_189_04.jpg"
  },
  {
    "arcgisGlobalId": "{5952C070-0D93-408C-9BEF-2B570C74FACA}",
    "attachmentId": null,
    "originalFilename": "photos-20261125-123954.jpg",
    "imagePath": "images/artwork_243_01.jpg"
  },
  {
    "arcgisGlobalId": "{A870EF83-037F-41AD-BE81-8162300D4393}",
    "attachmentId": null,
    "originalFilename": "photos-20261125-120739.jpg",
    "imagePath": "images/artwork_503_01.jpg"
  },
  {
    "arcgisGlobalId": "{A870EF83-037F-41AD-BE81-8162300D4393}",
    "attachmentId": null,
    "originalFilename": "photos-20261125-120752.jpg",
    "imagePath": "images/artwork_503_02.jpg"
  },
  {
    "arcgisGlobalId": "{A870EF83-037F-41AD-BE81-8162300D4393}",
    "attachmentId": null,
    "originalFilename": "photos-20261125-120804.jpg",
    "imagePath": "images/artwork_503_03.jpg"
  },
  {
    "arcgisGlobalId": "{A870EF83-037F-41AD-BE81-8162300D4393}",
    "attachmentId": null,
    "originalFilename": "photos-20261125-120813.jpg",
    "imagePath": "images/artwork_503_04.jpg"
  },
  {
    "arcgisGlobalId": "{A870EF83-037F-41AD-BE81-8162300D4393}",
    "attachmentId": null,
    "originalFilename": "photos-20261125-120827.jpg",
    "imagePath": "images/artwork_503_05.jpg"
  },
  {
    "arcgisGlobalId": "{75D63D0D-7B75-4658-9512-76EE0C3AAD4C}",
    "attachmentId": null,
    "originalFilename": "photos-20261125-124553.jpg",
    "imagePath": "images/artwork_345_01.jpg"
  },
  {
    "arcgisGlobalId": "{75D63D0D-7B75-4658-9512-76EE0C3AAD4C}",
    "attachmentId": null,
    "originalFilename": "photos-20261125-124604.jpg",
    "imagePath": "images/artwork_345_02.jpg"
  },
  {
    "arcgisGlobalId": "{75D63D0D-7B75-4658-9512-76EE0C3AAD4C}",
    "attachmentId": null,
    "originalFilename": "photos-20261125-124614.jpg",
    "imagePath": "images/artwork_345_03.jpg"
  },
  {
    "arcgisGlobalId": "{75D63D0D-7B75-4658-9512-76EE0C3AAD4C}",
    "attachmentId": null,
    "originalFilename": "photos-20261125-124624.jpg",
    "imagePath": "images/artwork_345_04.jpg"
  },
  {
    "arcgisGlobalId": "{75D63D0D-7B75-4658-9512-76EE0C3AAD4C}",
    "attachmentId": null,
    "originalFilename": "photos-20261125-124634.jpg",
    "imagePath": "images/artwork_345_05.jpg"
  },
  {
    "arcgisGlobalId": "{2B4C263F-CB29-4864-94E5-E2BD0C696AB9}",
    "attachmentId": null,
    "originalFilename": "photos-20261125-135515.jpg",
    "imagePath": "images/artwork_110_01.jpg"
  },
  {
    "arcgisGlobalId": "{2B4C263F-CB29-4864-94E5-E2BD0C696AB9}",
    "attachmentId": null,
    "originalFilename": "photos-20261125-135527.jpg",
    "imagePath": "images/artwork_110_02.jpg"
  },
  {
    "arcgisGlobalId": "{2B4C263F-CB29-4864-94E5-E2BD0C696AB9}",
    "attachmentId": null,
    "originalFilename": "photos-20261125-135537.jpg",
    "imagePath": "images/artwork_110_03.jpg"
  },
  {
    "arcgisGlobalId": "{2B4C263F-CB29-4864-94E5-E2BD0C696AB9}",
    "attachmentId": null,
    "originalFilename": "photos-20261125-135545.jpg",
    "imagePath": "images/artwork_110_04.jpg"
  },
  {
    "arcgisGlobalId": "{2B4C263F-CB29-4864-94E5-E2BD0C696AB9}",
    "attachmentId": null,
    "originalFilename": "photos-20261125-135552.jpg",
    "imagePath": "images/artwork_110_05.jpg"
  },
  {
    "arcgisGlobalId": "{1937067D-DFD5-482C-99FF-4A25ACE9CC7C}",
    "attachmentId": null,
    "originalFilename": "photos-20261125-125638.jpg",
    "imagePath": "images/artwork_072_01.jpg"
  },
  {
    "arcgisGlobalId": "{1937067D-DFD5-482C-99FF-4A25ACE9CC7C}",
    "attachmentId": null,
    "originalFilename": "photos-20261125-125654.jpg",
    "imagePath": "images/artwork_072_02.jpg"
  },
  {
    "arcgisGlobalId": "{1937067D-DFD5-482C-99FF-4A25ACE9CC7C}",
    "attachmentId": null,
    "originalFilename": "photos-20261125-125707.jpg",
    "imagePath": "images/artwork_072_03.jpg"
  },
  {
    "arcgisGlobalId": "{1937067D-DFD5-482C-99FF-4A25ACE9CC7C}",
    "attachmentId": null,
    "originalFilename": "photos-20261125-125721.jpg",
    "imagePath": "images/artwork_072_04.jpg"
  },
  {
    "arcgisGlobalId": "{EB0D8261-16AA-4D02-AB59-EDDF84F738ED}",
    "attachmentId": null,
    "originalFilename": "photos-20261125-120351.jpg",
    "imagePath": "images/artwork_720_01.jpg"
  },
  {
    "arcgisGlobalId": "{EB0D8261-16AA-4D02-AB59-EDDF84F738ED}",
    "attachmentId": null,
    "originalFilename": "photos-20261125-120412.jpg",
    "imagePath": "images/artwork_720_02.jpg"
  },
  {
    "arcgisGlobalId": "{EB0D8261-16AA-4D02-AB59-EDDF84F738ED}",
    "attachmentId": null,
    "originalFilename": "photos-20261125-120432.jpg",
    "imagePath": "images/artwork_720_03.jpg"
  },
  {
    "arcgisGlobalId": "{EB0D8261-16AA-4D02-AB59-EDDF84F738ED}",
    "attachmentId": null,
    "originalFilename": "photos-20261125-120452.jpg",
    "imagePath": "images/artwork_720_04.jpg"
  },
  {
    "arcgisGlobalId": "{EA4F24F6-EBC4-493A-91CD-C38072F2535F}",
    "attachmentId": null,
    "originalFilename": "photos-20261125-121917.jpg",
    "imagePath": "images/artwork_717_01.jpg"
  },
  {
    "arcgisGlobalId": "{F3C1C1E8-A26E-4883-8FB0-1DBF71C7CDC4}",
    "attachmentId": null,
    "originalFilename": "photos-20261125-122604.jpg",
    "imagePath": "images/artwork_742_01.jpg"
  },
  {
    "arcgisGlobalId": "{F3C1C1E8-A26E-4883-8FB0-1DBF71C7CDC4}",
    "attachmentId": null,
    "originalFilename": "photos-20261125-122619.jpg",
    "imagePath": "images/artwork_742_02.jpg"
  },
  {
    "arcgisGlobalId": "{7BF627E0-37EF-4FF5-9D59-4E573CD80A09}",
    "attachmentId": null,
    "originalFilename": "photos-20261129-142256.JPG",
    "imagePath": "images/artwork_368_01.jpg"
  },
  {
    "arcgisGlobalId": "{F238244F-56D8-4251-AC55-623CEDA846FB}",
    "attachmentId": null,
    "originalFilename": "photos-20261129-143235.JPG",
    "imagePath": "images/artwork_738_01.jpg"
  },
  {
    "arcgisGlobalId": "{238975F1-535F-4638-A034-2793CF328734}",
    "attachmentId": null,
    "originalFilename": "photos-20261129-145405.JPG",
    "imagePath": "images/artwork_093_01.jpg"
  },
  {
    "arcgisGlobalId": "{745DF833-BD30-4517-B4AD-8824A52D1A0A}",
    "attachmentId": null,
    "originalFilename": "photos-20261129-151431.JPG",
    "imagePath": "images/artwork_339_01.jpg"
  },
  {
    "arcgisGlobalId": "{EAF14885-3F2C-45A8-B4A5-0417945D212F}",
    "attachmentId": null,
    "originalFilename": "photos-20261129-163502.JPG",
    "imagePath": "images/artwork_718_01.jpg"
  },
  {
    "arcgisGlobalId": "{BFE9B3DC-BC87-4BD8-836F-2951EBD9DA1E}",
    "attachmentId": null,
    "originalFilename": "photos-20261129-163721.JPG",
    "imagePath": "images/artwork_593_01.jpg"
  },
  {
    "arcgisGlobalId": "{9A8D8C46-DA5F-4E85-AC14-551C4663E761}",
    "attachmentId": null,
    "originalFilename": "photos-20261129-163842.JPG",
    "imagePath": "images/artwork_458_01.jpg"
  },
  {
    "arcgisGlobalId": "{07A9A50A-C19F-4FF6-BFD2-085C865F82CB}",
    "attachmentId": null,
    "originalFilename": "photos-20261129-164228.JPG",
    "imagePath": "images/artwork_026_01.jpg"
  },
  {
    "arcgisGlobalId": "{AD25BE95-5C2E-4F7B-916F-7A787EF96F89}",
    "attachmentId": null,
    "originalFilename": "photos-20261129-164540.JPG",
    "imagePath": "images/artwork_522_01.jpg"
  },
  {
    "arcgisGlobalId": "{736A6482-A1BB-4BE5-8823-DBB2DFAB8FDB}",
    "attachmentId": null,
    "originalFilename": "photos-20261129-164713.JPG",
    "imagePath": "images/artwork_336_01.jpg"
  },
  {
    "arcgisGlobalId": "{7D2078C3-6E7B-425F-B2FC-937AF24B5490}",
    "attachmentId": null,
    "originalFilename": "photos-20261129-175710.JPG",
    "imagePath": "images/artwork_374_01.jpg"
  },
  {
    "arcgisGlobalId": "{536861EF-A599-4F03-9554-6A4F29141EEB}",
    "attachmentId": null,
    "originalFilename": "photos-20261129-180243.JPG",
    "imagePath": "images/artwork_230_01.jpg"
  },
  {
    "arcgisGlobalId": "{15DCC3EA-D594-44D4-97CF-0C22CC20EE67}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-103013.jpg",
    "imagePath": "images/artwork_066_01.jpg"
  },
  {
    "arcgisGlobalId": "{6B50BD05-FA9A-4459-AA37-5D3C59BC9AD7}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-103217.jpg",
    "imagePath": "images/artwork_315_01.jpg"
  },
  {
    "arcgisGlobalId": "{5C853823-3641-4CCF-9B21-10C76C9C7484}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-103212.jpg",
    "imagePath": "images/artwork_252_01.jpg"
  },
  {
    "arcgisGlobalId": "{7892E839-B81D-456A-BDEC-8C58649E0A18}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-103518.jpg",
    "imagePath": "images/artwork_354_01.jpg"
  },
  {
    "arcgisGlobalId": "{EB0B65AB-9439-41C1-8CB1-E097519976A6}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-103838.jpg",
    "imagePath": "images/artwork_719_01.jpg"
  },
  {
    "arcgisGlobalId": "{A13807B2-4AB0-4855-84D7-40C0B9E30040}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-104150.jpg",
    "imagePath": "images/artwork_485_01.jpg"
  },
  {
    "arcgisGlobalId": "{060ED65F-A18A-4409-B6D0-02CCD8DFDB2D}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-104308.jpg",
    "imagePath": "images/artwork_018_01.jpg"
  },
  {
    "arcgisGlobalId": "{AD78550C-7BB6-4302-92F3-C0313F68A11A}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-103606.jpg",
    "imagePath": "images/artwork_525_01.jpg"
  },
  {
    "arcgisGlobalId": "{88458973-195F-4B89-A950-0C5483F78EB3}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-104938.jpg",
    "imagePath": "images/artwork_410_01.jpg"
  },
  {
    "arcgisGlobalId": "{A37FCFE5-B818-4548-BA7D-23A62E399800}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-105140.jpg",
    "imagePath": "images/artwork_492_01.jpg"
  },
  {
    "arcgisGlobalId": "{FC796E84-959D-4A27-B07C-0F60016341FE}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-105247.jpg",
    "imagePath": "images/artwork_776_01.jpg"
  },
  {
    "arcgisGlobalId": "{0E66EECD-CAA5-451A-AD94-0A49C686B9F2}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-104722.jpg",
    "imagePath": "images/artwork_044_01.jpg"
  },
  {
    "arcgisGlobalId": "{F9037DFF-6C5D-4FF4-9B2E-31F4C656D8B6}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-105414.jpg",
    "imagePath": "images/artwork_762_01.jpg"
  },
  {
    "arcgisGlobalId": "{31EC6EFA-E5D9-4CBE-9637-A2C5C36BFE92}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-104817.jpg",
    "imagePath": "images/artwork_127_01.jpg"
  },
  {
    "arcgisGlobalId": "{FD24E0E2-BFB4-4B4A-B514-28834B027698}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-110407.jpg",
    "imagePath": "images/artwork_778_01.jpg"
  },
  {
    "arcgisGlobalId": "{796363EF-ABF6-4C4A-B1E1-1456E38E0DE7}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-110550.jpg",
    "imagePath": "images/artwork_358_01.jpg"
  },
  {
    "arcgisGlobalId": "{EF52C886-994E-45B6-8FF3-37B83BB2781A}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-105017.jpg",
    "imagePath": "images/artwork_729_01.jpg"
  },
  {
    "arcgisGlobalId": "{4C48477F-AE70-42E3-8907-D3619F89F657}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-110931.jpg",
    "imagePath": "images/artwork_209_01.jpg"
  },
  {
    "arcgisGlobalId": "{CDD60296-9B97-411C-9032-BF7BED531472}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-105126.jpg",
    "imagePath": "images/artwork_629_01.jpg"
  },
  {
    "arcgisGlobalId": "{F6C18255-ECC1-437E-AF25-41246B9EDDE1}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-111147.jpg",
    "imagePath": "images/artwork_753_01.jpg"
  },
  {
    "arcgisGlobalId": "{2F26C03D-C117-4C26-ADB7-D9F1F9A6E856}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-105319.jpg",
    "imagePath": "images/artwork_122_01.jpg"
  },
  {
    "arcgisGlobalId": "{BEB9B646-E75A-42EB-9728-4BB03C478AF7}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-111432.jpg",
    "imagePath": "images/artwork_590_01.jpg"
  },
  {
    "arcgisGlobalId": "{63212D9B-3475-4933-A4A9-6B6871C0CF74}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-105431.jpg",
    "imagePath": "images/artwork_285_01.jpg"
  },
  {
    "arcgisGlobalId": "{DBA9233A-4287-43FA-A326-F57830D07238}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-113415.jpg",
    "imagePath": "images/artwork_675_01.jpg"
  },
  {
    "arcgisGlobalId": "{9887EB3E-DE41-421A-AE3C-B0ED224F9FD7}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-110559.jpg",
    "imagePath": "images/artwork_451_01.jpg"
  },
  {
    "arcgisGlobalId": "{FE916CC5-D5F7-4ED1-B5BE-66EC7F64263A}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-113706.jpg",
    "imagePath": "images/artwork_782_01.jpg"
  },
  {
    "arcgisGlobalId": "{492B51BE-A35F-4097-8774-679D399938A7}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-110627.jpg",
    "imagePath": "images/artwork_194_01.jpg"
  },
  {
    "arcgisGlobalId": "{2EBF4F48-AFBD-4D41-8B6E-877338391B1A}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-113809.jpg",
    "imagePath": "images/artwork_119_01.jpg"
  },
  {
    "arcgisGlobalId": "{B330EC69-B813-48A3-888D-A9A4AC25ADA5}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-110652.jpg",
    "imagePath": "images/artwork_547_01.jpg"
  },
  {
    "arcgisGlobalId": "{AA1F0532-3FAE-4F53-8E52-45C1E1FBA99A}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-114911.jpg",
    "imagePath": "images/artwork_513_01.jpg"
  },
  {
    "arcgisGlobalId": "{5512AB32-694F-418E-B496-7612B1F5B63F}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-110731.jpg",
    "imagePath": "images/artwork_237_01.jpg"
  },
  {
    "arcgisGlobalId": "{2AC4B20D-A971-4DD2-90DF-8F5DCD595629}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-115137.jpg",
    "imagePath": "images/artwork_108_01.jpg"
  },
  {
    "arcgisGlobalId": "{2AC4B20D-A971-4DD2-90DF-8F5DCD595629}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-115306.jpg",
    "imagePath": "images/artwork_108_02.jpg"
  },
  {
    "arcgisGlobalId": "{071A776B-CF05-470A-8A3D-D237CC032726}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-110758.jpg",
    "imagePath": "images/artwork_023_01.jpg"
  },
  {
    "arcgisGlobalId": "{B41B3797-09B1-4310-BD27-7E006B10228A}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-115705.jpg",
    "imagePath": "images/artwork_552_01.jpg"
  },
  {
    "arcgisGlobalId": "{B282B590-B2F4-4F83-B55D-25EAE8D9C637}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-111100.jpg",
    "imagePath": "images/artwork_543_01.jpg"
  },
  {
    "arcgisGlobalId": "{820E8FD7-367C-4ACE-B923-8C23DB931311}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-115824.jpg",
    "imagePath": "images/artwork_386_01.jpg"
  },
  {
    "arcgisGlobalId": "{5A57A73F-9991-4EDF-83C7-D741E5744C6E}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-111424.jpg",
    "imagePath": "images/artwork_247_01.jpg"
  },
  {
    "arcgisGlobalId": "{9C71AE6B-E867-4145-99BE-00C77465C92F}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-120150.jpg",
    "imagePath": "images/artwork_463_01.jpg"
  },
  {
    "arcgisGlobalId": "{8558781C-8EC9-4AA9-B281-A24E689465F3}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-120552.jpg",
    "imagePath": "images/artwork_401_01.jpg"
  },
  {
    "arcgisGlobalId": "{4FAE027C-3E7B-489A-AD4A-42A65C31EACD}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-111553.jpg",
    "imagePath": "images/artwork_217_01.jpg"
  },
  {
    "arcgisGlobalId": "{8CBA4031-9509-48DC-9E5C-C5BE035A4B30}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-112107.jpg",
    "imagePath": "images/artwork_421_01.jpg"
  },
  {
    "arcgisGlobalId": "{B76F02D8-8114-4EAB-8CFE-CB116438161A}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-121126.jpg",
    "imagePath": "images/artwork_563_01.jpg"
  },
  {
    "arcgisGlobalId": "{BEC5B031-F83C-4C10-B209-9DDC0D258F89}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-112925.jpg",
    "imagePath": "images/artwork_591_01.jpg"
  },
  {
    "arcgisGlobalId": "{D4FD6BE6-8C2E-4AF2-B0FF-247F2993D159}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-121631.jpg",
    "imagePath": "images/artwork_654_01.jpg"
  },
  {
    "arcgisGlobalId": "{54E00073-6D66-4582-A228-61A4AA25D774}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-122534.jpg",
    "imagePath": "images/artwork_235_01.jpg"
  },
  {
    "arcgisGlobalId": "{A9D49BE3-EDDF-426C-B403-0A886EB45A9B}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-113354.jpg",
    "imagePath": "images/artwork_511_01.jpg"
  },
  {
    "arcgisGlobalId": "{63AE7383-C54E-4380-B03E-34BB265A7DA5}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-123415.jpg",
    "imagePath": "images/artwork_287_01.jpg"
  },
  {
    "arcgisGlobalId": "{0297697F-4081-48FD-A21C-86A3DF460A59}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-115439.jpg",
    "imagePath": "images/artwork_005_01.jpg"
  },
  {
    "arcgisGlobalId": "{AD4E00C5-3056-44D9-8C1C-C0988C2554C9}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-124424.jpg",
    "imagePath": "images/artwork_524_01.jpg"
  },
  {
    "arcgisGlobalId": "{8764B81B-A715-4119-9B5D-D7610BC6C374}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-115734.jpg",
    "imagePath": "images/artwork_408_01.jpg"
  },
  {
    "arcgisGlobalId": "{C9BA68EF-4220-4D1E-BA0A-8FB7D76F219E}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-125903.jpg",
    "imagePath": "images/artwork_621_01.jpg"
  },
  {
    "arcgisGlobalId": "{8C7281A0-7658-450F-AFCE-00767FC85A9F}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-120156.jpg",
    "imagePath": "images/artwork_420_01.jpg"
  },
  {
    "arcgisGlobalId": "{EE985885-BB30-4922-B7B7-F3CA16E9AA42}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-120316.jpg",
    "imagePath": "images/artwork_727_01.jpg"
  },
  {
    "arcgisGlobalId": "{F2E12746-78D0-4108-99E4-B1C44DEAE455}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-130108.jpg",
    "imagePath": "images/artwork_740_01.jpg"
  },
  {
    "arcgisGlobalId": "{5F8FD17E-C6B2-4CBF-8723-EE7CCE348668}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-131933.jpg",
    "imagePath": "images/artwork_267_01.jpg"
  },
  {
    "arcgisGlobalId": "{2989241C-7EC8-4DD4-9CFB-636C8BBBE561}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-120514.jpg",
    "imagePath": "images/artwork_103_01.jpg"
  },
  {
    "arcgisGlobalId": "{A8EF9B76-776C-49FB-BB35-D61E82A2841F}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-132435.jpg",
    "imagePath": "images/artwork_506_01.jpg"
  },
  {
    "arcgisGlobalId": "{AD442DB5-6B76-466A-A852-875486BF549D}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-133231.jpg",
    "imagePath": "images/artwork_523_01.jpg"
  },
  {
    "arcgisGlobalId": "{328F3EFA-AC71-41A8-B297-3E567D3975D6}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-120634.jpg",
    "imagePath": "images/artwork_131_01.jpg"
  },
  {
    "arcgisGlobalId": "{EF60A52F-EBB0-45F6-A714-08D801449F9E}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-133846.jpg",
    "imagePath": "images/artwork_730_01.jpg"
  },
  {
    "arcgisGlobalId": "{97CD90B0-4BBF-421D-A6E9-F99FD3522C37}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-121004.jpg",
    "imagePath": "images/artwork_450_01.jpg"
  },
  {
    "arcgisGlobalId": "{37942C24-E62A-4987-88DB-A70B8F9C8608}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-121141.jpg",
    "imagePath": "images/artwork_149_01.jpg"
  },
  {
    "arcgisGlobalId": "{F5344966-7069-4BED-92C4-90CEAF21BCC5}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-122106.jpg",
    "imagePath": "images/artwork_747_01.jpg"
  },
  {
    "arcgisGlobalId": "{C369C599-B7B7-43B4-B52D-15F69AA9A6C9}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-123445.jpg",
    "imagePath": "images/artwork_602_01.jpg"
  },
  {
    "arcgisGlobalId": "{0A8BFAB6-80DB-43A4-9142-69B2799F3DFF}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-123743.jpg",
    "imagePath": "images/artwork_036_01.jpg"
  },
  {
    "arcgisGlobalId": "{07248D05-C70C-404E-A0D7-12629F263597}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-124406.jpg",
    "imagePath": "images/artwork_024_01.jpg"
  },
  {
    "arcgisGlobalId": "{72585653-F8B7-4A71-BDB0-A716FADD5896}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-124620.jpg",
    "imagePath": "images/artwork_333_01.jpg"
  },
  {
    "arcgisGlobalId": "{AF5A5639-C311-4EF5-99DE-EA14AB1C90C2}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-124929.jpg",
    "imagePath": "images/artwork_530_01.jpg"
  },
  {
    "arcgisGlobalId": "{98F879DF-E1D1-4270-87AE-0D228907F938}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-125239.jpg",
    "imagePath": "images/artwork_453_01.jpg"
  },
  {
    "arcgisGlobalId": "{1031DBF3-8E16-4C8F-AE45-A6FB3F317F22}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-125855.jpg",
    "imagePath": "images/artwork_051_01.jpg"
  },
  {
    "arcgisGlobalId": "{23AADB0F-0946-4CE9-B935-0E93B468C64F}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-130547.jpg",
    "imagePath": "images/artwork_095_01.jpg"
  },
  {
    "arcgisGlobalId": "{14B5E344-3C9E-424C-99F7-F598A1783966}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-131312.jpg",
    "imagePath": "images/artwork_064_01.jpg"
  },
  {
    "arcgisGlobalId": "{50890632-4A01-48BA-AB16-B8850A28FF9C}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-131635.jpg",
    "imagePath": "images/artwork_221_01.jpg"
  },
  {
    "arcgisGlobalId": "{D3BA1973-465C-4045-A4B4-9CB58CA9342F}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-132106.jpg",
    "imagePath": "images/artwork_649_01.jpg"
  },
  {
    "arcgisGlobalId": "{5BA6CF54-465C-44E6-90AC-CEB0DCC1528B}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-132416.jpg",
    "imagePath": "images/artwork_250_01.jpg"
  },
  {
    "arcgisGlobalId": "{A7F41B1F-61B5-4A10-82F8-A1088B2E9268}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-132747.jpg",
    "imagePath": "images/artwork_500_01.jpg"
  },
  {
    "arcgisGlobalId": "{611FAC97-BE83-488C-9EC2-8854DC4D7FF6}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-133302.jpg",
    "imagePath": "images/artwork_275_01.jpg"
  },
  {
    "arcgisGlobalId": "{663AE99F-1B43-4A72-B67E-530B88109485}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-133430.jpg",
    "imagePath": "images/artwork_295_01.jpg"
  },
  {
    "arcgisGlobalId": "{32F74112-0296-44B9-ABEA-C1AFBCDC8EAF}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-133450.jpg",
    "imagePath": "images/artwork_134_01.jpg"
  },
  {
    "arcgisGlobalId": "{9619681E-57A2-4843-8678-6764F240278E}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-133504.jpg",
    "imagePath": "images/artwork_443_01.jpg"
  },
  {
    "arcgisGlobalId": "{10C9792D-419A-4CF3-BD97-0245F5720D47}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-111630.jpg",
    "imagePath": "images/artwork_052_01.jpg"
  },
  {
    "arcgisGlobalId": "{764188BA-4CF3-42D4-AA07-3C1B44BB0BA4}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-112004.jpg",
    "imagePath": "images/artwork_346_01.jpg"
  },
  {
    "arcgisGlobalId": "{CFEAB7D3-5BFC-4C73-B66C-5E581E0DFD57}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-113903.jpg",
    "imagePath": "images/artwork_638_01.jpg"
  },
  {
    "arcgisGlobalId": "{DFCB9299-A77C-4FED-844D-B4BC44F00702}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-115542.jpg",
    "imagePath": "images/artwork_688_01.jpg"
  },
  {
    "arcgisGlobalId": "{2A426E86-32A3-4F83-90C6-B38A8E041730}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-120046.jpg",
    "imagePath": "images/artwork_105_01.jpg"
  },
  {
    "arcgisGlobalId": "{C6810DAD-2D82-4D71-A91E-331CAF60045B}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-120057.jpg",
    "imagePath": "images/artwork_611_01.jpg"
  },
  {
    "arcgisGlobalId": "{607F9BB7-5338-44D9-9CCC-EBD5481B2400}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-191139.PNG",
    "imagePath": "images/artwork_271_01.jpg"
  },
  {
    "arcgisGlobalId": "{55295E18-B3AF-4897-BACC-4C0C4578EC48}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-191457.PNG",
    "imagePath": "images/artwork_238_01.jpg"
  },
  {
    "arcgisGlobalId": "{605FDEE1-BD04-415E-AE6E-07BA327C568D}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-192450.PNG",
    "imagePath": "images/artwork_270_01.jpg"
  },
  {
    "arcgisGlobalId": "{6E2F2BA1-E7FE-4C46-87A5-AE39B2C21286}",
    "attachmentId": null,
    "originalFilename": "photos-20261130-192802.PNG",
    "imagePath": "images/artwork_322_01.jpg"
  },
  {
    "arcgisGlobalId": "{E9894456-29C3-47AF-943E-374EC384F456}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-104234.jpg",
    "imagePath": "images/artwork_712_01.jpg"
  },
  {
    "arcgisGlobalId": "{1EA8D92E-8E00-480D-B83F-8B5AA4811667}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-104435.jpg",
    "imagePath": "images/artwork_084_01.jpg"
  },
  {
    "arcgisGlobalId": "{23DED974-0082-453A-B7F7-91C519155A78}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-104819.jpg",
    "imagePath": "images/artwork_096_01.jpg"
  },
  {
    "arcgisGlobalId": "{BC53750E-6D5B-4A73-A04D-9CA24CDF233F}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-105255.jpg",
    "imagePath": "images/artwork_582_01.jpg"
  },
  {
    "arcgisGlobalId": "{48991F91-0BFE-4855-A319-FE75FCBA538D}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-105557.jpg",
    "imagePath": "images/artwork_191_01.jpg"
  },
  {
    "arcgisGlobalId": "{BDC17B2D-5B01-492B-BF02-BA84789F9A67}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-110043.jpg",
    "imagePath": "images/artwork_586_01.jpg"
  },
  {
    "arcgisGlobalId": "{F9E10F5E-277C-409F-B8ED-B6EC7A0005CE}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-110213.jpg",
    "imagePath": "images/artwork_766_01.jpg"
  },
  {
    "arcgisGlobalId": "{DC210954-2193-4979-8E62-5E6198808B4A}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-110436.jpg",
    "imagePath": "images/artwork_677_01.jpg"
  },
  {
    "arcgisGlobalId": "{B94E91F4-9C7D-4B2A-B3C1-F9B93B98BAF5}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-110726.jpg",
    "imagePath": "images/artwork_570_01.jpg"
  },
  {
    "arcgisGlobalId": "{7214C197-20DD-4A21-9F5A-424696A94D84}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-110948.jpg",
    "imagePath": "images/artwork_331_01.jpg"
  },
  {
    "arcgisGlobalId": "{66B37518-5583-4388-8E59-DED759974C56}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-111252.jpg",
    "imagePath": "images/artwork_298_01.jpg"
  },
  {
    "arcgisGlobalId": "{8E920099-8208-4615-9E62-FEB8577852CA}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-111748.jpg",
    "imagePath": "images/artwork_424_01.jpg"
  },
  {
    "arcgisGlobalId": "{609B6E73-3AF7-48CB-9673-F6FBD58D8E35}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-111915.jpg",
    "imagePath": "images/artwork_273_01.jpg"
  },
  {
    "arcgisGlobalId": "{1C8E449B-5743-4311-9DC3-E038BC3A7126}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-112015.jpg",
    "imagePath": "images/artwork_079_01.jpg"
  },
  {
    "arcgisGlobalId": "{6B077242-263F-4A17-BCB2-B82390DE2DE7}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-112049.jpg",
    "imagePath": "images/artwork_313_01.jpg"
  },
  {
    "arcgisGlobalId": "{5CB801E8-DF86-44B3-860B-D3CFED5C4191}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-112125.jpg",
    "imagePath": "images/artwork_253_01.jpg"
  },
  {
    "arcgisGlobalId": "{0D09E652-B842-4134-986A-3EED75FEAD88}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-112231.jpg",
    "imagePath": "images/artwork_040_01.jpg"
  },
  {
    "arcgisGlobalId": "{3F35D2E2-9DC7-481F-9DDD-CDC6138C44A6}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-112407.jpg",
    "imagePath": "images/artwork_168_01.jpg"
  },
  {
    "arcgisGlobalId": "{D2613413-3E26-4871-95A1-093857BE506E}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-112437.jpg",
    "imagePath": "images/artwork_645_01.jpg"
  },
  {
    "arcgisGlobalId": "{899D7BE6-3A6F-4280-93CD-473BCE96BD99}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-112615.jpg",
    "imagePath": "images/artwork_414_01.jpg"
  },
  {
    "arcgisGlobalId": "{4FDC63B1-603E-4733-BECE-9C15C889431E}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-113359.jpg",
    "imagePath": "images/artwork_218_01.jpg"
  },
  {
    "arcgisGlobalId": "{A753FC8C-5155-477A-B68D-E3C868CD6384}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-113500.jpg",
    "imagePath": "images/artwork_499_01.jpg"
  },
  {
    "arcgisGlobalId": "{E84CF11E-2324-4BA4-BC7D-855F15CF83F5}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-114035.jpg",
    "imagePath": "images/artwork_709_01.jpg"
  },
  {
    "arcgisGlobalId": "{917401D4-3009-46D7-8740-D63727A99682}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-114057.jpg",
    "imagePath": "images/artwork_433_01.jpg"
  },
  {
    "arcgisGlobalId": "{6149DBC9-05F8-4265-B90D-E6EFB77DEB02}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-114119.jpg",
    "imagePath": "images/artwork_278_01.jpg"
  },
  {
    "arcgisGlobalId": "{FEC0E8B8-479F-47B1-83C7-802210FEB5BB}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-114437.jpg",
    "imagePath": "images/artwork_784_01.jpg"
  },
  {
    "arcgisGlobalId": "{7BBB1F2C-F660-4767-8AE5-17F9731225C4}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-114628.jpg",
    "imagePath": "images/artwork_366_01.jpg"
  },
  {
    "arcgisGlobalId": "{59B7816F-4EB9-4461-8B3D-B40241CD9B41}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-114653.jpg",
    "imagePath": "images/artwork_245_01.jpg"
  },
  {
    "arcgisGlobalId": "{38091C82-E2FE-40FC-8A88-6DBBCB985785}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-114755.jpg",
    "imagePath": "images/artwork_150_01.jpg"
  },
  {
    "arcgisGlobalId": "{9B6C359C-D9D4-4251-B439-3DB43B0F7F74}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-114821.jpg",
    "imagePath": "images/artwork_461_01.jpg"
  },
  {
    "arcgisGlobalId": "{8A5930AA-1553-40BC-AAD6-563D413033A2}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-115119.jpg",
    "imagePath": "images/artwork_417_01.jpg"
  },
  {
    "arcgisGlobalId": "{090FED08-0968-4C4C-9535-FA51E67E525B}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-115352.jpg",
    "imagePath": "images/artwork_030_01.jpg"
  },
  {
    "arcgisGlobalId": "{2C8AE468-A969-4658-A5EC-FA2334DB0111}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-115513.jpg",
    "imagePath": "images/artwork_112_01.jpg"
  },
  {
    "arcgisGlobalId": "{137FC471-48EF-4094-A85E-BD80C3E1F6E4}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-115613.jpg",
    "imagePath": "images/artwork_060_01.jpg"
  },
  {
    "arcgisGlobalId": "{2CC97720-F9F7-4786-8BA8-AB3314DCE4DE}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-115634.jpg",
    "imagePath": "images/artwork_113_01.jpg"
  },
  {
    "arcgisGlobalId": "{C073DBD4-E1A4-4808-A9A4-C770A64491E6}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-115804.jpg",
    "imagePath": "images/artwork_594_01.jpg"
  },
  {
    "arcgisGlobalId": "{EC39C4EF-2D62-4374-A622-68C5483B21A9}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-120249.jpg",
    "imagePath": "images/artwork_723_01.jpg"
  },
  {
    "arcgisGlobalId": "{905D8449-6570-4609-B863-111B6F1CB994}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-120419.jpg",
    "imagePath": "images/artwork_428_01.jpg"
  },
  {
    "arcgisGlobalId": "{9EB5AD04-9124-4573-B599-9F4B01D583BF}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-120522.jpg",
    "imagePath": "images/artwork_474_01.jpg"
  },
  {
    "arcgisGlobalId": "{392156AE-EAC6-479D-9A65-6FF04027F7D9}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-121337.jpg",
    "imagePath": "images/artwork_154_01.jpg"
  },
  {
    "arcgisGlobalId": "{4B96C507-45B4-42FF-B93E-6EA95D9BB501}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-121359.jpg",
    "imagePath": "images/artwork_206_01.jpg"
  },
  {
    "arcgisGlobalId": "{36EFA4C6-D3CB-420E-B99D-4CF06BC3AF05}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-121645.jpg",
    "imagePath": "images/artwork_147_01.jpg"
  },
  {
    "arcgisGlobalId": "{E2F8E522-F881-497C-B369-429CF089B34F}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-121902.jpg",
    "imagePath": "images/artwork_699_01.jpg"
  },
  {
    "arcgisGlobalId": "{D6F64C30-69DB-4D76-94F5-0BE8B8E568AB}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-122004.jpg",
    "imagePath": "images/artwork_665_01.jpg"
  },
  {
    "arcgisGlobalId": "{B7469482-F2BD-43CA-BE0B-AA6676EE980B}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-122446.jpg",
    "imagePath": "images/artwork_561_01.jpg"
  },
  {
    "arcgisGlobalId": "{D8D9E0DC-B994-480A-A50D-96DA195367C7}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-122810.jpg",
    "imagePath": "images/artwork_667_01.jpg"
  },
  {
    "arcgisGlobalId": "{35C8E98E-64BE-4E50-ADBD-8C3565D9FB72}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-123144.jpg",
    "imagePath": "images/artwork_142_01.jpg"
  },
  {
    "arcgisGlobalId": "{84DFA278-0F91-4B9A-B95D-BBF1A5CD932D}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-123542.jpg",
    "imagePath": "images/artwork_398_01.jpg"
  },
  {
    "arcgisGlobalId": "{FC97EE36-A67C-4CFC-A1AD-62EBF20EDEF4}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-123709.jpg",
    "imagePath": "images/artwork_777_01.jpg"
  },
  {
    "arcgisGlobalId": "{A88FDE0A-3A28-43FA-B343-53372A6F18A2}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-123756.jpg",
    "imagePath": "images/artwork_504_01.jpg"
  },
  {
    "arcgisGlobalId": "{AEC3C0E5-75CF-4E89-8BE6-B3759336E0B8}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-123832.jpg",
    "imagePath": "images/artwork_527_01.jpg"
  },
  {
    "arcgisGlobalId": "{D78705D4-720B-455E-AC92-B0FF0E4C35AB}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-123919.jpg",
    "imagePath": "images/artwork_666_01.jpg"
  },
  {
    "arcgisGlobalId": "{C4640B52-697D-4D7C-B18D-6C11515F2589}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-124826.jpg",
    "imagePath": "images/artwork_606_01.jpg"
  },
  {
    "arcgisGlobalId": "{4D7CC352-8EAE-421E-B283-3DD6426064CF}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-124926.jpg",
    "imagePath": "images/artwork_212_01.jpg"
  },
  {
    "arcgisGlobalId": "{C5DC11BF-762E-4A24-B17C-1764A8705E6A}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-125504.jpg",
    "imagePath": "images/artwork_610_01.jpg"
  },
  {
    "arcgisGlobalId": "{4C785D10-3F20-4E58-B587-0B7B4602D5F1}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-125639.jpg",
    "imagePath": "images/artwork_210_01.jpg"
  },
  {
    "arcgisGlobalId": "{AD816ACC-D136-436B-89D0-EE096B501D1F}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-125819.jpg",
    "imagePath": "images/artwork_526_01.jpg"
  },
  {
    "arcgisGlobalId": "{79CAF5F1-4674-499E-AC3D-A149E8FB9BC8}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-125953.jpg",
    "imagePath": "images/artwork_360_01.jpg"
  },
  {
    "arcgisGlobalId": "{5F2F7148-1C66-4882-AE67-5C458DEE22AB}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-130715.jpg",
    "imagePath": "images/artwork_264_01.jpg"
  },
  {
    "arcgisGlobalId": "{F1DB57D7-3D19-4FA1-A34A-DA7F905BC755}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-131127.jpg",
    "imagePath": "images/artwork_735_01.jpg"
  },
  {
    "arcgisGlobalId": "{B52CA5D9-7A70-4E4A-8AB7-C8F3478ADB65}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-131301.jpg",
    "imagePath": "images/artwork_557_01.jpg"
  },
  {
    "arcgisGlobalId": "{99D55DD5-A4B5-49DF-8598-97ACD40F1611}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-131739.jpg",
    "imagePath": "images/artwork_457_01.jpg"
  },
  {
    "arcgisGlobalId": "{D8DA5705-33BC-4961-A643-7D796BF638E6}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-131939.jpg",
    "imagePath": "images/artwork_668_01.jpg"
  },
  {
    "arcgisGlobalId": "{FAB0E713-0633-4C0C-99A1-634C4C512886}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-132312.jpg",
    "imagePath": "images/artwork_769_01.jpg"
  },
  {
    "arcgisGlobalId": "{330C43A5-E9A4-42E6-B66F-8F93326566D1}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-124053.jpg",
    "imagePath": "images/artwork_136_01.jpg"
  },
  {
    "arcgisGlobalId": "{8BF18373-877E-4964-9652-1BF466D82036}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-124118.jpg",
    "imagePath": "images/artwork_419_01.jpg"
  },
  {
    "arcgisGlobalId": "{27A0EC43-6FD4-427F-99FA-6A1731A4CC01}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-124138.jpg",
    "imagePath": "images/artwork_101_01.jpg"
  },
  {
    "arcgisGlobalId": "{548B1880-6071-4D26-80A4-1379FAB8CF15}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-132559.jpg",
    "imagePath": "images/artwork_233_01.jpg"
  },
  {
    "arcgisGlobalId": "{F39F322A-B37D-4CE1-89BD-D1208A05D074}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-132649.jpg",
    "imagePath": "images/artwork_741_01.jpg"
  },
  {
    "arcgisGlobalId": "{B017EAFE-9A73-44CE-BC71-56B0412E19E0}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-132723.jpg",
    "imagePath": "images/artwork_535_01.jpg"
  },
  {
    "arcgisGlobalId": "{95C410EE-9993-4713-A4E3-8F6340D9E6EF}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-132826.jpg",
    "imagePath": "images/artwork_441_01.jpg"
  },
  {
    "arcgisGlobalId": "{2F7B821F-C39A-46C0-8F1C-B15EDC497543}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-132900.jpg",
    "imagePath": "images/artwork_123_01.jpg"
  },
  {
    "arcgisGlobalId": "{4BC5DEB7-0889-4B65-9465-AA1856C1319F}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-132937.jpg",
    "imagePath": "images/artwork_207_01.jpg"
  },
  {
    "arcgisGlobalId": "{86B50D43-558A-4069-9EA9-C53BCF0E3CAF}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-134020.jpg",
    "imagePath": "images/artwork_407_01.jpg"
  },
  {
    "arcgisGlobalId": "{39110F70-4AD9-47A4-B6B5-25732DB5CD33}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-134413.jpg",
    "imagePath": "images/artwork_153_01.jpg"
  },
  {
    "arcgisGlobalId": "{7962461F-712D-40C9-B863-C51E5F6ABD71}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-134453.jpg",
    "imagePath": "images/artwork_357_01.jpg"
  },
  {
    "arcgisGlobalId": "{3E8EDBC6-CB37-4A6C-BEEE-1EA384FD553A}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-134800.jpg",
    "imagePath": "images/artwork_166_01.jpg"
  },
  {
    "arcgisGlobalId": "{D08AB304-F831-4620-93EE-DB0B9EC0150B}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-135225.jpg",
    "imagePath": "images/artwork_641_01.jpg"
  },
  {
    "arcgisGlobalId": "{06A4D4AC-6752-48B3-8A1E-9B6FEA54D768}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-135519.jpg",
    "imagePath": "images/artwork_020_01.jpg"
  },
  {
    "arcgisGlobalId": "{6125F88C-CE83-4BFB-AE9A-331F8C7FF00C}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-141833.jpg",
    "imagePath": "images/artwork_276_01.jpg"
  },
  {
    "arcgisGlobalId": "{5EACCA41-0F23-4594-97B3-4993A2DB41D3}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-142720.jpg",
    "imagePath": "images/artwork_260_01.jpg"
  },
  {
    "arcgisGlobalId": "{009841E0-8402-4B37-A91C-DDB23AD45BAD}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-145240.jpg",
    "imagePath": "images/artwork_002_01.jpg"
  },
  {
    "arcgisGlobalId": "{DEFF7FB9-1E1D-4066-80ED-680E1234C168}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-150158.jpg",
    "imagePath": "images/artwork_684_01.jpg"
  },
  {
    "arcgisGlobalId": "{0D53C7F9-34E8-424F-8448-043ECDEAAAB9}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-150438.jpg",
    "imagePath": "images/artwork_042_01.jpg"
  },
  {
    "arcgisGlobalId": "{758765FB-CA18-449C-9B05-D653C650B7B9}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-114927.jpg",
    "imagePath": "images/artwork_344_01.jpg"
  },
  {
    "arcgisGlobalId": "{3AACE86B-9EBB-4B75-B41D-E0D6B42B6472}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-115446.jpg",
    "imagePath": "images/artwork_161_01.jpg"
  },
  {
    "arcgisGlobalId": "{FAEC7689-8D75-40CA-A558-CB5381353735}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-122442.jpg",
    "imagePath": "images/artwork_770_01.jpg"
  },
  {
    "arcgisGlobalId": "{2AA423CE-751E-4E2D-BE36-8645E44E30C8}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-122720.jpg",
    "imagePath": "images/artwork_106_01.jpg"
  },
  {
    "arcgisGlobalId": "{3D968C15-8C2A-48F4-9615-0303E5B02BF3}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-130509.jpg",
    "imagePath": "images/artwork_164_01.jpg"
  },
  {
    "arcgisGlobalId": "{BDC22F0E-A885-405D-BCFF-13AB3452C935}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-140542.jpg",
    "imagePath": "images/artwork_587_01.jpg"
  },
  {
    "arcgisGlobalId": "{82649B88-E7CA-4637-8A9F-0F2A1C1B1ADE}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-143310.jpg",
    "imagePath": "images/artwork_389_01.jpg"
  },
  {
    "arcgisGlobalId": "{6F501FF7-0021-42C6-88A1-F58D48C1A88D}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-144050.jpg",
    "imagePath": "images/artwork_324_01.jpg"
  },
  {
    "arcgisGlobalId": "{2971F1B6-1628-4805-9CB3-3212A3BC7DBD}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-144425.jpg",
    "imagePath": "images/artwork_102_01.jpg"
  },
  {
    "arcgisGlobalId": "{C9F8B82F-2751-4F66-9B3A-E6EA8B829E08}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-132553.jpg",
    "imagePath": "images/artwork_622_01.jpg"
  },
  {
    "arcgisGlobalId": "{0588725F-6DAB-4EB1-8B3E-897949265973}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-105312.jpg",
    "imagePath": "images/artwork_017_01.jpg"
  },
  {
    "arcgisGlobalId": "{42685F08-8853-4FC8-9A6B-9B9296729F78}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-112433.jpg",
    "imagePath": "images/artwork_174_01.jpg"
  },
  {
    "arcgisGlobalId": "{D9FA1FEC-FD70-4D29-9377-517A214C1C7B}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-112455.jpg",
    "imagePath": "images/artwork_671_01.jpg"
  },
  {
    "arcgisGlobalId": "{A5FFBA69-89E9-457F-A9A3-9623B3B81391}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-115638.jpg",
    "imagePath": "images/artwork_497_01.jpg"
  },
  {
    "arcgisGlobalId": "{C4ACA9CF-82A6-4EE3-AD9E-75A2D9439EA4}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-121712.jpg",
    "imagePath": "images/artwork_607_01.jpg"
  },
  {
    "arcgisGlobalId": "{1499C6BD-158E-4629-AE81-A46584F09C1D}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-123737.jpg",
    "imagePath": "images/artwork_063_01.jpg"
  },
  {
    "arcgisGlobalId": "{69F90DD0-C5AD-4703-9F2F-C60CA755507E}",
    "attachmentId": null,
    "originalFilename": "photos-20261201-123942.jpg",
    "imagePath": "images/artwork_304_01.jpg"
  },
  {
    "arcgisGlobalId": "{9D43D4D7-EB03-4DB6-B0EC-198B96185FEB}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-123233.jpg",
    "imagePath": "images/artwork_467_01.jpg"
  },
  {
    "arcgisGlobalId": "{C8AA510A-5968-4285-B6ED-51891C72CF5C}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-123638.jpg",
    "imagePath": "images/artwork_616_01.jpg"
  },
  {
    "arcgisGlobalId": "{4EBD3FC8-CE24-4665-AA61-EA35F29EF357}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-123737.jpg",
    "imagePath": "images/artwork_213_01.jpg"
  },
  {
    "arcgisGlobalId": "{6A3B182A-7961-4C9D-B414-71B23BF454A7}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-123957.jpg",
    "imagePath": "images/artwork_307_01.jpg"
  },
  {
    "arcgisGlobalId": "{965F0463-4FE5-43C4-BF16-9CD93640831C}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-124158.jpg",
    "imagePath": "images/artwork_444_01.jpg"
  },
  {
    "arcgisGlobalId": "{58F87B37-01B6-4B2E-852E-16FDEA40833F}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-124234.jpg",
    "imagePath": "images/artwork_242_01.jpg"
  },
  {
    "arcgisGlobalId": "{3C07548E-C83F-4F09-BC9C-6AE6DD1DA7AD}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-124901.jpg",
    "imagePath": "images/artwork_163_01.jpg"
  },
  {
    "arcgisGlobalId": "{041E06A9-751B-42F3-954A-84E35AF44178}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-125115.jpg",
    "imagePath": "images/artwork_014_01.jpg"
  },
  {
    "arcgisGlobalId": "{321EE1D5-494F-4F9B-8896-C1C8B68787D9}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-125154.jpg",
    "imagePath": "images/artwork_128_01.jpg"
  },
  {
    "arcgisGlobalId": "{B8A05C8A-D2C4-42FA-92D7-994F8BD37B96}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-125537.jpg",
    "imagePath": "images/artwork_567_01.jpg"
  },
  {
    "arcgisGlobalId": "{71E0793C-3358-414E-8214-531736123F1C}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-125835.jpg",
    "imagePath": "images/artwork_329_01.jpg"
  },
  {
    "arcgisGlobalId": "{DEEA4852-2896-4A8C-AA2D-F4451BEE763A}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-130444.jpg",
    "imagePath": "images/artwork_683_01.jpg"
  },
  {
    "arcgisGlobalId": "{FDA9B842-2A27-413C-8B1E-D18C84BA0C5F}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-130802.jpg",
    "imagePath": "images/artwork_779_01.jpg"
  },
  {
    "arcgisGlobalId": "{DC889A1F-1F87-49AE-8C3A-E2FB3C3F9CD6}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-131118.jpg",
    "imagePath": "images/artwork_678_01.jpg"
  },
  {
    "arcgisGlobalId": "{3454F4B0-B8F5-42EF-A1C3-17CAB0BD6B33}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-131409.jpg",
    "imagePath": "images/artwork_139_01.jpg"
  },
  {
    "arcgisGlobalId": "{7254A027-90D9-4B8B-8480-C94F1B4E837C}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-131428.jpg",
    "imagePath": "images/artwork_332_01.jpg"
  },
  {
    "arcgisGlobalId": "{39A663E5-4EB8-4899-8B93-A61907E6EEF3}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-131810.jpg",
    "imagePath": "images/artwork_155_01.jpg"
  },
  {
    "arcgisGlobalId": "{7BAF4FE1-F1B7-4BD0-907F-68946F5FF7B8}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-131856.jpg",
    "imagePath": "images/artwork_365_01.jpg"
  },
  {
    "arcgisGlobalId": "{3100C0C1-2524-413F-9648-92BF6BC4F06D}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-123250.jpg",
    "imagePath": "images/artwork_125_01.jpg"
  },
  {
    "arcgisGlobalId": "{100DA79B-FF4F-458F-BEDC-2B81F6A0B4BE}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-151714.jpg",
    "imagePath": "images/artwork_050_01.jpg"
  },
  {
    "arcgisGlobalId": "{2D23BC01-98E5-4679-AA8C-B6E16788CE4C}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-151847.jpg",
    "imagePath": "images/artwork_115_01.jpg"
  },
  {
    "arcgisGlobalId": "{626D15F8-4F86-4DDF-A525-B5121A0A85B9}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-152310.jpg",
    "imagePath": "images/artwork_282_01.jpg"
  },
  {
    "arcgisGlobalId": "{9B1BA004-4BF5-41EE-8D71-F900D3B479EC}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-152445.jpg",
    "imagePath": "images/artwork_460_01.jpg"
  },
  {
    "arcgisGlobalId": "{F6485C50-C231-4068-827A-E215675A34BA}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-152511.jpg",
    "imagePath": "images/artwork_750_01.jpg"
  },
  {
    "arcgisGlobalId": "{B939ABC2-F6CD-410E-9172-4A8D322311CB}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-152635.jpg",
    "imagePath": "images/artwork_569_01.jpg"
  },
  {
    "arcgisGlobalId": "{A7F75F22-F517-4525-B306-68A146562354}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-152744.jpg",
    "imagePath": "images/artwork_501_01.jpg"
  },
  {
    "arcgisGlobalId": "{85EE4E3D-2AD3-41D6-B9D2-60C58DAA20F5}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-154207.jpg",
    "imagePath": "images/artwork_405_01.jpg"
  },
  {
    "arcgisGlobalId": "{6A128087-61D6-4256-80FE-92865478196B}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-122607.jpg",
    "imagePath": "images/artwork_306_01.jpg"
  },
  {
    "arcgisGlobalId": "{E458CD3D-D6B8-4486-B134-050193FD81BA}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-131643.jpg",
    "imagePath": "images/artwork_701_01.jpg"
  },
  {
    "arcgisGlobalId": "{E458CD3D-D6B8-4486-B134-050193FD81BA}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-131656.jpg",
    "imagePath": "images/artwork_701_02.jpg"
  },
  {
    "arcgisGlobalId": "{489F3EC1-A017-439D-BF06-F90D35A71621}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-135952.jpg",
    "imagePath": "images/artwork_192_01.jpg"
  },
  {
    "arcgisGlobalId": "{1E1BE104-276E-4DFB-AE5E-B4B214ADB55B}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-140230.jpg",
    "imagePath": "images/artwork_080_01.jpg"
  },
  {
    "arcgisGlobalId": "{B51C6D58-81CA-42E8-9AEE-3259DC90D459}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-140355.jpg",
    "imagePath": "images/artwork_556_01.jpg"
  },
  {
    "arcgisGlobalId": "{CB0C77AE-4371-4FBC-B7BD-B0AEC416A657}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-121451.jpg",
    "imagePath": "images/artwork_624_01.jpg"
  },
  {
    "arcgisGlobalId": "{5283C59A-81DA-4141-954D-5D1B75084123}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-122047.jpg",
    "imagePath": "images/artwork_227_01.jpg"
  },
  {
    "arcgisGlobalId": "{A9136BFD-81E6-4E44-817A-0F30320854EC}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-122248.jpg",
    "imagePath": "images/artwork_507_01.jpg"
  },
  {
    "arcgisGlobalId": "{61051722-733B-4068-9059-3E12B245515B}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-122307.jpg",
    "imagePath": "images/artwork_274_01.jpg"
  },
  {
    "arcgisGlobalId": "{3316A1D7-A075-4DFC-AD3F-890921A310AE}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-122445.jpg",
    "imagePath": "images/artwork_137_01.jpg"
  },
  {
    "arcgisGlobalId": "{C8C10307-EC12-4F4C-9C16-4B6E7AAEB31C}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-122519.jpg",
    "imagePath": "images/artwork_617_01.jpg"
  },
  {
    "arcgisGlobalId": "{734980F1-97EA-4757-89C8-F15E702E647A}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-122542.jpg",
    "imagePath": "images/artwork_334_01.jpg"
  },
  {
    "arcgisGlobalId": "{9D678F24-2DDA-46B2-948A-73A523AD98F9}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-123103.jpg",
    "imagePath": "images/artwork_468_01.jpg"
  },
  {
    "arcgisGlobalId": "{B3D61900-C8E3-4B6D-94EA-B752EA6E5CA8}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-123557.jpg",
    "imagePath": "images/artwork_550_01.jpg"
  },
  {
    "arcgisGlobalId": "{1FEBD20E-13A4-4E37-A026-53A41D042B9A}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-123651.jpg",
    "imagePath": "images/artwork_086_01.jpg"
  },
  {
    "arcgisGlobalId": "{9C23A397-19EF-4888-82F8-F1035CEE8BA2}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-124530.jpg",
    "imagePath": "images/artwork_462_01.jpg"
  },
  {
    "arcgisGlobalId": "{E8BF95E6-8516-4C9F-9C47-3EFDE8D48CA1}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-130007.jpg",
    "imagePath": "images/artwork_710_01.jpg"
  },
  {
    "arcgisGlobalId": "{1AC65027-4DB5-402F-8765-5697E7C6B0BC}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-130054.jpg",
    "imagePath": "images/artwork_074_01.jpg"
  },
  {
    "arcgisGlobalId": "{1765FA13-B6BB-41D6-95ED-4792BCF9BD2F}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-130125.jpg",
    "imagePath": "images/artwork_070_01.jpg"
  },
  {
    "arcgisGlobalId": "{9E82BEEA-4780-4385-98F5-42E66D658392}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-130157.jpg",
    "imagePath": "images/artwork_472_01.jpg"
  },
  {
    "arcgisGlobalId": "{2F143026-BC31-4D67-BB00-D6DC387441B4}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-130340.jpg",
    "imagePath": "images/artwork_121_01.jpg"
  },
  {
    "arcgisGlobalId": "{EB8FB2FA-8E75-484E-A089-A7BB11AE7FC4}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-131025.jpg",
    "imagePath": "images/artwork_721_01.jpg"
  },
  {
    "arcgisGlobalId": "{E0C11906-6E3B-4E9F-8A85-91C32D604049}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-131656.jpg",
    "imagePath": "images/artwork_692_01.jpg"
  },
  {
    "arcgisGlobalId": "{E0C11906-6E3B-4E9F-8A85-91C32D604049}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-131707.jpg",
    "imagePath": "images/artwork_692_02.jpg"
  },
  {
    "arcgisGlobalId": "{D65D1759-2FCE-4301-A2B4-97050B1A54D7}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-131835.jpg",
    "imagePath": "images/artwork_660_01.jpg"
  },
  {
    "arcgisGlobalId": "{A8A65809-7664-4E2C-A3D7-39F258E185EF}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-132244.jpg",
    "imagePath": "images/artwork_505_01.jpg"
  },
  {
    "arcgisGlobalId": "{DFF574A1-2C1F-48AE-BCFD-C491A310885D}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-132602.jpg",
    "imagePath": "images/artwork_689_01.jpg"
  },
  {
    "arcgisGlobalId": "{1E574340-4F02-4793-88F4-3095C6462525}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-133010.jpg",
    "imagePath": "images/artwork_082_01.jpg"
  },
  {
    "arcgisGlobalId": "{81BE0781-45FA-4910-86C2-6D2861F85BA5}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-133147.jpg",
    "imagePath": "images/artwork_385_01.jpg"
  },
  {
    "arcgisGlobalId": "{BF721B0C-CFCF-47C3-928A-A7E6048BF703}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-133705.jpg",
    "imagePath": "images/artwork_592_01.jpg"
  },
  {
    "arcgisGlobalId": "{B3346314-5C07-4CBA-AFBB-46445CE675C5}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-134225.jpg",
    "imagePath": "images/artwork_548_01.jpg"
  },
  {
    "arcgisGlobalId": "{970D162F-057D-43B1-9721-B68918281FD4}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-134305.jpg",
    "imagePath": "images/artwork_447_01.jpg"
  },
  {
    "arcgisGlobalId": "{5E1DC10B-06F8-4428-9027-6228B93800C4}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-134400.jpg",
    "imagePath": "images/artwork_256_01.jpg"
  },
  {
    "arcgisGlobalId": "{D468F84F-2E79-4DC0-9752-DDFDDF7F970C}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-134442.jpg",
    "imagePath": "images/artwork_651_01.jpg"
  },
  {
    "arcgisGlobalId": "{6667C795-3EF7-4274-BD03-F6F80BF55C5D}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-135542.jpg",
    "imagePath": "images/artwork_297_01.jpg"
  },
  {
    "arcgisGlobalId": "{12819E25-038F-4000-BEB8-182C797D112B}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-141608.jpg",
    "imagePath": "images/artwork_058_01.jpg"
  },
  {
    "arcgisGlobalId": "{F8C421BC-7D08-401B-9469-EDED8C1A3894}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-131930.jpg",
    "imagePath": "images/artwork_761_01.jpg"
  },
  {
    "arcgisGlobalId": "{0FA6AD96-9C55-4441-86F1-C5634D1D10C3}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-142130.jpg",
    "imagePath": "images/artwork_045_01.jpg"
  },
  {
    "arcgisGlobalId": "{3E9810A3-B569-47E4-9E29-507DB6BD411F}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-142158.jpg",
    "imagePath": "images/artwork_167_01.jpg"
  },
  {
    "arcgisGlobalId": "{E30D9949-9CA7-4CBE-BF82-E522B3482991}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-132652.jpg",
    "imagePath": "images/artwork_700_01.jpg"
  },
  {
    "arcgisGlobalId": "{FF13C304-784E-48DC-9FBC-8C548F514B95}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-132802.jpg",
    "imagePath": "images/artwork_787_01.jpg"
  },
  {
    "arcgisGlobalId": "{53A4E7EF-BDF3-4AF8-8DCD-A0B39FB6C85F}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-132838.jpg",
    "imagePath": "images/artwork_231_01.jpg"
  },
  {
    "arcgisGlobalId": "{6362FB22-B420-4CF7-B18D-3F6F72303974}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-133144.jpg",
    "imagePath": "images/artwork_286_01.jpg"
  },
  {
    "arcgisGlobalId": "{77D1E7DB-95C2-46C2-AFB3-83EF6E772B35}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-133212.jpg",
    "imagePath": "images/artwork_353_01.jpg"
  },
  {
    "arcgisGlobalId": "{32FD93F4-FFBB-4937-897C-61C5F1FD9D66}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-133250.jpg",
    "imagePath": "images/artwork_135_01.jpg"
  },
  {
    "arcgisGlobalId": "{61D276F1-EF13-402C-AC4B-91FEC614A520}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-133324.jpg",
    "imagePath": "images/artwork_280_01.jpg"
  },
  {
    "arcgisGlobalId": "{DC036B98-2A63-48CD-9363-4141A6A19E5C}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-134604.jpg",
    "imagePath": "images/artwork_676_01.jpg"
  },
  {
    "arcgisGlobalId": "{A5231163-BA98-42D3-A523-AA9F0D89C5B4}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-134633.jpg",
    "imagePath": "images/artwork_495_01.jpg"
  },
  {
    "arcgisGlobalId": "{14278A75-6453-420F-BE56-AD498E08A646}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-134655.jpg",
    "imagePath": "images/artwork_062_01.jpg"
  },
  {
    "arcgisGlobalId": "{81BD8B1E-2FD4-4A26-BD35-1B4273C20718}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-135152.jpg",
    "imagePath": "images/artwork_384_01.jpg"
  },
  {
    "arcgisGlobalId": "{E2DA70B5-85BE-4332-A244-9FC1E72AE047}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-135943.jpg",
    "imagePath": "images/artwork_698_01.jpg"
  },
  {
    "arcgisGlobalId": "{D41C071E-6F49-4E4A-BB56-819E6CF6022F}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-140924.jpg",
    "imagePath": "images/artwork_650_01.jpg"
  },
  {
    "arcgisGlobalId": "{DF30C3CD-54D0-4CB6-8B6A-E689F46E6907}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-141043.jpg",
    "imagePath": "images/artwork_685_01.jpg"
  },
  {
    "arcgisGlobalId": "{D6DC170C-C16F-4A16-934F-2E670650E5A5}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-141136.jpg",
    "imagePath": "images/artwork_662_01.jpg"
  },
  {
    "arcgisGlobalId": "{BA553E5E-63D0-4A0E-A37D-B2D31C6D8BDC}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-141157.jpg",
    "imagePath": "images/artwork_576_01.jpg"
  },
  {
    "arcgisGlobalId": "{79474CB6-C24C-43CF-BFF2-9D8856D75C6F}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-141213.jpg",
    "imagePath": "images/artwork_356_01.jpg"
  },
  {
    "arcgisGlobalId": "{A1E450AA-1C23-4333-AD0A-5E0465B19248}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-142346.jpg",
    "imagePath": "images/artwork_488_01.jpg"
  },
  {
    "arcgisGlobalId": "{2FC13A56-DEAA-4DC5-8241-90ED01318DAD}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-142520.jpg",
    "imagePath": "images/artwork_124_01.jpg"
  },
  {
    "arcgisGlobalId": "{5F3DD4D1-6B31-48C3-9EFC-A21A88640F35}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-142648.jpg",
    "imagePath": "images/artwork_265_01.jpg"
  },
  {
    "arcgisGlobalId": "{4FA94C3B-854A-4CA8-ABB0-9493A9B4E55E}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-142830.jpg",
    "imagePath": "images/artwork_216_01.jpg"
  },
  {
    "arcgisGlobalId": "{B003596A-621A-404B-9C9C-18CC1DD938CC}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-143055.jpg",
    "imagePath": "images/artwork_534_01.jpg"
  },
  {
    "arcgisGlobalId": "{E7F4D5F4-72C5-4670-B81C-80DEDF1E11CB}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-144012.jpg",
    "imagePath": "images/artwork_708_01.jpg"
  },
  {
    "arcgisGlobalId": "{AA2ADC25-C444-4471-A76D-F6278F05F414}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-144327.jpg",
    "imagePath": "images/artwork_514_01.jpg"
  },
  {
    "arcgisGlobalId": "{B0F9F843-44C2-4978-91E1-621B1E5FA672}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-151519.jpg",
    "imagePath": "images/artwork_539_01.jpg"
  },
  {
    "arcgisGlobalId": "{F85F4B70-F484-4614-8A9C-F7A56E4CA04E}",
    "attachmentId": null,
    "originalFilename": "photos-20261202-151545.jpg",
    "imagePath": "images/artwork_756_01.jpg"
  }
];

export const RAW_LENS_TEST_CASES: RawLensTestCase[] = [];
