var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i874 = root || request.c( 'UnityEngine.JointSpring' )
  var i875 = data
  i874.spring = i875[0]
  i874.damper = i875[1]
  i874.targetPosition = i875[2]
  return i874
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i876 = root || request.c( 'UnityEngine.JointMotor' )
  var i877 = data
  i876.m_TargetVelocity = i877[0]
  i876.m_Force = i877[1]
  i876.m_FreeSpin = i877[2]
  return i876
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i878 = root || request.c( 'UnityEngine.JointLimits' )
  var i879 = data
  i878.m_Min = i879[0]
  i878.m_Max = i879[1]
  i878.m_Bounciness = i879[2]
  i878.m_BounceMinVelocity = i879[3]
  i878.m_ContactDistance = i879[4]
  i878.minBounce = i879[5]
  i878.maxBounce = i879[6]
  return i878
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i880 = root || request.c( 'UnityEngine.JointDrive' )
  var i881 = data
  i880.m_PositionSpring = i881[0]
  i880.m_PositionDamper = i881[1]
  i880.m_MaximumForce = i881[2]
  i880.m_UseAcceleration = i881[3]
  return i880
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i882 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i883 = data
  i882.m_Spring = i883[0]
  i882.m_Damper = i883[1]
  return i882
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i884 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i885 = data
  i884.m_Limit = i885[0]
  i884.m_Bounciness = i885[1]
  i884.m_ContactDistance = i885[2]
  return i884
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i886 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i887 = data
  i886.m_ExtremumSlip = i887[0]
  i886.m_ExtremumValue = i887[1]
  i886.m_AsymptoteSlip = i887[2]
  i886.m_AsymptoteValue = i887[3]
  i886.m_Stiffness = i887[4]
  return i886
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i888 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i889 = data
  i888.m_LowerAngle = i889[0]
  i888.m_UpperAngle = i889[1]
  return i888
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i890 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i891 = data
  i890.m_MotorSpeed = i891[0]
  i890.m_MaximumMotorTorque = i891[1]
  return i890
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i892 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i893 = data
  i892.m_DampingRatio = i893[0]
  i892.m_Frequency = i893[1]
  i892.m_Angle = i893[2]
  return i892
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i894 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i895 = data
  i894.m_LowerTranslation = i895[0]
  i894.m_UpperTranslation = i895[1]
  return i894
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Transform"] = function (request, data, root) {
  var i896 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Transform' )
  var i897 = data
  i896.position = new pc.Vec3( i897[0], i897[1], i897[2] )
  i896.scale = new pc.Vec3( i897[3], i897[4], i897[5] )
  i896.rotation = new pc.Quat(i897[6], i897[7], i897[8], i897[9])
  return i896
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystem"] = function (request, data, root) {
  var i898 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystem' )
  var i899 = data
  i898.main = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule', i899[0], i898.main)
  i898.colorBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule', i899[1], i898.colorBySpeed)
  i898.colorOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule', i899[2], i898.colorOverLifetime)
  i898.emission = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule', i899[3], i898.emission)
  i898.rotationBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule', i899[4], i898.rotationBySpeed)
  i898.rotationOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule', i899[5], i898.rotationOverLifetime)
  i898.shape = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule', i899[6], i898.shape)
  i898.sizeBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule', i899[7], i898.sizeBySpeed)
  i898.sizeOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule', i899[8], i898.sizeOverLifetime)
  i898.textureSheetAnimation = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule', i899[9], i898.textureSheetAnimation)
  i898.velocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule', i899[10], i898.velocityOverLifetime)
  i898.noise = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule', i899[11], i898.noise)
  i898.inheritVelocity = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule', i899[12], i898.inheritVelocity)
  i898.forceOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule', i899[13], i898.forceOverLifetime)
  i898.limitVelocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule', i899[14], i898.limitVelocityOverLifetime)
  i898.useAutoRandomSeed = !!i899[15]
  i898.randomSeed = i899[16]
  return i898
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule"] = function (request, data, root) {
  var i900 = root || new pc.ParticleSystemMain()
  var i901 = data
  i900.duration = i901[0]
  i900.loop = !!i901[1]
  i900.prewarm = !!i901[2]
  i900.startDelay = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i901[3], i900.startDelay)
  i900.startLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i901[4], i900.startLifetime)
  i900.startSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i901[5], i900.startSpeed)
  i900.startSize3D = !!i901[6]
  i900.startSizeX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i901[7], i900.startSizeX)
  i900.startSizeY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i901[8], i900.startSizeY)
  i900.startSizeZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i901[9], i900.startSizeZ)
  i900.startRotation3D = !!i901[10]
  i900.startRotationX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i901[11], i900.startRotationX)
  i900.startRotationY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i901[12], i900.startRotationY)
  i900.startRotationZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i901[13], i900.startRotationZ)
  i900.startColor = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i901[14], i900.startColor)
  i900.gravityModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i901[15], i900.gravityModifier)
  i900.simulationSpace = i901[16]
  request.r(i901[17], i901[18], 0, i900, 'customSimulationSpace')
  i900.simulationSpeed = i901[19]
  i900.useUnscaledTime = !!i901[20]
  i900.scalingMode = i901[21]
  i900.playOnAwake = !!i901[22]
  i900.maxParticles = i901[23]
  i900.emitterVelocityMode = i901[24]
  i900.stopAction = i901[25]
  return i900
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve"] = function (request, data, root) {
  var i902 = root || new pc.MinMaxCurve()
  var i903 = data
  i902.mode = i903[0]
  i902.curveMin = new pc.AnimationCurve( { keys_flow: i903[1] } )
  i902.curveMax = new pc.AnimationCurve( { keys_flow: i903[2] } )
  i902.curveMultiplier = i903[3]
  i902.constantMin = i903[4]
  i902.constantMax = i903[5]
  return i902
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient"] = function (request, data, root) {
  var i904 = root || new pc.MinMaxGradient()
  var i905 = data
  i904.mode = i905[0]
  i904.gradientMin = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i905[1], i904.gradientMin)
  i904.gradientMax = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i905[2], i904.gradientMax)
  i904.colorMin = new pc.Color(i905[3], i905[4], i905[5], i905[6])
  i904.colorMax = new pc.Color(i905[7], i905[8], i905[9], i905[10])
  return i904
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient"] = function (request, data, root) {
  var i906 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient' )
  var i907 = data
  i906.mode = i907[0]
  var i909 = i907[1]
  var i908 = []
  for(var i = 0; i < i909.length; i += 1) {
    i908.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey', i909[i + 0]) );
  }
  i906.colorKeys = i908
  var i911 = i907[2]
  var i910 = []
  for(var i = 0; i < i911.length; i += 1) {
    i910.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey', i911[i + 0]) );
  }
  i906.alphaKeys = i910
  return i906
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule"] = function (request, data, root) {
  var i912 = root || new pc.ParticleSystemColorBySpeed()
  var i913 = data
  i912.enabled = !!i913[0]
  i912.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i913[1], i912.color)
  i912.range = new pc.Vec2( i913[2], i913[3] )
  return i912
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey"] = function (request, data, root) {
  var i916 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey' )
  var i917 = data
  i916.color = new pc.Color(i917[0], i917[1], i917[2], i917[3])
  i916.time = i917[4]
  return i916
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey"] = function (request, data, root) {
  var i920 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey' )
  var i921 = data
  i920.alpha = i921[0]
  i920.time = i921[1]
  return i920
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule"] = function (request, data, root) {
  var i922 = root || new pc.ParticleSystemColorOverLifetime()
  var i923 = data
  i922.enabled = !!i923[0]
  i922.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i923[1], i922.color)
  return i922
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule"] = function (request, data, root) {
  var i924 = root || new pc.ParticleSystemEmitter()
  var i925 = data
  i924.enabled = !!i925[0]
  i924.rateOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i925[1], i924.rateOverTime)
  i924.rateOverDistance = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i925[2], i924.rateOverDistance)
  var i927 = i925[3]
  var i926 = []
  for(var i = 0; i < i927.length; i += 1) {
    i926.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst', i927[i + 0]) );
  }
  i924.bursts = i926
  return i924
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst"] = function (request, data, root) {
  var i930 = root || new pc.ParticleSystemBurst()
  var i931 = data
  i930.count = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i931[0], i930.count)
  i930.cycleCount = i931[1]
  i930.minCount = i931[2]
  i930.maxCount = i931[3]
  i930.repeatInterval = i931[4]
  i930.time = i931[5]
  return i930
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule"] = function (request, data, root) {
  var i932 = root || new pc.ParticleSystemRotationBySpeed()
  var i933 = data
  i932.enabled = !!i933[0]
  i932.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i933[1], i932.x)
  i932.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i933[2], i932.y)
  i932.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i933[3], i932.z)
  i932.separateAxes = !!i933[4]
  i932.range = new pc.Vec2( i933[5], i933[6] )
  return i932
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule"] = function (request, data, root) {
  var i934 = root || new pc.ParticleSystemRotationOverLifetime()
  var i935 = data
  i934.enabled = !!i935[0]
  i934.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i935[1], i934.x)
  i934.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i935[2], i934.y)
  i934.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i935[3], i934.z)
  i934.separateAxes = !!i935[4]
  return i934
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule"] = function (request, data, root) {
  var i936 = root || new pc.ParticleSystemShape()
  var i937 = data
  i936.enabled = !!i937[0]
  i936.shapeType = i937[1]
  i936.randomDirectionAmount = i937[2]
  i936.sphericalDirectionAmount = i937[3]
  i936.randomPositionAmount = i937[4]
  i936.alignToDirection = !!i937[5]
  i936.radius = i937[6]
  i936.radiusMode = i937[7]
  i936.radiusSpread = i937[8]
  i936.radiusSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i937[9], i936.radiusSpeed)
  i936.radiusThickness = i937[10]
  i936.angle = i937[11]
  i936.length = i937[12]
  i936.boxThickness = new pc.Vec3( i937[13], i937[14], i937[15] )
  i936.meshShapeType = i937[16]
  request.r(i937[17], i937[18], 0, i936, 'mesh')
  request.r(i937[19], i937[20], 0, i936, 'meshRenderer')
  request.r(i937[21], i937[22], 0, i936, 'skinnedMeshRenderer')
  i936.useMeshMaterialIndex = !!i937[23]
  i936.meshMaterialIndex = i937[24]
  i936.useMeshColors = !!i937[25]
  i936.normalOffset = i937[26]
  i936.arc = i937[27]
  i936.arcMode = i937[28]
  i936.arcSpread = i937[29]
  i936.arcSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i937[30], i936.arcSpeed)
  i936.donutRadius = i937[31]
  i936.position = new pc.Vec3( i937[32], i937[33], i937[34] )
  i936.rotation = new pc.Vec3( i937[35], i937[36], i937[37] )
  i936.scale = new pc.Vec3( i937[38], i937[39], i937[40] )
  return i936
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule"] = function (request, data, root) {
  var i938 = root || new pc.ParticleSystemSizeBySpeed()
  var i939 = data
  i938.enabled = !!i939[0]
  i938.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i939[1], i938.x)
  i938.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i939[2], i938.y)
  i938.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i939[3], i938.z)
  i938.separateAxes = !!i939[4]
  i938.range = new pc.Vec2( i939[5], i939[6] )
  return i938
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule"] = function (request, data, root) {
  var i940 = root || new pc.ParticleSystemSizeOverLifetime()
  var i941 = data
  i940.enabled = !!i941[0]
  i940.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i941[1], i940.x)
  i940.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i941[2], i940.y)
  i940.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i941[3], i940.z)
  i940.separateAxes = !!i941[4]
  return i940
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule"] = function (request, data, root) {
  var i942 = root || new pc.ParticleSystemTextureSheetAnimation()
  var i943 = data
  i942.enabled = !!i943[0]
  i942.mode = i943[1]
  i942.animation = i943[2]
  i942.numTilesX = i943[3]
  i942.numTilesY = i943[4]
  i942.useRandomRow = !!i943[5]
  i942.frameOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i943[6], i942.frameOverTime)
  i942.startFrame = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i943[7], i942.startFrame)
  i942.cycleCount = i943[8]
  i942.rowIndex = i943[9]
  i942.flipU = i943[10]
  i942.flipV = i943[11]
  i942.spriteCount = i943[12]
  var i945 = i943[13]
  var i944 = []
  for(var i = 0; i < i945.length; i += 2) {
  request.r(i945[i + 0], i945[i + 1], 2, i944, '')
  }
  i942.sprites = i944
  return i942
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule"] = function (request, data, root) {
  var i948 = root || new pc.ParticleSystemVelocityOverLifetime()
  var i949 = data
  i948.enabled = !!i949[0]
  i948.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i949[1], i948.x)
  i948.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i949[2], i948.y)
  i948.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i949[3], i948.z)
  i948.radial = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i949[4], i948.radial)
  i948.speedModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i949[5], i948.speedModifier)
  i948.space = i949[6]
  i948.orbitalX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i949[7], i948.orbitalX)
  i948.orbitalY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i949[8], i948.orbitalY)
  i948.orbitalZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i949[9], i948.orbitalZ)
  i948.orbitalOffsetX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i949[10], i948.orbitalOffsetX)
  i948.orbitalOffsetY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i949[11], i948.orbitalOffsetY)
  i948.orbitalOffsetZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i949[12], i948.orbitalOffsetZ)
  return i948
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule"] = function (request, data, root) {
  var i950 = root || new pc.ParticleSystemNoise()
  var i951 = data
  i950.enabled = !!i951[0]
  i950.separateAxes = !!i951[1]
  i950.strengthX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i951[2], i950.strengthX)
  i950.strengthY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i951[3], i950.strengthY)
  i950.strengthZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i951[4], i950.strengthZ)
  i950.frequency = i951[5]
  i950.damping = !!i951[6]
  i950.octaveCount = i951[7]
  i950.octaveMultiplier = i951[8]
  i950.octaveScale = i951[9]
  i950.quality = i951[10]
  i950.scrollSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i951[11], i950.scrollSpeed)
  i950.scrollSpeedMultiplier = i951[12]
  i950.remapEnabled = !!i951[13]
  i950.remapX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i951[14], i950.remapX)
  i950.remapY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i951[15], i950.remapY)
  i950.remapZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i951[16], i950.remapZ)
  i950.positionAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i951[17], i950.positionAmount)
  i950.rotationAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i951[18], i950.rotationAmount)
  i950.sizeAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i951[19], i950.sizeAmount)
  return i950
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule"] = function (request, data, root) {
  var i952 = root || new pc.ParticleSystemInheritVelocity()
  var i953 = data
  i952.enabled = !!i953[0]
  i952.mode = i953[1]
  i952.curve = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i953[2], i952.curve)
  return i952
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule"] = function (request, data, root) {
  var i954 = root || new pc.ParticleSystemForceOverLifetime()
  var i955 = data
  i954.enabled = !!i955[0]
  i954.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i955[1], i954.x)
  i954.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i955[2], i954.y)
  i954.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i955[3], i954.z)
  i954.space = i955[4]
  i954.randomized = !!i955[5]
  return i954
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule"] = function (request, data, root) {
  var i956 = root || new pc.ParticleSystemLimitVelocityOverLifetime()
  var i957 = data
  i956.enabled = !!i957[0]
  i956.limit = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i957[1], i956.limit)
  i956.limitX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i957[2], i956.limitX)
  i956.limitY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i957[3], i956.limitY)
  i956.limitZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i957[4], i956.limitZ)
  i956.dampen = i957[5]
  i956.separateAxes = !!i957[6]
  i956.space = i957[7]
  i956.drag = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i957[8], i956.drag)
  i956.multiplyDragByParticleSize = !!i957[9]
  i956.multiplyDragByParticleVelocity = !!i957[10]
  return i956
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer"] = function (request, data, root) {
  var i958 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer' )
  var i959 = data
  i958.enabled = !!i959[0]
  request.r(i959[1], i959[2], 0, i958, 'sharedMaterial')
  var i961 = i959[3]
  var i960 = []
  for(var i = 0; i < i961.length; i += 2) {
  request.r(i961[i + 0], i961[i + 1], 2, i960, '')
  }
  i958.sharedMaterials = i960
  i958.receiveShadows = !!i959[4]
  i958.shadowCastingMode = i959[5]
  i958.sortingLayerID = i959[6]
  i958.sortingOrder = i959[7]
  i958.lightmapIndex = i959[8]
  i958.lightmapSceneIndex = i959[9]
  i958.lightmapScaleOffset = new pc.Vec4( i959[10], i959[11], i959[12], i959[13] )
  i958.lightProbeUsage = i959[14]
  i958.reflectionProbeUsage = i959[15]
  request.r(i959[16], i959[17], 0, i958, 'mesh')
  i958.meshCount = i959[18]
  i958.activeVertexStreamsCount = i959[19]
  i958.alignment = i959[20]
  i958.renderMode = i959[21]
  i958.sortMode = i959[22]
  i958.lengthScale = i959[23]
  i958.velocityScale = i959[24]
  i958.cameraVelocityScale = i959[25]
  i958.normalDirection = i959[26]
  i958.sortingFudge = i959[27]
  i958.minParticleSize = i959[28]
  i958.maxParticleSize = i959[29]
  i958.pivot = new pc.Vec3( i959[30], i959[31], i959[32] )
  request.r(i959[33], i959[34], 0, i958, 'trailMaterial')
  return i958
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i964 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i965 = data
  i964.name = i965[0]
  i964.tagId = i965[1]
  i964.enabled = !!i965[2]
  i964.isStatic = !!i965[3]
  i964.layer = i965[4]
  return i964
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i966 = root || new pc.UnityMaterial()
  var i967 = data
  i966.name = i967[0]
  request.r(i967[1], i967[2], 0, i966, 'shader')
  i966.renderQueue = i967[3]
  i966.enableInstancing = !!i967[4]
  var i969 = i967[5]
  var i968 = []
  for(var i = 0; i < i969.length; i += 1) {
    i968.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i969[i + 0]) );
  }
  i966.floatParameters = i968
  var i971 = i967[6]
  var i970 = []
  for(var i = 0; i < i971.length; i += 1) {
    i970.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i971[i + 0]) );
  }
  i966.colorParameters = i970
  var i973 = i967[7]
  var i972 = []
  for(var i = 0; i < i973.length; i += 1) {
    i972.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i973[i + 0]) );
  }
  i966.vectorParameters = i972
  var i975 = i967[8]
  var i974 = []
  for(var i = 0; i < i975.length; i += 1) {
    i974.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i975[i + 0]) );
  }
  i966.textureParameters = i974
  var i977 = i967[9]
  var i976 = []
  for(var i = 0; i < i977.length; i += 1) {
    i976.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i977[i + 0]) );
  }
  i966.materialFlags = i976
  return i966
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i980 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i981 = data
  i980.name = i981[0]
  i980.value = i981[1]
  return i980
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i984 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i985 = data
  i984.name = i985[0]
  i984.value = new pc.Color(i985[1], i985[2], i985[3], i985[4])
  return i984
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i988 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i989 = data
  i988.name = i989[0]
  i988.value = new pc.Vec4( i989[1], i989[2], i989[3], i989[4] )
  return i988
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i992 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i993 = data
  i992.name = i993[0]
  request.r(i993[1], i993[2], 0, i992, 'value')
  return i992
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i996 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i997 = data
  i996.name = i997[0]
  i996.enabled = !!i997[1]
  return i996
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i998 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i999 = data
  i998.name = i999[0]
  i998.width = i999[1]
  i998.height = i999[2]
  i998.mipmapCount = i999[3]
  i998.anisoLevel = i999[4]
  i998.filterMode = i999[5]
  i998.hdr = !!i999[6]
  i998.format = i999[7]
  i998.wrapMode = i999[8]
  i998.alphaIsTransparency = !!i999[9]
  i998.alphaSource = i999[10]
  i998.graphicsFormat = i999[11]
  i998.sRGBTexture = !!i999[12]
  i998.desiredColorSpace = i999[13]
  i998.wrapU = i999[14]
  i998.wrapV = i999[15]
  return i998
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh"] = function (request, data, root) {
  var i1000 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh' )
  var i1001 = data
  i1000.name = i1001[0]
  i1000.halfPrecision = !!i1001[1]
  i1000.useUInt32IndexFormat = !!i1001[2]
  i1000.vertexCount = i1001[3]
  i1000.aabb = i1001[4]
  var i1003 = i1001[5]
  var i1002 = []
  for(var i = 0; i < i1003.length; i += 1) {
    i1002.push( !!i1003[i + 0] );
  }
  i1000.streams = i1002
  i1000.vertices = i1001[6]
  var i1005 = i1001[7]
  var i1004 = []
  for(var i = 0; i < i1005.length; i += 1) {
    i1004.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh', i1005[i + 0]) );
  }
  i1000.subMeshes = i1004
  var i1007 = i1001[8]
  var i1006 = []
  for(var i = 0; i < i1007.length; i += 16) {
    i1006.push( new pc.Mat4().setData(i1007[i + 0], i1007[i + 1], i1007[i + 2], i1007[i + 3],  i1007[i + 4], i1007[i + 5], i1007[i + 6], i1007[i + 7],  i1007[i + 8], i1007[i + 9], i1007[i + 10], i1007[i + 11],  i1007[i + 12], i1007[i + 13], i1007[i + 14], i1007[i + 15]) );
  }
  i1000.bindposes = i1006
  var i1009 = i1001[9]
  var i1008 = []
  for(var i = 0; i < i1009.length; i += 1) {
    i1008.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape', i1009[i + 0]) );
  }
  i1000.blendShapes = i1008
  return i1000
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh"] = function (request, data, root) {
  var i1014 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh' )
  var i1015 = data
  i1014.triangles = i1015[0]
  return i1014
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape"] = function (request, data, root) {
  var i1020 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape' )
  var i1021 = data
  i1020.name = i1021[0]
  var i1023 = i1021[1]
  var i1022 = []
  for(var i = 0; i < i1023.length; i += 1) {
    i1022.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame', i1023[i + 0]) );
  }
  i1020.frames = i1022
  return i1020
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i1024 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i1025 = data
  i1024.pivot = new pc.Vec2( i1025[0], i1025[1] )
  i1024.anchorMin = new pc.Vec2( i1025[2], i1025[3] )
  i1024.anchorMax = new pc.Vec2( i1025[4], i1025[5] )
  i1024.sizeDelta = new pc.Vec2( i1025[6], i1025[7] )
  i1024.anchoredPosition3D = new pc.Vec3( i1025[8], i1025[9], i1025[10] )
  i1024.rotation = new pc.Quat(i1025[11], i1025[12], i1025[13], i1025[14])
  i1024.scale = new pc.Vec3( i1025[15], i1025[16], i1025[17] )
  return i1024
}

Deserializers["UnityEngine.UI.Slider"] = function (request, data, root) {
  var i1026 = root || request.c( 'UnityEngine.UI.Slider' )
  var i1027 = data
  request.r(i1027[0], i1027[1], 0, i1026, 'm_FillRect')
  request.r(i1027[2], i1027[3], 0, i1026, 'm_HandleRect')
  i1026.m_Direction = i1027[4]
  i1026.m_MinValue = i1027[5]
  i1026.m_MaxValue = i1027[6]
  i1026.m_WholeNumbers = !!i1027[7]
  i1026.m_Value = i1027[8]
  i1026.m_OnValueChanged = request.d('UnityEngine.UI.Slider+SliderEvent', i1027[9], i1026.m_OnValueChanged)
  i1026.m_Navigation = request.d('UnityEngine.UI.Navigation', i1027[10], i1026.m_Navigation)
  i1026.m_Transition = i1027[11]
  i1026.m_Colors = request.d('UnityEngine.UI.ColorBlock', i1027[12], i1026.m_Colors)
  i1026.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i1027[13], i1026.m_SpriteState)
  i1026.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i1027[14], i1026.m_AnimationTriggers)
  i1026.m_Interactable = !!i1027[15]
  request.r(i1027[16], i1027[17], 0, i1026, 'm_TargetGraphic')
  return i1026
}

Deserializers["UnityEngine.UI.Slider+SliderEvent"] = function (request, data, root) {
  var i1028 = root || request.c( 'UnityEngine.UI.Slider+SliderEvent' )
  var i1029 = data
  i1028.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i1029[0], i1028.m_PersistentCalls)
  return i1028
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i1030 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i1031 = data
  var i1033 = i1031[0]
  var i1032 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i1033.length; i += 1) {
    i1032.add(request.d('UnityEngine.Events.PersistentCall', i1033[i + 0]));
  }
  i1030.m_Calls = i1032
  return i1030
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i1036 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i1037 = data
  request.r(i1037[0], i1037[1], 0, i1036, 'm_Target')
  i1036.m_TargetAssemblyTypeName = i1037[2]
  i1036.m_MethodName = i1037[3]
  i1036.m_Mode = i1037[4]
  i1036.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i1037[5], i1036.m_Arguments)
  i1036.m_CallState = i1037[6]
  return i1036
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i1038 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i1039 = data
  i1038.m_Mode = i1039[0]
  i1038.m_WrapAround = !!i1039[1]
  request.r(i1039[2], i1039[3], 0, i1038, 'm_SelectOnUp')
  request.r(i1039[4], i1039[5], 0, i1038, 'm_SelectOnDown')
  request.r(i1039[6], i1039[7], 0, i1038, 'm_SelectOnLeft')
  request.r(i1039[8], i1039[9], 0, i1038, 'm_SelectOnRight')
  return i1038
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i1040 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i1041 = data
  i1040.m_NormalColor = new pc.Color(i1041[0], i1041[1], i1041[2], i1041[3])
  i1040.m_HighlightedColor = new pc.Color(i1041[4], i1041[5], i1041[6], i1041[7])
  i1040.m_PressedColor = new pc.Color(i1041[8], i1041[9], i1041[10], i1041[11])
  i1040.m_SelectedColor = new pc.Color(i1041[12], i1041[13], i1041[14], i1041[15])
  i1040.m_DisabledColor = new pc.Color(i1041[16], i1041[17], i1041[18], i1041[19])
  i1040.m_ColorMultiplier = i1041[20]
  i1040.m_FadeDuration = i1041[21]
  return i1040
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i1042 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i1043 = data
  request.r(i1043[0], i1043[1], 0, i1042, 'm_HighlightedSprite')
  request.r(i1043[2], i1043[3], 0, i1042, 'm_PressedSprite')
  request.r(i1043[4], i1043[5], 0, i1042, 'm_SelectedSprite')
  request.r(i1043[6], i1043[7], 0, i1042, 'm_DisabledSprite')
  return i1042
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i1044 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i1045 = data
  i1044.m_NormalTrigger = i1045[0]
  i1044.m_HighlightedTrigger = i1045[1]
  i1044.m_PressedTrigger = i1045[2]
  i1044.m_SelectedTrigger = i1045[3]
  i1044.m_DisabledTrigger = i1045[4]
  return i1044
}

Deserializers["ComboVfx"] = function (request, data, root) {
  var i1046 = root || request.c( 'ComboVfx' )
  var i1047 = data
  i1046.comboCount = i1047[0]
  request.r(i1047[1], i1047[2], 0, i1046, 'comboText')
  request.r(i1047[3], i1047[4], 0, i1046, 'comboSlider')
  request.r(i1047[5], i1047[6], 0, i1046, 'fillSlider')
  request.r(i1047[7], i1047[8], 0, i1046, 'flameRed')
  request.r(i1047[9], i1047[10], 0, i1046, 'flameViolet')
  request.r(i1047[11], i1047[12], 0, i1046, 'flameBlue')
  var i1049 = i1047[13]
  var i1048 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.GameObject')))
  for(var i = 0; i < i1049.length; i += 2) {
  request.r(i1049[i + 0], i1049[i + 1], 1, i1048, '')
  }
  i1046.prefabTextVfxs = i1048
  request.r(i1047[14], i1047[15], 0, i1046, 'parentSpawnVfx')
  i1046.offsetSpawnTextVfx = new pc.Vec3( i1047[16], i1047[17], i1047[18] )
  request.r(i1047[19], i1047[20], 0, i1046, 'lvCtr')
  request.r(i1047[21], i1047[22], 0, i1046, 'noticeNewMaxComboVfx')
  request.r(i1047[23], i1047[24], 0, i1046, 'posSpawnNotice')
  i1046.timeCount = i1047[25]
  return i1046
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i1052 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i1053 = data
  i1052.cullTransparentMesh = !!i1053[0]
  return i1052
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i1054 = root || request.c( 'UnityEngine.UI.Image' )
  var i1055 = data
  request.r(i1055[0], i1055[1], 0, i1054, 'm_Sprite')
  i1054.m_Type = i1055[2]
  i1054.m_PreserveAspect = !!i1055[3]
  i1054.m_FillCenter = !!i1055[4]
  i1054.m_FillMethod = i1055[5]
  i1054.m_FillAmount = i1055[6]
  i1054.m_FillClockwise = !!i1055[7]
  i1054.m_FillOrigin = i1055[8]
  i1054.m_UseSpriteMesh = !!i1055[9]
  i1054.m_PixelsPerUnitMultiplier = i1055[10]
  request.r(i1055[11], i1055[12], 0, i1054, 'm_Material')
  i1054.m_Maskable = !!i1055[13]
  i1054.m_Color = new pc.Color(i1055[14], i1055[15], i1055[16], i1055[17])
  i1054.m_RaycastTarget = !!i1055[18]
  i1054.m_RaycastPadding = new pc.Vec4( i1055[19], i1055[20], i1055[21], i1055[22] )
  return i1054
}

Deserializers["UnityEngine.UI.Text"] = function (request, data, root) {
  var i1056 = root || request.c( 'UnityEngine.UI.Text' )
  var i1057 = data
  i1056.m_FontData = request.d('UnityEngine.UI.FontData', i1057[0], i1056.m_FontData)
  i1056.m_Text = i1057[1]
  request.r(i1057[2], i1057[3], 0, i1056, 'm_Material')
  i1056.m_Maskable = !!i1057[4]
  i1056.m_Color = new pc.Color(i1057[5], i1057[6], i1057[7], i1057[8])
  i1056.m_RaycastTarget = !!i1057[9]
  i1056.m_RaycastPadding = new pc.Vec4( i1057[10], i1057[11], i1057[12], i1057[13] )
  return i1056
}

Deserializers["UnityEngine.UI.FontData"] = function (request, data, root) {
  var i1058 = root || request.c( 'UnityEngine.UI.FontData' )
  var i1059 = data
  request.r(i1059[0], i1059[1], 0, i1058, 'm_Font')
  i1058.m_FontSize = i1059[2]
  i1058.m_FontStyle = i1059[3]
  i1058.m_BestFit = !!i1059[4]
  i1058.m_MinSize = i1059[5]
  i1058.m_MaxSize = i1059[6]
  i1058.m_Alignment = i1059[7]
  i1058.m_AlignByGeometry = !!i1059[8]
  i1058.m_RichText = !!i1059[9]
  i1058.m_HorizontalOverflow = i1059[10]
  i1058.m_VerticalOverflow = i1059[11]
  i1058.m_LineSpacing = i1059[12]
  return i1058
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i1060 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i1061 = data
  i1060.enabled = !!i1061[0]
  i1060.planeDistance = i1061[1]
  i1060.referencePixelsPerUnit = i1061[2]
  i1060.isFallbackOverlay = !!i1061[3]
  i1060.renderMode = i1061[4]
  i1060.renderOrder = i1061[5]
  i1060.sortingLayerName = i1061[6]
  i1060.sortingOrder = i1061[7]
  i1060.scaleFactor = i1061[8]
  request.r(i1061[9], i1061[10], 0, i1060, 'worldCamera')
  i1060.overrideSorting = !!i1061[11]
  i1060.pixelPerfect = !!i1061[12]
  i1060.targetDisplay = i1061[13]
  i1060.overridePixelPerfect = !!i1061[14]
  return i1060
}

Deserializers["BetterOutline"] = function (request, data, root) {
  var i1062 = root || request.c( 'BetterOutline' )
  var i1063 = data
  i1062.m_EffectColor = new pc.Color(i1063[0], i1063[1], i1063[2], i1063[3])
  i1062.m_EffectDistance = new pc.Vec2( i1063[4], i1063[5] )
  i1062.m_UseGraphicAlpha = !!i1063[6]
  return i1062
}

Deserializers["Shipper"] = function (request, data, root) {
  var i1064 = root || request.c( 'Shipper' )
  var i1065 = data
  request.r(i1065[0], i1065[1], 0, i1064, 'animOrderAppear')
  request.r(i1065[2], i1065[3], 0, i1064, 'animShipperSmall')
  request.r(i1065[4], i1065[5], 0, i1064, 'parentSpawnItem')
  request.r(i1065[6], i1065[7], 0, i1064, 'cover')
  request.r(i1065[8], i1065[9], 0, i1064, 'itemOrderPrefab')
  request.r(i1065[10], i1065[11], 0, i1064, 'sliderTimer')
  request.r(i1065[12], i1065[13], 0, i1064, 'textTimer')
  request.r(i1065[14], i1065[15], 0, i1064, 'posAppear')
  request.r(i1065[16], i1065[17], 0, i1064, 'posDriveTo')
  request.r(i1065[18], i1065[19], 0, i1064, 'posDriveAway')
  request.r(i1065[20], i1065[21], 0, i1064, 'emotionHappy')
  request.r(i1065[22], i1065[23], 0, i1064, 'emotionAngry')
  var i1067 = i1065[24]
  var i1066 = new (System.Collections.Generic.List$1(Bridge.ns('ItemOrder')))
  for(var i = 0; i < i1067.length; i += 2) {
  request.r(i1067[i + 0], i1067[i + 1], 1, i1066, '')
  }
  i1064.itemOrders = i1066
  request.r(i1065[25], i1065[26], 0, i1064, 'levelCtr')
  i1064.isCompletedOrder = !!i1065[27]
  request.r(i1065[28], i1065[29], 0, i1064, 'emojiHappy')
  request.r(i1065[30], i1065[31], 0, i1064, 'emojiAngry')
  return i1064
}

Deserializers["UnityEngine.UI.HorizontalLayoutGroup"] = function (request, data, root) {
  var i1070 = root || request.c( 'UnityEngine.UI.HorizontalLayoutGroup' )
  var i1071 = data
  i1070.m_Spacing = i1071[0]
  i1070.m_ChildForceExpandWidth = !!i1071[1]
  i1070.m_ChildForceExpandHeight = !!i1071[2]
  i1070.m_ChildControlWidth = !!i1071[3]
  i1070.m_ChildControlHeight = !!i1071[4]
  i1070.m_ChildScaleWidth = !!i1071[5]
  i1070.m_ChildScaleHeight = !!i1071[6]
  i1070.m_ReverseArrangement = !!i1071[7]
  i1070.m_Padding = UnityEngine.RectOffset.FromPaddings(i1071[8], i1071[9], i1071[10], i1071[11])
  i1070.m_ChildAlignment = i1071[12]
  return i1070
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i1072 = root || request.c( 'UnityEngine.UI.Button' )
  var i1073 = data
  i1072.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i1073[0], i1072.m_OnClick)
  i1072.m_Navigation = request.d('UnityEngine.UI.Navigation', i1073[1], i1072.m_Navigation)
  i1072.m_Transition = i1073[2]
  i1072.m_Colors = request.d('UnityEngine.UI.ColorBlock', i1073[3], i1072.m_Colors)
  i1072.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i1073[4], i1072.m_SpriteState)
  i1072.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i1073[5], i1072.m_AnimationTriggers)
  i1072.m_Interactable = !!i1073[6]
  request.r(i1073[7], i1073[8], 0, i1072, 'm_TargetGraphic')
  return i1072
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i1074 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i1075 = data
  i1074.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i1075[0], i1074.m_PersistentCalls)
  return i1074
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i1076 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i1077 = data
  request.r(i1077[0], i1077[1], 0, i1076, 'm_ObjectArgument')
  i1076.m_ObjectArgumentAssemblyTypeName = i1077[2]
  i1076.m_IntArgument = i1077[3]
  i1076.m_FloatArgument = i1077[4]
  i1076.m_StringArgument = i1077[5]
  i1076.m_BoolArgument = !!i1077[6]
  return i1076
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i1078 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i1079 = data
  i1078.m_IgnoreReversedGraphics = !!i1079[0]
  i1078.m_BlockingObjects = i1079[1]
  i1078.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i1079[2] )
  return i1078
}

Deserializers["ItemOrder"] = function (request, data, root) {
  var i1080 = root || request.c( 'ItemOrder' )
  var i1081 = data
  request.r(i1081[0], i1081[1], 0, i1080, 'bg')
  request.r(i1081[2], i1081[3], 0, i1080, 'normalBg')
  request.r(i1081[4], i1081[5], 0, i1080, 'saleBg')
  request.r(i1081[6], i1081[7], 0, i1080, 'iconSkewer1')
  request.r(i1081[8], i1081[9], 0, i1080, 'iconSkewer2')
  request.r(i1081[10], i1081[11], 0, i1080, 'iconSkewer3')
  request.r(i1081[12], i1081[13], 0, i1080, 'grayMaterial')
  request.r(i1081[14], i1081[15], 0, i1080, 'iconCompleted')
  request.r(i1081[16], i1081[17], 0, i1080, 'shipper')
  i1080.idSkewer = i1081[18]
  request.r(i1081[19], i1081[20], 0, i1080, 'level')
  i1080.isDone = !!i1081[21]
  i1080.isSaleItem = !!i1081[22]
  var i1083 = i1081[23]
  var i1082 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Transform')))
  for(var i = 0; i < i1083.length; i += 2) {
  request.r(i1083[i + 0], i1083[i + 1], 1, i1082, '')
  }
  i1080.posMoveInCompletedSkewers = i1082
  return i1080
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer"] = function (request, data, root) {
  var i1086 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer' )
  var i1087 = data
  i1086.enabled = !!i1087[0]
  request.r(i1087[1], i1087[2], 0, i1086, 'sharedMaterial')
  var i1089 = i1087[3]
  var i1088 = []
  for(var i = 0; i < i1089.length; i += 2) {
  request.r(i1089[i + 0], i1089[i + 1], 2, i1088, '')
  }
  i1086.sharedMaterials = i1088
  i1086.receiveShadows = !!i1087[4]
  i1086.shadowCastingMode = i1087[5]
  i1086.sortingLayerID = i1087[6]
  i1086.sortingOrder = i1087[7]
  i1086.lightmapIndex = i1087[8]
  i1086.lightmapSceneIndex = i1087[9]
  i1086.lightmapScaleOffset = new pc.Vec4( i1087[10], i1087[11], i1087[12], i1087[13] )
  i1086.lightProbeUsage = i1087[14]
  i1086.reflectionProbeUsage = i1087[15]
  i1086.color = new pc.Color(i1087[16], i1087[17], i1087[18], i1087[19])
  request.r(i1087[20], i1087[21], 0, i1086, 'sprite')
  i1086.flipX = !!i1087[22]
  i1086.flipY = !!i1087[23]
  i1086.drawMode = i1087[24]
  i1086.size = new pc.Vec2( i1087[25], i1087[26] )
  i1086.tileMode = i1087[27]
  i1086.adaptiveModeThreshold = i1087[28]
  i1086.maskInteraction = i1087[29]
  i1086.spriteSortPoint = i1087[30]
  return i1086
}

Deserializers["Grill"] = function (request, data, root) {
  var i1090 = root || request.c( 'Grill' )
  var i1091 = data
  var i1093 = i1091[0]
  var i1092 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.SpriteRenderer')))
  for(var i = 0; i < i1093.length; i += 2) {
  request.r(i1093[i + 0], i1093[i + 1], 1, i1092, '')
  }
  i1090.liSprRend = i1092
  var i1095 = i1091[1]
  var i1094 = new (System.Collections.Generic.List$1(Bridge.ns('System.String')))
  for(var i = 0; i < i1095.length; i += 1) {
    i1094.add(i1095[i + 0]);
  }
  i1090.liSprRendDefaultLayer = i1094
  request.r(i1091[2], i1091[3], 0, i1090, 'platePrefab')
  request.r(i1091[4], i1091[5], 0, i1090, 'skewerPrefab')
  request.r(i1091[6], i1091[7], 0, i1090, 'sprRendGrill')
  request.r(i1091[8], i1091[9], 0, i1090, 'lockGrillOB')
  request.r(i1091[10], i1091[11], 0, i1090, 'animSmoke')
  request.r(i1091[12], i1091[13], 0, i1090, 'sprOnePlace')
  request.r(i1091[14], i1091[15], 0, i1090, 'sprThreePlaces')
  request.r(i1091[16], i1091[17], 0, i1090, 'sprSale')
  request.r(i1091[18], i1091[19], 0, i1090, 'sprNotMatch3')
  request.r(i1091[20], i1091[21], 0, i1090, 'posSpawnPlate')
  i1090.offsetYPlate = i1091[22]
  i1090.grillUnlockType = i1091[23]
  i1090.grillType = i1091[24]
  i1090.numberSkewerUnlock = i1091[25]
  i1090.skewerTypeUnlock = i1091[26]
  i1090.numOfPosPlaceSkewers = i1091[27]
  i1090.isSaleGrill = !!i1091[28]
  i1090.maxPlace = i1091[29]
  var i1097 = i1091[30]
  var i1096 = new (System.Collections.Generic.List$1(Bridge.ns('PosPlaceAtGrill')))
  for(var i = 0; i < i1097.length; i += 1) {
    i1096.add(request.d('PosPlaceAtGrill', i1097[i + 0]));
  }
  i1090.posPlaceSkewers = i1096
  var i1099 = i1091[31]
  var i1098 = new (System.Collections.Generic.List$1(Bridge.ns('Plate')))
  for(var i = 0; i < i1099.length; i += 2) {
  request.r(i1099[i + 0], i1099[i + 1], 1, i1098, '')
  }
  i1090.plates = i1098
  request.r(i1091[32], i1091[33], 0, i1090, 'levelCtr')
  i1090.grillData = request.d('GrillData', i1091[34], i1090.grillData)
  i1090.sortingLayerPress = i1091[35]
  i1090._offSetDrag = new pc.Vec2( i1091[36], i1091[37] )
  var i1101 = i1091[38]
  var i1100 = new (System.Collections.Generic.List$1(Bridge.ns('System.Int32')))
  for(var i = 0; i < i1101.length; i += 1) {
    i1100.add(i1101[i + 0]);
  }
  i1090.liSprRendDefaultOrderLayer = i1100
  return i1090
}

Deserializers["PosPlaceAtGrill"] = function (request, data, root) {
  var i1108 = root || request.c( 'PosPlaceAtGrill' )
  var i1109 = data
  request.r(i1109[0], i1109[1], 0, i1108, 'grill')
  request.r(i1109[2], i1109[3], 0, i1108, 'pos')
  request.r(i1109[4], i1109[5], 0, i1108, 'skewerAtPos')
  return i1108
}

Deserializers["GrillData"] = function (request, data, root) {
  var i1112 = root || request.c( 'GrillData' )
  var i1113 = data
  i1112.grillType = i1113[0]
  i1112.typeUnlock = i1113[1]
  i1112.isSaleGrill = !!i1113[2]
  i1112.skewerTypeUnLocked = i1113[3]
  i1112.numOfPosSkewer = i1113[4]
  i1112.numberSkewerUnlock = i1113[5]
  i1112.rowIndex = i1113[6]
  i1112.colIndex = i1113[7]
  var i1115 = i1113[8]
  var i1114 = new (System.Collections.Generic.List$1(Bridge.ns('PlateData')))
  for(var i = 0; i < i1115.length; i += 1) {
    i1114.add(request.d('PlateData', i1115[i + 0]));
  }
  i1112.plateDatas = i1114
  var i1117 = i1113[9]
  var i1116 = new (System.Collections.Generic.List$1(Bridge.ns('SkewerData')))
  for(var i = 0; i < i1117.length; i += 1) {
    i1116.add(request.d('SkewerData', i1117[i + 0]));
  }
  i1112.skewerDatasOnGrill = i1116
  return i1112
}

Deserializers["PlateData"] = function (request, data, root) {
  var i1120 = root || request.c( 'PlateData' )
  var i1121 = data
  var i1123 = i1121[0]
  var i1122 = new (System.Collections.Generic.List$1(Bridge.ns('SkewerData')))
  for(var i = 0; i < i1123.length; i += 1) {
    i1122.add(request.d('SkewerData', i1123[i + 0]));
  }
  i1120.skewers = i1122
  return i1120
}

Deserializers["SkewerData"] = function (request, data, root) {
  var i1126 = root || request.c( 'SkewerData' )
  var i1127 = data
  i1126.skewerType = i1127[0]
  i1126.typeAppear = i1127[1]
  return i1126
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.BoxCollider2D"] = function (request, data, root) {
  var i1130 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.BoxCollider2D' )
  var i1131 = data
  i1130.usedByComposite = !!i1131[0]
  i1130.autoTiling = !!i1131[1]
  i1130.size = new pc.Vec2( i1131[2], i1131[3] )
  i1130.edgeRadius = i1131[4]
  i1130.enabled = !!i1131[5]
  i1130.isTrigger = !!i1131[6]
  i1130.usedByEffector = !!i1131[7]
  i1130.density = i1131[8]
  i1130.offset = new pc.Vec2( i1131[9], i1131[10] )
  request.r(i1131[11], i1131[12], 0, i1130, 'material')
  return i1130
}

Deserializers["SmokeGrill"] = function (request, data, root) {
  var i1132 = root || request.c( 'SmokeGrill' )
  var i1133 = data
  request.r(i1133[0], i1133[1], 0, i1132, 'anim')
  i1132.nameAnim = i1133[2]
  return i1132
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Animator"] = function (request, data, root) {
  var i1134 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Animator' )
  var i1135 = data
  request.r(i1135[0], i1135[1], 0, i1134, 'animatorController')
  request.r(i1135[2], i1135[3], 0, i1134, 'avatar')
  i1134.updateMode = i1135[4]
  i1134.hasTransformHierarchy = !!i1135[5]
  i1134.applyRootMotion = !!i1135[6]
  var i1137 = i1135[7]
  var i1136 = []
  for(var i = 0; i < i1137.length; i += 2) {
  request.r(i1137[i + 0], i1137[i + 1], 2, i1136, '')
  }
  i1134.humanBones = i1136
  i1134.enabled = !!i1135[8]
  return i1134
}

Deserializers["LockOfGrillOB"] = function (request, data, root) {
  var i1140 = root || request.c( 'LockOfGrillOB' )
  var i1141 = data
  var i1143 = i1141[0]
  var i1142 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.SpriteRenderer')))
  for(var i = 0; i < i1143.length; i += 2) {
  request.r(i1143[i + 0], i1143[i + 1], 1, i1142, '')
  }
  i1140.liSprRend = i1142
  var i1145 = i1141[1]
  var i1144 = new (System.Collections.Generic.List$1(Bridge.ns('System.String')))
  for(var i = 0; i < i1145.length; i += 1) {
    i1144.add(i1145[i + 0]);
  }
  i1140.liSprRendDefaultLayer = i1144
  request.r(i1141[2], i1141[3], 0, i1140, 'grill')
  request.r(i1141[4], i1141[5], 0, i1140, 'sprRendGrillLocked')
  request.r(i1141[6], i1141[7], 0, i1140, 'sprRendAdsUnlock')
  request.r(i1141[8], i1141[9], 0, i1140, 'sprRendSkewerUnlock')
  request.r(i1141[10], i1141[11], 0, i1140, 'sprLockedByNumber')
  request.r(i1141[12], i1141[13], 0, i1140, 'textLocked')
  request.r(i1141[14], i1141[15], 0, i1140, 'textNumberSkewer')
  request.r(i1141[16], i1141[17], 0, i1140, 'col')
  i1140.sortingLayerPress = i1141[18]
  i1140._offSetDrag = new pc.Vec2( i1141[19], i1141[20] )
  var i1147 = i1141[21]
  var i1146 = new (System.Collections.Generic.List$1(Bridge.ns('System.Int32')))
  for(var i = 0; i < i1147.length; i += 1) {
    i1146.add(i1147[i + 0]);
  }
  i1140.liSprRendDefaultOrderLayer = i1146
  return i1140
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.BoxCollider"] = function (request, data, root) {
  var i1148 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.BoxCollider' )
  var i1149 = data
  i1148.center = new pc.Vec3( i1149[0], i1149[1], i1149[2] )
  i1148.size = new pc.Vec3( i1149[3], i1149[4], i1149[5] )
  i1148.enabled = !!i1149[6]
  i1148.isTrigger = !!i1149[7]
  request.r(i1149[8], i1149[9], 0, i1148, 'material')
  return i1148
}

Deserializers["GrillMouseEvent"] = function (request, data, root) {
  var i1150 = root || request.c( 'GrillMouseEvent' )
  var i1151 = data
  request.r(i1151[0], i1151[1], 0, i1150, 'grill')
  return i1150
}

Deserializers["Plate"] = function (request, data, root) {
  var i1152 = root || request.c( 'Plate' )
  var i1153 = data
  var i1155 = i1153[0]
  var i1154 = new (System.Collections.Generic.List$1(Bridge.ns('posAtPlate')))
  for(var i = 0; i < i1155.length; i += 1) {
    i1154.add(request.d('posAtPlate', i1155[i + 0]));
  }
  i1152.posPlaceSkewers = i1154
  request.r(i1153[1], i1153[2], 0, i1152, 'skewerPrefab')
  request.r(i1153[3], i1153[4], 0, i1152, 'grill')
  return i1152
}

Deserializers["posAtPlate"] = function (request, data, root) {
  var i1158 = root || request.c( 'posAtPlate' )
  var i1159 = data
  request.r(i1159[0], i1159[1], 0, i1158, 'plate')
  request.r(i1159[2], i1159[3], 0, i1158, 'pos')
  request.r(i1159[4], i1159[5], 0, i1158, 'skewerAtPos')
  return i1158
}

Deserializers["Skewer"] = function (request, data, root) {
  var i1160 = root || request.c( 'Skewer' )
  var i1161 = data
  var i1163 = i1161[0]
  var i1162 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.SpriteRenderer')))
  for(var i = 0; i < i1163.length; i += 2) {
  request.r(i1163[i + 0], i1163[i + 1], 1, i1162, '')
  }
  i1160.liSprRend = i1162
  var i1165 = i1161[1]
  var i1164 = new (System.Collections.Generic.List$1(Bridge.ns('System.String')))
  for(var i = 0; i < i1165.length; i += 1) {
    i1164.add(i1165[i + 0]);
  }
  i1160.liSprRendDefaultLayer = i1164
  i1160.skewerType = i1161[2]
  i1160.skewerTypeAppear = i1161[3]
  request.r(i1161[4], i1161[5], 0, i1160, 'sprRend')
  request.r(i1161[6], i1161[7], 0, i1160, 'sprRendSkin')
  request.r(i1161[8], i1161[9], 0, i1160, 'sprSecret')
  var i1167 = i1161[10]
  var i1166 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Sprite')))
  for(var i = 0; i < i1167.length; i += 2) {
  request.r(i1167[i + 0], i1167[i + 1], 1, i1166, '')
  }
  i1160.sprIces = i1166
  request.r(i1161[11], i1161[12], 0, i1160, 'sprOutLine')
  request.r(i1161[13], i1161[14], 0, i1160, 'animBreakSecretSkin')
  request.r(i1161[15], i1161[16], 0, i1160, 'vfxBreakIce')
  request.r(i1161[17], i1161[18], 0, i1160, 'vfxSmoke')
  var i1169 = i1161[19]
  var i1168 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Transform')))
  for(var i = 0; i < i1169.length; i += 2) {
  request.r(i1169[i + 0], i1169[i + 1], 1, i1168, '')
  }
  i1160.posIces = i1168
  request.r(i1161[20], i1161[21], 0, i1160, 'rb')
  request.r(i1161[22], i1161[23], 0, i1160, 'col')
  request.r(i1161[24], i1161[25], 0, i1160, 'pickBox')
  request.r(i1161[26], i1161[27], 0, i1160, 'levelCtrl')
  i1160.curPosIn = request.d('PosPlaceAtGrill', i1161[28], i1160.curPosIn)
  i1160.lastPosIn = request.d('PosPlaceAtGrill', i1161[29], i1160.lastPosIn)
  i1160.posAtPlate = request.d('posAtPlate', i1161[30], i1160.posAtPlate)
  var i1171 = i1161[31]
  var i1170 = new (System.Collections.Generic.List$1(Bridge.ns('Grill')))
  for(var i = 0; i < i1171.length; i += 2) {
  request.r(i1171[i + 0], i1171[i + 1], 1, i1170, '')
  }
  i1160.colGrills = i1170
  i1160.defaultScale = new pc.Vec3( i1161[32], i1161[33], i1161[34] )
  i1160.pressScale = new pc.Vec3( i1161[35], i1161[36], i1161[37] )
  i1160.pressRo = new pc.Vec3( i1161[38], i1161[39], i1161[40] )
  i1160.putInToSound = i1161[41]
  i1160.pickUpSound = i1161[42]
  i1160.putDownSound = i1161[43]
  request.r(i1161[44], i1161[45], 0, i1160, 'parent')
  i1160.limitDistance = i1161[46]
  i1160._isPressing = !!i1161[47]
  i1160._isMoveByDragg = !!i1161[48]
  i1160.sortingLayerPress = i1161[49]
  i1160._offSetDrag = new pc.Vec2( i1161[50], i1161[51] )
  var i1173 = i1161[52]
  var i1172 = new (System.Collections.Generic.List$1(Bridge.ns('System.Int32')))
  for(var i = 0; i < i1173.length; i += 1) {
    i1172.add(i1173[i + 0]);
  }
  i1160.liSprRendDefaultOrderLayer = i1172
  return i1160
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Rigidbody2D"] = function (request, data, root) {
  var i1178 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Rigidbody2D' )
  var i1179 = data
  i1178.bodyType = i1179[0]
  request.r(i1179[1], i1179[2], 0, i1178, 'material')
  i1178.simulated = !!i1179[3]
  i1178.useAutoMass = !!i1179[4]
  i1178.mass = i1179[5]
  i1178.drag = i1179[6]
  i1178.angularDrag = i1179[7]
  i1178.gravityScale = i1179[8]
  i1178.collisionDetectionMode = i1179[9]
  i1178.sleepMode = i1179[10]
  i1178.constraints = i1179[11]
  return i1178
}

Deserializers["SkewerMouseEvent"] = function (request, data, root) {
  var i1180 = root || request.c( 'SkewerMouseEvent' )
  var i1181 = data
  request.r(i1181[0], i1181[1], 0, i1180, 'skewer')
  return i1180
}

Deserializers["PlateCompleted"] = function (request, data, root) {
  var i1182 = root || request.c( 'PlateCompleted' )
  var i1183 = data
  request.r(i1183[0], i1183[1], 0, i1182, 'sprPlate')
  var i1185 = i1183[2]
  var i1184 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Transform')))
  for(var i = 0; i < i1185.length; i += 2) {
  request.r(i1185[i + 0], i1185[i + 1], 1, i1184, '')
  }
  i1182.posMoveInCompletedSkewers = i1184
  request.r(i1183[3], i1183[4], 0, i1182, 'vfxStar')
  i1182.canChoose = !!i1183[5]
  i1182.originPos = new pc.Vec3( i1183[6], i1183[7], i1183[8] )
  return i1182
}

Deserializers["TMPro.TextMeshProUGUI"] = function (request, data, root) {
  var i1186 = root || request.c( 'TMPro.TextMeshProUGUI' )
  var i1187 = data
  i1186.m_hasFontAssetChanged = !!i1187[0]
  request.r(i1187[1], i1187[2], 0, i1186, 'm_baseMaterial')
  i1186.m_maskOffset = new pc.Vec4( i1187[3], i1187[4], i1187[5], i1187[6] )
  i1186.m_text = i1187[7]
  i1186.m_isRightToLeft = !!i1187[8]
  request.r(i1187[9], i1187[10], 0, i1186, 'm_fontAsset')
  request.r(i1187[11], i1187[12], 0, i1186, 'm_sharedMaterial')
  var i1189 = i1187[13]
  var i1188 = []
  for(var i = 0; i < i1189.length; i += 2) {
  request.r(i1189[i + 0], i1189[i + 1], 2, i1188, '')
  }
  i1186.m_fontSharedMaterials = i1188
  request.r(i1187[14], i1187[15], 0, i1186, 'm_fontMaterial')
  var i1191 = i1187[16]
  var i1190 = []
  for(var i = 0; i < i1191.length; i += 2) {
  request.r(i1191[i + 0], i1191[i + 1], 2, i1190, '')
  }
  i1186.m_fontMaterials = i1190
  i1186.m_fontColor32 = UnityEngine.Color32.ConstructColor(i1187[17], i1187[18], i1187[19], i1187[20])
  i1186.m_fontColor = new pc.Color(i1187[21], i1187[22], i1187[23], i1187[24])
  i1186.m_enableVertexGradient = !!i1187[25]
  i1186.m_colorMode = i1187[26]
  i1186.m_fontColorGradient = request.d('TMPro.VertexGradient', i1187[27], i1186.m_fontColorGradient)
  request.r(i1187[28], i1187[29], 0, i1186, 'm_fontColorGradientPreset')
  request.r(i1187[30], i1187[31], 0, i1186, 'm_spriteAsset')
  i1186.m_tintAllSprites = !!i1187[32]
  request.r(i1187[33], i1187[34], 0, i1186, 'm_StyleSheet')
  i1186.m_TextStyleHashCode = i1187[35]
  i1186.m_overrideHtmlColors = !!i1187[36]
  i1186.m_faceColor = UnityEngine.Color32.ConstructColor(i1187[37], i1187[38], i1187[39], i1187[40])
  i1186.m_fontSize = i1187[41]
  i1186.m_fontSizeBase = i1187[42]
  i1186.m_fontWeight = i1187[43]
  i1186.m_enableAutoSizing = !!i1187[44]
  i1186.m_fontSizeMin = i1187[45]
  i1186.m_fontSizeMax = i1187[46]
  i1186.m_fontStyle = i1187[47]
  i1186.m_HorizontalAlignment = i1187[48]
  i1186.m_VerticalAlignment = i1187[49]
  i1186.m_textAlignment = i1187[50]
  i1186.m_characterSpacing = i1187[51]
  i1186.m_wordSpacing = i1187[52]
  i1186.m_lineSpacing = i1187[53]
  i1186.m_lineSpacingMax = i1187[54]
  i1186.m_paragraphSpacing = i1187[55]
  i1186.m_charWidthMaxAdj = i1187[56]
  i1186.m_enableWordWrapping = !!i1187[57]
  i1186.m_wordWrappingRatios = i1187[58]
  i1186.m_overflowMode = i1187[59]
  request.r(i1187[60], i1187[61], 0, i1186, 'm_linkedTextComponent')
  request.r(i1187[62], i1187[63], 0, i1186, 'parentLinkedComponent')
  i1186.m_enableKerning = !!i1187[64]
  i1186.m_enableExtraPadding = !!i1187[65]
  i1186.checkPaddingRequired = !!i1187[66]
  i1186.m_isRichText = !!i1187[67]
  i1186.m_parseCtrlCharacters = !!i1187[68]
  i1186.m_isOrthographic = !!i1187[69]
  i1186.m_isCullingEnabled = !!i1187[70]
  i1186.m_horizontalMapping = i1187[71]
  i1186.m_verticalMapping = i1187[72]
  i1186.m_uvLineOffset = i1187[73]
  i1186.m_geometrySortingOrder = i1187[74]
  i1186.m_IsTextObjectScaleStatic = !!i1187[75]
  i1186.m_VertexBufferAutoSizeReduction = !!i1187[76]
  i1186.m_useMaxVisibleDescender = !!i1187[77]
  i1186.m_pageToDisplay = i1187[78]
  i1186.m_margin = new pc.Vec4( i1187[79], i1187[80], i1187[81], i1187[82] )
  i1186.m_isUsingLegacyAnimationComponent = !!i1187[83]
  i1186.m_isVolumetricText = !!i1187[84]
  request.r(i1187[85], i1187[86], 0, i1186, 'm_Material')
  i1186.m_Maskable = !!i1187[87]
  i1186.m_Color = new pc.Color(i1187[88], i1187[89], i1187[90], i1187[91])
  i1186.m_RaycastTarget = !!i1187[92]
  i1186.m_RaycastPadding = new pc.Vec4( i1187[93], i1187[94], i1187[95], i1187[96] )
  return i1186
}

Deserializers["TMPro.VertexGradient"] = function (request, data, root) {
  var i1192 = root || request.c( 'TMPro.VertexGradient' )
  var i1193 = data
  i1192.topLeft = new pc.Color(i1193[0], i1193[1], i1193[2], i1193[3])
  i1192.topRight = new pc.Color(i1193[4], i1193[5], i1193[6], i1193[7])
  i1192.bottomLeft = new pc.Color(i1193[8], i1193[9], i1193[10], i1193[11])
  i1192.bottomRight = new pc.Color(i1193[12], i1193[13], i1193[14], i1193[15])
  return i1192
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i1194 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i1195 = data
  request.r(i1195[0], i1195[1], 0, i1194, 'clip')
  request.r(i1195[2], i1195[3], 0, i1194, 'outputAudioMixerGroup')
  i1194.playOnAwake = !!i1195[4]
  i1194.loop = !!i1195[5]
  i1194.time = i1195[6]
  i1194.volume = i1195[7]
  i1194.pitch = i1195[8]
  i1194.enabled = !!i1195[9]
  return i1194
}

Deserializers["EpicToonFX.ETFXLightFade"] = function (request, data, root) {
  var i1196 = root || request.c( 'EpicToonFX.ETFXLightFade' )
  var i1197 = data
  i1196.life = i1197[0]
  i1196.killAfterLife = !!i1197[1]
  return i1196
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Light"] = function (request, data, root) {
  var i1198 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Light' )
  var i1199 = data
  i1198.enabled = !!i1199[0]
  i1198.type = i1199[1]
  i1198.color = new pc.Color(i1199[2], i1199[3], i1199[4], i1199[5])
  i1198.cullingMask = i1199[6]
  i1198.intensity = i1199[7]
  i1198.range = i1199[8]
  i1198.spotAngle = i1199[9]
  i1198.shadows = i1199[10]
  i1198.shadowNormalBias = i1199[11]
  i1198.shadowBias = i1199[12]
  i1198.shadowStrength = i1199[13]
  i1198.shadowResolution = i1199[14]
  i1198.lightmapBakeType = i1199[15]
  i1198.renderMode = i1199[16]
  request.r(i1199[17], i1199[18], 0, i1198, 'cookie')
  i1198.cookieSize = i1199[19]
  return i1198
}

Deserializers["Popup.PopupSystem"] = function (request, data, root) {
  var i1200 = root || request.c( 'Popup.PopupSystem' )
  var i1201 = data
  request.r(i1201[0], i1201[1], 0, i1200, 'popupCamera')
  request.r(i1201[2], i1201[3], 0, i1200, 'bgEffect')
  request.r(i1201[4], i1201[5], 0, i1200, 'backBlocker')
  request.r(i1201[6], i1201[7], 0, i1200, 'rootTransform')
  request.r(i1201[8], i1201[9], 0, i1200, 'addOnTransform')
  var i1203 = i1201[10]
  var i1202 = new (System.Collections.Generic.List$1(Bridge.ns('Popup.PopupSystem+PopupTypePrefabPair')))
  for(var i = 0; i < i1203.length; i += 1) {
    i1202.add(request.d('Popup.PopupSystem+PopupTypePrefabPair', i1203[i + 0]));
  }
  i1200.popupList = i1202
  i1200.testPopup = i1201[11]
  return i1200
}

Deserializers["Popup.PopupSystem+PopupTypePrefabPair"] = function (request, data, root) {
  var i1206 = root || request.c( 'Popup.PopupSystem+PopupTypePrefabPair' )
  var i1207 = data
  i1206.type = i1207[0]
  request.r(i1207[1], i1207[2], 0, i1206, 'prefab')
  return i1206
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i1208 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i1209 = data
  i1208.enabled = !!i1209[0]
  i1208.aspect = i1209[1]
  i1208.orthographic = !!i1209[2]
  i1208.orthographicSize = i1209[3]
  i1208.backgroundColor = new pc.Color(i1209[4], i1209[5], i1209[6], i1209[7])
  i1208.nearClipPlane = i1209[8]
  i1208.farClipPlane = i1209[9]
  i1208.fieldOfView = i1209[10]
  i1208.depth = i1209[11]
  i1208.clearFlags = i1209[12]
  i1208.cullingMask = i1209[13]
  i1208.rect = i1209[14]
  request.r(i1209[15], i1209[16], 0, i1208, 'targetTexture')
  i1208.usePhysicalProperties = !!i1209[17]
  i1208.focalLength = i1209[18]
  i1208.sensorSize = new pc.Vec2( i1209[19], i1209[20] )
  i1208.lensShift = new pc.Vec2( i1209[21], i1209[22] )
  i1208.gateFit = i1209[23]
  i1208.commandBufferCount = i1209[24]
  i1208.cameraType = i1209[25]
  return i1208
}

Deserializers["PopupDarkEffect"] = function (request, data, root) {
  var i1210 = root || request.c( 'PopupDarkEffect' )
  var i1211 = data
  request.r(i1211[0], i1211[1], 0, i1210, 'image')
  i1210.enabledColor = new pc.Color(i1211[2], i1211[3], i1211[4], i1211[5])
  i1210.disabledColor = new pc.Color(i1211[6], i1211[7], i1211[8], i1211[9])
  i1210.enabledDuration = i1211[10]
  i1210.disabledDuration = i1211[11]
  return i1210
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i1212 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i1213 = data
  i1212.m_UiScaleMode = i1213[0]
  i1212.m_ReferencePixelsPerUnit = i1213[1]
  i1212.m_ScaleFactor = i1213[2]
  i1212.m_ReferenceResolution = new pc.Vec2( i1213[3], i1213[4] )
  i1212.m_ScreenMatchMode = i1213[5]
  i1212.m_MatchWidthOrHeight = i1213[6]
  i1212.m_PhysicalUnit = i1213[7]
  i1212.m_FallbackScreenDPI = i1213[8]
  i1212.m_DefaultSpriteDPI = i1213[9]
  i1212.m_DynamicPixelsPerUnit = i1213[10]
  i1212.m_PresetInfoIsWorld = !!i1213[11]
  return i1212
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasGroup"] = function (request, data, root) {
  var i1214 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasGroup' )
  var i1215 = data
  i1214.m_Alpha = i1215[0]
  i1214.m_Interactable = !!i1215[1]
  i1214.m_BlocksRaycasts = !!i1215[2]
  i1214.m_IgnoreParentGroups = !!i1215[3]
  i1214.enabled = !!i1215[4]
  return i1214
}

Deserializers["PopupLiteMessage"] = function (request, data, root) {
  var i1216 = root || request.c( 'PopupLiteMessage' )
  var i1217 = data
  request.r(i1217[0], i1217[1], 0, i1216, 'messageText')
  i1216.showDuration = i1217[2]
  i1216.fadeOutDuration = i1217[3]
  i1216.info = request.d('CurrencyInfo', i1217[4], i1216.info)
  i1216.cancelable = !!i1217[5]
  return i1216
}

Deserializers["CurrencyInfo"] = function (request, data, root) {
  var i1218 = root || request.c( 'CurrencyInfo' )
  var i1219 = data
  i1218.showCurrency = !!i1219[0]
  i1218.showSetting = !!i1219[1]
  i1218.showMoreGem = !!i1219[2]
  i1218.showMoreCoin = !!i1219[3]
  return i1218
}

Deserializers["UnityEngine.UI.Shadow"] = function (request, data, root) {
  var i1220 = root || request.c( 'UnityEngine.UI.Shadow' )
  var i1221 = data
  i1220.m_EffectColor = new pc.Color(i1221[0], i1221[1], i1221[2], i1221[3])
  i1220.m_EffectDistance = new pc.Vec2( i1221[4], i1221[5] )
  i1220.m_UseGraphicAlpha = !!i1221[6]
  return i1220
}

Deserializers["PopupBlurEffect"] = function (request, data, root) {
  var i1222 = root || request.c( 'PopupBlurEffect' )
  var i1223 = data
  request.r(i1223[0], i1223[1], 0, i1222, 'image')
  request.r(i1223[2], i1223[3], 0, i1222, 'material')
  i1222.enabledDuration = i1223[4]
  i1222.disabledDuration = i1223[5]
  return i1222
}

Deserializers["Popup.BlockingImage"] = function (request, data, root) {
  var i1224 = root || request.c( 'Popup.BlockingImage' )
  var i1225 = data
  return i1224
}

Deserializers["UnityEngine.UI.RawImage"] = function (request, data, root) {
  var i1226 = root || request.c( 'UnityEngine.UI.RawImage' )
  var i1227 = data
  request.r(i1227[0], i1227[1], 0, i1226, 'm_Texture')
  i1226.m_UVRect = UnityEngine.Rect.MinMaxRect(i1227[2], i1227[3], i1227[4], i1227[5])
  request.r(i1227[6], i1227[7], 0, i1226, 'm_Material')
  i1226.m_Maskable = !!i1227[8]
  i1226.m_Color = new pc.Color(i1227[9], i1227[10], i1227[11], i1227[12])
  i1226.m_RaycastTarget = !!i1227[13]
  i1226.m_RaycastPadding = new pc.Vec4( i1227[14], i1227[15], i1227[16], i1227[17] )
  return i1226
}

Deserializers["PopupSample1"] = function (request, data, root) {
  var i1228 = root || request.c( 'PopupSample1' )
  var i1229 = data
  i1228.info = request.d('CurrencyInfo', i1229[0], i1228.info)
  i1228.cancelable = !!i1229[1]
  return i1228
}

Deserializers["PopupSample2"] = function (request, data, root) {
  var i1230 = root || request.c( 'PopupSample2' )
  var i1231 = data
  i1230.info = request.d('CurrencyInfo', i1231[0], i1230.info)
  i1230.cancelable = !!i1231[1]
  return i1230
}

Deserializers["RestUI"] = function (request, data, root) {
  var i1232 = root || request.c( 'RestUI' )
  var i1233 = data
  request.r(i1233[0], i1233[1], 0, i1232, 'canvas')
  return i1232
}

Deserializers["AudioManager"] = function (request, data, root) {
  var i1234 = root || request.c( 'AudioManager' )
  var i1235 = data
  request.r(i1235[0], i1235[1], 0, i1234, 'audioClipTable')
  request.r(i1235[2], i1235[3], 0, i1234, 'effectsSource')
  request.r(i1235[4], i1235[5], 0, i1234, 'musicSource')
  request.r(i1235[6], i1235[7], 0, i1234, 'effectsSource2')
  return i1234
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i1236 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i1237 = data
  i1236.name = i1237[0]
  i1236.index = i1237[1]
  i1236.startup = !!i1237[2]
  return i1236
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i1238 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i1239 = data
  request.r(i1239[0], i1239[1], 0, i1238, 'm_FirstSelected')
  i1238.m_sendNavigationEvents = !!i1239[2]
  i1238.m_DragThreshold = i1239[3]
  return i1238
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i1240 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i1241 = data
  i1240.m_HorizontalAxis = i1241[0]
  i1240.m_VerticalAxis = i1241[1]
  i1240.m_SubmitButton = i1241[2]
  i1240.m_CancelButton = i1241[3]
  i1240.m_InputActionsPerSecond = i1241[4]
  i1240.m_RepeatDelay = i1241[5]
  i1240.m_ForceModuleActive = !!i1241[6]
  i1240.m_SendPointerHoverToParent = !!i1241[7]
  return i1240
}

Deserializers["PlayerDataPreview"] = function (request, data, root) {
  var i1242 = root || request.c( 'PlayerDataPreview' )
  var i1243 = data
  i1242.playerData = request.d('PlayerData', i1243[0], i1242.playerData)
  i1242.level = i1243[1]
  return i1242
}

Deserializers["PlayerData"] = function (request, data, root) {
  var i1244 = root || request.c( 'PlayerData' )
  var i1245 = data
  i1244.languageType = i1245[0]
  i1244.localFirstActiveTime = i1245[1]
  i1244.localLastActiveTime = i1245[2]
  i1244.lastHeartRecoveryTime = i1245[3]
  i1244.lastClickGetCoinDailyShop = i1245[4]
  i1244.lastClickGetCoinDailyReward = i1245[5]
  i1244.timeToNextHeart = i1245[6]
  i1244.enterGameTimeCount = i1245[7]
  i1244.coinCount = i1245[8]
  i1244.gemCount = i1245[9]
  i1244.curHeart = i1245[10]
  i1244.maxHeart = i1245[11]
  i1244.numOfRemoveMatch3Bts = i1245[12]
  i1244.numOfSwapBts = i1245[13]
  i1244.numOfFreezeTimeBts = i1245[14]
  i1244.numOfBreakIceBts = i1245[15]
  i1244.timeToAddHeart = i1245[16]
  i1244.noAds = !!i1245[17]
  i1244.vip = !!i1245[18]
  i1244.removeAds1dExpiredTime = i1245[19]
  i1244.namePlayer = i1245[20]
  i1244.avatarPLayer = i1245[21]
  i1244.level = i1245[22]
  i1244.fakeIndexLevel = i1245[23]
  i1244.hasInfiniteHearts = !!i1245[24]
  i1244.infiniteHeartsExpireTime = i1245[25]
  i1244.numSkipAds = i1245[26]
  i1244.curPiggyBankCoin = i1245[27]
  i1244.maxPiggyBankCoin = i1245[28]
  i1244.coinTier1PiggyBank = i1245[29]
  i1244.lastClaimedRewardId = i1245[30]
  i1244.checkGetFreeCoin = !!i1245[31]
  i1244.currentDailyBonusDay = i1245[32]
  i1244.lastReceiveDailyBonusTime = i1245[33]
  var i1247 = i1245[34]
  var i1246 = new (System.Collections.Generic.List$1(Bridge.ns('System.Int32')))
  for(var i = 0; i < i1247.length; i += 1) {
    i1246.add(i1247[i + 0]);
  }
  i1244.coinShop = i1246
  var i1249 = i1245[35]
  var i1248 = new (System.Collections.Generic.List$1(Bridge.ns('DailyRewardPlayerState')))
  for(var i = 0; i < i1249.length; i += 1) {
    i1248.add(request.d('DailyRewardPlayerState', i1249[i + 0]));
  }
  i1244.dailyRewardStates = i1248
  i1244.gameData = request.d('GameData', i1245[36], i1244.gameData)
  i1244.tempData = request.d('TempData', i1245[37], i1244.tempData)
  return i1244
}

Deserializers["DailyRewardPlayerState"] = function (request, data, root) {
  var i1252 = root || request.c( 'DailyRewardPlayerState' )
  var i1253 = data
  i1252.rewardId = i1253[0]
  i1252.state = i1253[1]
  i1252.claimDate = request.d('System.DateTime', i1253[2], i1252.claimDate)
  return i1252
}

Deserializers["GameData"] = function (request, data, root) {
  var i1254 = root || request.c( 'GameData' )
  var i1255 = data
  i1254.musicState = !!i1255[0]
  i1254.soundState = !!i1255[1]
  i1254.vibrateState = !!i1255[2]
  return i1254
}

Deserializers["TempData"] = function (request, data, root) {
  var i1256 = root || request.c( 'TempData' )
  var i1257 = data
  i1256.rewardedVideoCount = i1257[0]
  i1256.lastTimeBBButonShowAd = i1257[1]
  i1256.winLevelCount = i1257[2]
  i1256.loseLevelCount = i1257[3]
  i1256.earnedGemCount = i1257[4]
  i1256.push_earnedGemCount_event = !!i1257[5]
  i1256.spentIAP = i1257[6]
  i1256.push_spentIAP_event = !!i1257[7]
  i1256.push_retention_day7 = !!i1257[8]
  i1256.push_retention_day5 = !!i1257[9]
  i1256.push_retention_day3 = !!i1257[10]
  i1256.push_firstIAP_event = !!i1257[11]
  return i1256
}

Deserializers["UIManager"] = function (request, data, root) {
  var i1258 = root || request.c( 'UIManager' )
  var i1259 = data
  var i1261 = i1259[0]
  var i1260 = []
  for(var i = 0; i < i1261.length; i += 2) {
  request.r(i1261[i + 0], i1261[i + 1], 2, i1260, '')
  }
  i1258.screens = i1260
  request.r(i1259[1], i1259[2], 0, i1258, 'canvas')
  request.r(i1259[3], i1259[4], 0, i1258, 'camUI')
  request.r(i1259[5], i1259[6], 0, i1258, 'transition')
  request.r(i1259[7], i1259[8], 0, i1258, 'popUpLose')
  request.r(i1259[9], i1259[10], 0, i1258, 'popUpWin')
  return i1258
}

Deserializers["SafeArea"] = function (request, data, root) {
  var i1264 = root || request.c( 'SafeArea' )
  var i1265 = data
  return i1264
}

Deserializers["PlayScreen"] = function (request, data, root) {
  var i1266 = root || request.c( 'PlayScreen' )
  var i1267 = data
  request.r(i1267[0], i1267[1], 0, i1266, 'curLevelCtrl')
  request.r(i1267[2], i1267[3], 0, i1266, 'processSlide')
  request.r(i1267[4], i1267[5], 0, i1266, 'processSliderBooster')
  request.r(i1267[6], i1267[7], 0, i1266, 'timerText')
  request.r(i1267[8], i1267[9], 0, i1266, 'levelText')
  request.r(i1267[10], i1267[11], 0, i1266, 'titleFreeBlock')
  request.r(i1267[12], i1267[13], 0, i1266, 'titleFillBlock')
  request.r(i1267[14], i1267[15], 0, i1266, 'textLv')
  request.r(i1267[16], i1267[17], 0, i1266, 'timerTextTMP')
  request.r(i1267[18], i1267[19], 0, i1266, 'settingBtn')
  request.r(i1267[20], i1267[21], 0, i1266, 'panelDark')
  request.r(i1267[22], i1267[23], 0, i1266, 'vfxFreezeScreen')
  request.r(i1267[24], i1267[25], 0, i1266, 'vfxLimitedTimeWarning')
  request.r(i1267[26], i1267[27], 0, i1266, 'animSuggest')
  i1266.revive = i1267[28]
  i1266.timeLimitLv = i1267[29]
  i1266.isCompletedBooster = !!i1267[30]
  i1266.isFreezeTime = !!i1267[31]
  i1266.hackBooster = !!i1267[32]
  i1266.isShowing = !!i1267[33]
  return i1266
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshFilter"] = function (request, data, root) {
  var i1268 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshFilter' )
  var i1269 = data
  request.r(i1269[0], i1269[1], 0, i1268, 'sharedMesh')
  return i1268
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshRenderer"] = function (request, data, root) {
  var i1270 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshRenderer' )
  var i1271 = data
  request.r(i1271[0], i1271[1], 0, i1270, 'additionalVertexStreams')
  i1270.enabled = !!i1271[2]
  request.r(i1271[3], i1271[4], 0, i1270, 'sharedMaterial')
  var i1273 = i1271[5]
  var i1272 = []
  for(var i = 0; i < i1273.length; i += 2) {
  request.r(i1273[i + 0], i1273[i + 1], 2, i1272, '')
  }
  i1270.sharedMaterials = i1272
  i1270.receiveShadows = !!i1271[6]
  i1270.shadowCastingMode = i1271[7]
  i1270.sortingLayerID = i1271[8]
  i1270.sortingOrder = i1271[9]
  i1270.lightmapIndex = i1271[10]
  i1270.lightmapSceneIndex = i1271[11]
  i1270.lightmapScaleOffset = new pc.Vec4( i1271[12], i1271[13], i1271[14], i1271[15] )
  i1270.lightProbeUsage = i1271[16]
  i1270.reflectionProbeUsage = i1271[17]
  return i1270
}

Deserializers["Spine.Unity.SkeletonAnimation"] = function (request, data, root) {
  var i1274 = root || request.c( 'Spine.Unity.SkeletonAnimation' )
  var i1275 = data
  i1274.loop = !!i1275[0]
  i1274.timeScale = i1275[1]
  request.r(i1275[2], i1275[3], 0, i1274, 'skeletonDataAsset')
  i1274.initialSkinName = i1275[4]
  i1274.fixPrefabOverrideViaMeshFilter = i1275[5]
  i1274.initialFlipX = !!i1275[6]
  i1274.initialFlipY = !!i1275[7]
  i1274.updateWhenInvisible = i1275[8]
  i1274.zSpacing = i1275[9]
  i1274.useClipping = !!i1275[10]
  i1274.immutableTriangles = !!i1275[11]
  i1274.pmaVertexColors = !!i1275[12]
  i1274.clearStateOnDisable = !!i1275[13]
  i1274.tintBlack = !!i1275[14]
  i1274.singleSubmesh = !!i1275[15]
  i1274.fixDrawOrder = !!i1275[16]
  i1274.addNormals = !!i1275[17]
  i1274.calculateTangents = !!i1275[18]
  i1274.maskInteraction = i1275[19]
  i1274.maskMaterials = request.d('Spine.Unity.SkeletonRenderer+SpriteMaskInteractionMaterials', i1275[20], i1274.maskMaterials)
  i1274.disableRenderingOnOverride = !!i1275[21]
  i1274.updateTiming = i1275[22]
  i1274.unscaledTime = !!i1275[23]
  i1274._animationName = i1275[24]
  var i1277 = i1275[25]
  var i1276 = []
  for(var i = 0; i < i1277.length; i += 1) {
    i1276.push( i1277[i + 0] );
  }
  i1274.separatorSlotNames = i1276
  i1274.physicsPositionInheritanceFactor = new pc.Vec2( i1275[26], i1275[27] )
  i1274.physicsRotationInheritanceFactor = i1275[28]
  request.r(i1275[29], i1275[30], 0, i1274, 'physicsMovementRelativeTo')
  return i1274
}

Deserializers["Spine.Unity.SkeletonRenderer+SpriteMaskInteractionMaterials"] = function (request, data, root) {
  var i1278 = root || request.c( 'Spine.Unity.SkeletonRenderer+SpriteMaskInteractionMaterials' )
  var i1279 = data
  var i1281 = i1279[0]
  var i1280 = []
  for(var i = 0; i < i1281.length; i += 2) {
  request.r(i1281[i + 0], i1281[i + 1], 2, i1280, '')
  }
  i1278.materialsMaskDisabled = i1280
  var i1283 = i1279[1]
  var i1282 = []
  for(var i = 0; i < i1283.length; i += 2) {
  request.r(i1283[i + 0], i1283[i + 1], 2, i1282, '')
  }
  i1278.materialsInsideMask = i1282
  var i1285 = i1279[2]
  var i1284 = []
  for(var i = 0; i < i1285.length; i += 2) {
  request.r(i1285[i + 0], i1285[i + 1], 2, i1284, '')
  }
  i1278.materialsOutsideMask = i1284
  return i1278
}

Deserializers["LevelCtr"] = function (request, data, root) {
  var i1288 = root || request.c( 'LevelCtr' )
  var i1289 = data
  request.r(i1289[0], i1289[1], 0, i1288, 'grillPrefab')
  request.r(i1289[2], i1289[3], 0, i1288, 'grillPrefab1')
  request.r(i1289[4], i1289[5], 0, i1288, 'shipperPrefab')
  request.r(i1289[6], i1289[7], 0, i1288, 'curShipper')
  request.r(i1289[8], i1289[9], 0, i1288, 'posSpawnShipper')
  request.r(i1289[10], i1289[11], 0, i1288, 'posAppear')
  request.r(i1289[12], i1289[13], 0, i1288, 'posDriveTo')
  request.r(i1289[14], i1289[15], 0, i1288, 'posDriveAway')
  var i1291 = i1289[16]
  var i1290 = new (System.Collections.Generic.List$1(Bridge.ns('PosGrillAtLv')))
  for(var i = 0; i < i1291.length; i += 1) {
    i1290.add(request.d('PosGrillAtLv', i1291[i + 0]));
  }
  i1288.posGrills = i1290
  var i1293 = i1289[17]
  var i1292 = new (System.Collections.Generic.List$1(Bridge.ns('Grill')))
  for(var i = 0; i < i1293.length; i += 2) {
  request.r(i1293[i + 0], i1293[i + 1], 1, i1292, '')
  }
  i1288.grills = i1292
  var i1295 = i1289[18]
  var i1294 = new (System.Collections.Generic.List$1(Bridge.ns('Skewer')))
  for(var i = 0; i < i1295.length; i += 2) {
  request.r(i1295[i + 0], i1295[i + 1], 1, i1294, '')
  }
  i1288.totalActiveSkewer = i1294
  var i1297 = i1289[19]
  var i1296 = new (System.Collections.Generic.List$1(Bridge.ns('Skewer')))
  for(var i = 0; i < i1297.length; i += 2) {
  request.r(i1297[i + 0], i1297[i + 1], 1, i1296, '')
  }
  i1288.onGrillSkewers = i1296
  var i1299 = i1289[20]
  var i1298 = new (System.Collections.Generic.List$1(Bridge.ns('Skewer')))
  for(var i = 0; i < i1299.length; i += 2) {
  request.r(i1299[i + 0], i1299[i + 1], 1, i1298, '')
  }
  i1288.onPlateSkewers = i1298
  var i1301 = i1289[21]
  var i1300 = new (System.Collections.Generic.List$1(Bridge.ns('Skewer')))
  for(var i = 0; i < i1301.length; i += 2) {
  request.r(i1301[i + 0], i1301[i + 1], 1, i1300, '')
  }
  i1288.onFistPlatesSkewers = i1300
  request.r(i1289[22], i1289[23], 0, i1288, 'plateCompletedPrefab')
  request.r(i1289[24], i1289[25], 0, i1288, 'posPlateWinAppear')
  request.r(i1289[26], i1289[27], 0, i1288, 'posPlateWinOut')
  i1288.easeCompletedSkewerMove = new pc.AnimationCurve( { keys_flow: i1289[28] } )
  i1288.numOfSkewer = i1289[29]
  i1288.numOfCompletedSkewer = i1289[30]
  i1288.isFinishInit = !!i1289[31]
  i1288.isHandlingBooster = !!i1289[32]
  i1288.isFinishLv = !!i1289[33]
  i1288.levelDatas = request.d('LevelData', i1289[34], i1288.levelDatas)
  i1288.orderShipper = i1289[35]
  i1288.doneOrders = i1289[36]
  i1288.stepShipper = i1289[37]
  i1288.isSuggestting = !!i1289[38]
  var i1303 = i1289[39]
  var i1302 = new (System.Collections.Generic.List$1(Bridge.ns('Skewer')))
  for(var i = 0; i < i1303.length; i += 2) {
  request.r(i1303[i + 0], i1303[i + 1], 1, i1302, '')
  }
  i1288.suggestSkewers = i1302
  request.r(i1289[40], i1289[41], 0, i1288, 'darkPanel')
  request.r(i1289[42], i1289[43], 0, i1288, 'animRemoveIce')
  request.r(i1289[44], i1289[45], 0, i1288, 'boosterCtr')
  var i1305 = i1289[46]
  var i1304 = new (System.Collections.Generic.List$1(Bridge.ns('Skewer')))
  for(var i = 0; i < i1305.length; i += 2) {
  request.r(i1305[i + 0], i1305[i + 1], 1, i1304, '')
  }
  i1288.hightLightSkewers = i1304
  request.r(i1289[47], i1289[48], 0, i1288, 'choosenSkewer')
  request.r(i1289[49], i1289[50], 0, i1288, 'animHand')
  request.r(i1289[51], i1289[52], 0, i1288, 'parentGrill')
  request.r(i1289[53], i1289[54], 0, i1288, 'curSkewerSwapMoving')
  i1288.isChoosingSkewerMoving = !!i1289[55]
  request.r(i1289[56], i1289[57], 0, i1288, 'comboVfx')
  i1288.maxCombo = i1289[58]
  i1288.countMatch = i1289[59]
  request.r(i1289[60], i1289[61], 0, i1288, 'coinPrefab')
  request.r(i1289[62], i1289[63], 0, i1288, 'currOrder')
  request.r(i1289[64], i1289[65], 0, i1288, 'UITransform')
  request.r(i1289[66], i1289[67], 0, i1288, 'shipperParent')
  var i1307 = i1289[68]
  var i1306 = new (System.Collections.Generic.List$1(Bridge.ns('PlateCompleted')))
  for(var i = 0; i < i1307.length; i += 2) {
  request.r(i1307[i + 0], i1307[i + 1], 1, i1306, '')
  }
  i1288.plateList = i1306
  i1288.typeSkewerCompleted = i1289[69]
  i1288.hasClick = !!i1289[70]
  request.r(i1289[71], i1289[72], 0, i1288, 'animSwap1')
  request.r(i1289[73], i1289[74], 0, i1288, 'animSwap2')
  request.r(i1289[75], i1289[76], 0, i1288, 'prefaVfxSwap')
  request.r(i1289[77], i1289[78], 0, i1288, 'holderVfx')
  request.r(i1289[79], i1289[80], 0, i1288, 'effectShockWave')
  return i1288
}

Deserializers["PosGrillAtLv"] = function (request, data, root) {
  var i1310 = root || request.c( 'PosGrillAtLv' )
  var i1311 = data
  i1310.rowIndex = i1311[0]
  i1310.colIndex = i1311[1]
  request.r(i1311[2], i1311[3], 0, i1310, 'pos')
  return i1310
}

Deserializers["LevelData"] = function (request, data, root) {
  var i1314 = root || request.c( 'LevelData' )
  var i1315 = data
  i1314.levelID = i1315[0]
  i1314.diff = i1315[1]
  i1314.time = i1315[2]
  i1314.order = i1315[3]
  i1314.width = i1315[4]
  i1314.height = i1315[5]
  var i1317 = i1315[6]
  var i1316 = new (System.Collections.Generic.List$1(Bridge.ns('System.Int32')))
  for(var i = 0; i < i1317.length; i += 1) {
    i1316.add(i1317[i + 0]);
  }
  i1314.skewerDataType = i1316
  var i1319 = i1315[7]
  var i1318 = new (System.Collections.Generic.List$1(Bridge.ns('GrillData')))
  for(var i = 0; i < i1319.length; i += 1) {
    i1318.add(request.d('GrillData', i1319[i + 0]));
  }
  i1314.grills = i1318
  return i1314
}

Deserializers["Tutorial"] = function (request, data, root) {
  var i1324 = root || request.c( 'Tutorial' )
  var i1325 = data
  request.r(i1325[0], i1325[1], 0, i1324, 'startGrill')
  request.r(i1325[2], i1325[3], 0, i1324, 'endGrill')
  i1324.indexGrillStart = i1325[4]
  i1324.indexGrillEnd = i1325[5]
  request.r(i1325[6], i1325[7], 0, i1324, 'hand')
  request.r(i1325[8], i1325[9], 0, i1324, 'title')
  request.r(i1325[10], i1325[11], 0, i1324, 'levelCtr')
  i1324.moveTime = i1325[12]
  i1324.fadeTime = i1325[13]
  return i1324
}

Deserializers["CoinManager"] = function (request, data, root) {
  var i1326 = root || request.c( 'CoinManager' )
  var i1327 = data
  request.r(i1327[0], i1327[1], 0, i1326, 'textCoin')
  request.r(i1327[2], i1327[3], 0, i1326, 'coinBag')
  request.r(i1327[4], i1327[5], 0, i1326, 'coinPrefab')
  request.r(i1327[6], i1327[7], 0, i1326, 'textFloatPrefab')
  return i1326
}

Deserializers["PopUp"] = function (request, data, root) {
  var i1328 = root || request.c( 'PopUp' )
  var i1329 = data
  request.r(i1329[0], i1329[1], 0, i1328, 'button')
  return i1328
}

Deserializers["LevelDataCtrl"] = function (request, data, root) {
  var i1330 = root || request.c( 'LevelDataCtrl' )
  var i1331 = data
  i1330.levelDatas = request.d('LevelDatas', i1331[0], i1330.levelDatas)
  i1330.curLevel = request.d('LevelData', i1331[1], i1330.curLevel)
  i1330._currentLevelIDToLoad = i1331[2]
  return i1330
}

Deserializers["LevelDatas"] = function (request, data, root) {
  var i1332 = root || request.c( 'LevelDatas' )
  var i1333 = data
  var i1335 = i1333[0]
  var i1334 = new (System.Collections.Generic.List$1(Bridge.ns('LevelData')))
  for(var i = 0; i < i1335.length; i += 1) {
    i1334.add(request.d('LevelData', i1335[i + 0]));
  }
  i1332.levelDatas = i1334
  return i1332
}

Deserializers["GameManager"] = function (request, data, root) {
  var i1338 = root || request.c( 'GameManager' )
  var i1339 = data
  request.r(i1339[0], i1339[1], 0, i1338, 'uiManager')
  i1338.level = i1339[2]
  return i1338
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i1340 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i1341 = data
  i1340.ambientIntensity = i1341[0]
  i1340.reflectionIntensity = i1341[1]
  i1340.ambientMode = i1341[2]
  i1340.ambientLight = new pc.Color(i1341[3], i1341[4], i1341[5], i1341[6])
  i1340.ambientSkyColor = new pc.Color(i1341[7], i1341[8], i1341[9], i1341[10])
  i1340.ambientGroundColor = new pc.Color(i1341[11], i1341[12], i1341[13], i1341[14])
  i1340.ambientEquatorColor = new pc.Color(i1341[15], i1341[16], i1341[17], i1341[18])
  i1340.fogColor = new pc.Color(i1341[19], i1341[20], i1341[21], i1341[22])
  i1340.fogEndDistance = i1341[23]
  i1340.fogStartDistance = i1341[24]
  i1340.fogDensity = i1341[25]
  i1340.fog = !!i1341[26]
  request.r(i1341[27], i1341[28], 0, i1340, 'skybox')
  i1340.fogMode = i1341[29]
  var i1343 = i1341[30]
  var i1342 = []
  for(var i = 0; i < i1343.length; i += 1) {
    i1342.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i1343[i + 0]) );
  }
  i1340.lightmaps = i1342
  i1340.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i1341[31], i1340.lightProbes)
  i1340.lightmapsMode = i1341[32]
  i1340.mixedBakeMode = i1341[33]
  i1340.environmentLightingMode = i1341[34]
  i1340.ambientProbe = new pc.SphericalHarmonicsL2(i1341[35])
  i1340.referenceAmbientProbe = new pc.SphericalHarmonicsL2(i1341[36])
  i1340.useReferenceAmbientProbe = !!i1341[37]
  request.r(i1341[38], i1341[39], 0, i1340, 'customReflection')
  request.r(i1341[40], i1341[41], 0, i1340, 'defaultReflection')
  i1340.defaultReflectionMode = i1341[42]
  i1340.defaultReflectionResolution = i1341[43]
  i1340.sunLightObjectId = i1341[44]
  i1340.pixelLightCount = i1341[45]
  i1340.defaultReflectionHDR = !!i1341[46]
  i1340.hasLightDataAsset = !!i1341[47]
  i1340.hasManualGenerate = !!i1341[48]
  return i1340
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i1346 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i1347 = data
  request.r(i1347[0], i1347[1], 0, i1346, 'lightmapColor')
  request.r(i1347[2], i1347[3], 0, i1346, 'lightmapDirection')
  return i1346
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i1348 = root || new UnityEngine.LightProbes()
  var i1349 = data
  return i1348
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i1356 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i1357 = data
  var i1359 = i1357[0]
  var i1358 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i1359.length; i += 1) {
    i1358.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i1359[i + 0]));
  }
  i1356.ShaderCompilationErrors = i1358
  i1356.name = i1357[1]
  i1356.guid = i1357[2]
  var i1361 = i1357[3]
  var i1360 = []
  for(var i = 0; i < i1361.length; i += 1) {
    i1360.push( i1361[i + 0] );
  }
  i1356.shaderDefinedKeywords = i1360
  var i1363 = i1357[4]
  var i1362 = []
  for(var i = 0; i < i1363.length; i += 1) {
    i1362.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i1363[i + 0]) );
  }
  i1356.passes = i1362
  var i1365 = i1357[5]
  var i1364 = []
  for(var i = 0; i < i1365.length; i += 1) {
    i1364.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i1365[i + 0]) );
  }
  i1356.usePasses = i1364
  var i1367 = i1357[6]
  var i1366 = []
  for(var i = 0; i < i1367.length; i += 1) {
    i1366.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i1367[i + 0]) );
  }
  i1356.defaultParameterValues = i1366
  request.r(i1357[7], i1357[8], 0, i1356, 'unityFallbackShader')
  i1356.readDepth = !!i1357[9]
  i1356.isCreatedByShaderGraph = !!i1357[10]
  i1356.compiled = !!i1357[11]
  return i1356
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i1370 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i1371 = data
  i1370.shaderName = i1371[0]
  i1370.errorMessage = i1371[1]
  return i1370
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i1374 = root || new pc.UnityShaderPass()
  var i1375 = data
  i1374.id = i1375[0]
  i1374.subShaderIndex = i1375[1]
  i1374.name = i1375[2]
  i1374.passType = i1375[3]
  i1374.grabPassTextureName = i1375[4]
  i1374.usePass = !!i1375[5]
  i1374.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1375[6], i1374.zTest)
  i1374.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1375[7], i1374.zWrite)
  i1374.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1375[8], i1374.culling)
  i1374.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1375[9], i1374.blending)
  i1374.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1375[10], i1374.alphaBlending)
  i1374.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1375[11], i1374.colorWriteMask)
  i1374.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1375[12], i1374.offsetUnits)
  i1374.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1375[13], i1374.offsetFactor)
  i1374.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1375[14], i1374.stencilRef)
  i1374.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1375[15], i1374.stencilReadMask)
  i1374.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1375[16], i1374.stencilWriteMask)
  i1374.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1375[17], i1374.stencilOp)
  i1374.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1375[18], i1374.stencilOpFront)
  i1374.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1375[19], i1374.stencilOpBack)
  var i1377 = i1375[20]
  var i1376 = []
  for(var i = 0; i < i1377.length; i += 1) {
    i1376.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i1377[i + 0]) );
  }
  i1374.tags = i1376
  var i1379 = i1375[21]
  var i1378 = []
  for(var i = 0; i < i1379.length; i += 1) {
    i1378.push( i1379[i + 0] );
  }
  i1374.passDefinedKeywords = i1378
  var i1381 = i1375[22]
  var i1380 = []
  for(var i = 0; i < i1381.length; i += 1) {
    i1380.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i1381[i + 0]) );
  }
  i1374.passDefinedKeywordGroups = i1380
  var i1383 = i1375[23]
  var i1382 = []
  for(var i = 0; i < i1383.length; i += 1) {
    i1382.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1383[i + 0]) );
  }
  i1374.variants = i1382
  var i1385 = i1375[24]
  var i1384 = []
  for(var i = 0; i < i1385.length; i += 1) {
    i1384.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1385[i + 0]) );
  }
  i1374.excludedVariants = i1384
  i1374.hasDepthReader = !!i1375[25]
  return i1374
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i1386 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i1387 = data
  i1386.val = i1387[0]
  i1386.name = i1387[1]
  return i1386
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i1388 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i1389 = data
  i1388.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1389[0], i1388.src)
  i1388.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1389[1], i1388.dst)
  i1388.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1389[2], i1388.op)
  return i1388
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i1390 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i1391 = data
  i1390.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1391[0], i1390.pass)
  i1390.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1391[1], i1390.fail)
  i1390.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1391[2], i1390.zFail)
  i1390.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1391[3], i1390.comp)
  return i1390
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i1394 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i1395 = data
  i1394.name = i1395[0]
  i1394.value = i1395[1]
  return i1394
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i1398 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i1399 = data
  var i1401 = i1399[0]
  var i1400 = []
  for(var i = 0; i < i1401.length; i += 1) {
    i1400.push( i1401[i + 0] );
  }
  i1398.keywords = i1400
  i1398.hasDiscard = !!i1399[1]
  return i1398
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i1404 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i1405 = data
  i1404.passId = i1405[0]
  i1404.subShaderIndex = i1405[1]
  var i1407 = i1405[2]
  var i1406 = []
  for(var i = 0; i < i1407.length; i += 1) {
    i1406.push( i1407[i + 0] );
  }
  i1404.keywords = i1406
  i1404.vertexProgram = i1405[3]
  i1404.fragmentProgram = i1405[4]
  i1404.exportedForWebGl2 = !!i1405[5]
  i1404.readDepth = !!i1405[6]
  return i1404
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i1410 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i1411 = data
  request.r(i1411[0], i1411[1], 0, i1410, 'shader')
  i1410.pass = i1411[2]
  return i1410
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i1414 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i1415 = data
  i1414.name = i1415[0]
  i1414.type = i1415[1]
  i1414.value = new pc.Vec4( i1415[2], i1415[3], i1415[4], i1415[5] )
  i1414.textureValue = i1415[6]
  i1414.shaderPropertyFlag = i1415[7]
  return i1414
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i1416 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i1417 = data
  i1416.name = i1417[0]
  request.r(i1417[1], i1417[2], 0, i1416, 'texture')
  i1416.aabb = i1417[3]
  i1416.vertices = i1417[4]
  i1416.triangles = i1417[5]
  i1416.textureRect = UnityEngine.Rect.MinMaxRect(i1417[6], i1417[7], i1417[8], i1417[9])
  i1416.packedRect = UnityEngine.Rect.MinMaxRect(i1417[10], i1417[11], i1417[12], i1417[13])
  i1416.border = new pc.Vec4( i1417[14], i1417[15], i1417[16], i1417[17] )
  i1416.transparency = i1417[18]
  i1416.bounds = i1417[19]
  i1416.pixelsPerUnit = i1417[20]
  i1416.textureWidth = i1417[21]
  i1416.textureHeight = i1417[22]
  i1416.nativeSize = new pc.Vec2( i1417[23], i1417[24] )
  i1416.pivot = new pc.Vec2( i1417[25], i1417[26] )
  i1416.textureRectOffset = new pc.Vec2( i1417[27], i1417[28] )
  return i1416
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i1418 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i1419 = data
  i1418.name = i1419[0]
  return i1418
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip"] = function (request, data, root) {
  var i1420 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip' )
  var i1421 = data
  i1420.name = i1421[0]
  i1420.wrapMode = i1421[1]
  i1420.isLooping = !!i1421[2]
  i1420.length = i1421[3]
  var i1423 = i1421[4]
  var i1422 = []
  for(var i = 0; i < i1423.length; i += 1) {
    i1422.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve', i1423[i + 0]) );
  }
  i1420.curves = i1422
  var i1425 = i1421[5]
  var i1424 = []
  for(var i = 0; i < i1425.length; i += 1) {
    i1424.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent', i1425[i + 0]) );
  }
  i1420.events = i1424
  i1420.halfPrecision = !!i1421[6]
  i1420._frameRate = i1421[7]
  i1420.localBounds = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds', i1421[8], i1420.localBounds)
  i1420.hasMuscleCurves = !!i1421[9]
  var i1427 = i1421[10]
  var i1426 = []
  for(var i = 0; i < i1427.length; i += 1) {
    i1426.push( i1427[i + 0] );
  }
  i1420.clipMuscleConstant = i1426
  i1420.clipBindingConstant = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant', i1421[11], i1420.clipBindingConstant)
  return i1420
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve"] = function (request, data, root) {
  var i1430 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve' )
  var i1431 = data
  i1430.path = i1431[0]
  i1430.hash = i1431[1]
  i1430.componentType = i1431[2]
  i1430.property = i1431[3]
  i1430.keys = i1431[4]
  var i1433 = i1431[5]
  var i1432 = []
  for(var i = 0; i < i1433.length; i += 1) {
    i1432.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey', i1433[i + 0]) );
  }
  i1430.objectReferenceKeys = i1432
  return i1430
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey"] = function (request, data, root) {
  var i1436 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey' )
  var i1437 = data
  i1436.time = i1437[0]
  request.r(i1437[1], i1437[2], 0, i1436, 'value')
  return i1436
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent"] = function (request, data, root) {
  var i1440 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent' )
  var i1441 = data
  i1440.functionName = i1441[0]
  i1440.floatParameter = i1441[1]
  i1440.intParameter = i1441[2]
  i1440.stringParameter = i1441[3]
  request.r(i1441[4], i1441[5], 0, i1440, 'objectReferenceParameter')
  i1440.time = i1441[6]
  return i1440
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds"] = function (request, data, root) {
  var i1442 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds' )
  var i1443 = data
  i1442.center = new pc.Vec3( i1443[0], i1443[1], i1443[2] )
  i1442.extends = new pc.Vec3( i1443[3], i1443[4], i1443[5] )
  return i1442
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant"] = function (request, data, root) {
  var i1446 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant' )
  var i1447 = data
  var i1449 = i1447[0]
  var i1448 = []
  for(var i = 0; i < i1449.length; i += 1) {
    i1448.push( i1449[i + 0] );
  }
  i1446.genericBindings = i1448
  var i1451 = i1447[1]
  var i1450 = []
  for(var i = 0; i < i1451.length; i += 1) {
    i1450.push( i1451[i + 0] );
  }
  i1446.pptrCurveMapping = i1450
  return i1446
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i1452 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i1453 = data
  i1452.name = i1453[0]
  i1452.ascent = i1453[1]
  i1452.originalLineHeight = i1453[2]
  i1452.fontSize = i1453[3]
  var i1455 = i1453[4]
  var i1454 = []
  for(var i = 0; i < i1455.length; i += 1) {
    i1454.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i1455[i + 0]) );
  }
  i1452.characterInfo = i1454
  request.r(i1453[5], i1453[6], 0, i1452, 'texture')
  i1452.originalFontSize = i1453[7]
  return i1452
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i1458 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i1459 = data
  i1458.index = i1459[0]
  i1458.advance = i1459[1]
  i1458.bearing = i1459[2]
  i1458.glyphWidth = i1459[3]
  i1458.glyphHeight = i1459[4]
  i1458.minX = i1459[5]
  i1458.maxX = i1459[6]
  i1458.minY = i1459[7]
  i1458.maxY = i1459[8]
  i1458.uvBottomLeftX = i1459[9]
  i1458.uvBottomLeftY = i1459[10]
  i1458.uvBottomRightX = i1459[11]
  i1458.uvBottomRightY = i1459[12]
  i1458.uvTopLeftX = i1459[13]
  i1458.uvTopLeftY = i1459[14]
  i1458.uvTopRightX = i1459[15]
  i1458.uvTopRightY = i1459[16]
  return i1458
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController"] = function (request, data, root) {
  var i1460 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController' )
  var i1461 = data
  i1460.name = i1461[0]
  var i1463 = i1461[1]
  var i1462 = []
  for(var i = 0; i < i1463.length; i += 1) {
    i1462.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer', i1463[i + 0]) );
  }
  i1460.layers = i1462
  var i1465 = i1461[2]
  var i1464 = []
  for(var i = 0; i < i1465.length; i += 1) {
    i1464.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter', i1465[i + 0]) );
  }
  i1460.parameters = i1464
  i1460.animationClips = i1461[3]
  i1460.avatarUnsupported = i1461[4]
  return i1460
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer"] = function (request, data, root) {
  var i1468 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer' )
  var i1469 = data
  i1468.name = i1469[0]
  i1468.defaultWeight = i1469[1]
  i1468.blendingMode = i1469[2]
  i1468.avatarMask = i1469[3]
  i1468.syncedLayerIndex = i1469[4]
  i1468.syncedLayerAffectsTiming = !!i1469[5]
  i1468.syncedLayers = i1469[6]
  i1468.stateMachine = request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i1469[7], i1468.stateMachine)
  return i1468
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine"] = function (request, data, root) {
  var i1470 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine' )
  var i1471 = data
  i1470.id = i1471[0]
  i1470.name = i1471[1]
  i1470.path = i1471[2]
  var i1473 = i1471[3]
  var i1472 = []
  for(var i = 0; i < i1473.length; i += 1) {
    i1472.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState', i1473[i + 0]) );
  }
  i1470.states = i1472
  var i1475 = i1471[4]
  var i1474 = []
  for(var i = 0; i < i1475.length; i += 1) {
    i1474.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i1475[i + 0]) );
  }
  i1470.machines = i1474
  var i1477 = i1471[5]
  var i1476 = []
  for(var i = 0; i < i1477.length; i += 1) {
    i1476.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i1477[i + 0]) );
  }
  i1470.entryStateTransitions = i1476
  var i1479 = i1471[6]
  var i1478 = []
  for(var i = 0; i < i1479.length; i += 1) {
    i1478.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i1479[i + 0]) );
  }
  i1470.exitStateTransitions = i1478
  var i1481 = i1471[7]
  var i1480 = []
  for(var i = 0; i < i1481.length; i += 1) {
    i1480.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i1481[i + 0]) );
  }
  i1470.anyStateTransitions = i1480
  i1470.defaultStateId = i1471[8]
  return i1470
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState"] = function (request, data, root) {
  var i1484 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState' )
  var i1485 = data
  i1484.id = i1485[0]
  i1484.name = i1485[1]
  i1484.cycleOffset = i1485[2]
  i1484.cycleOffsetParameter = i1485[3]
  i1484.cycleOffsetParameterActive = !!i1485[4]
  i1484.mirror = !!i1485[5]
  i1484.mirrorParameter = i1485[6]
  i1484.mirrorParameterActive = !!i1485[7]
  i1484.motionId = i1485[8]
  i1484.nameHash = i1485[9]
  i1484.fullPathHash = i1485[10]
  i1484.speed = i1485[11]
  i1484.speedParameter = i1485[12]
  i1484.speedParameterActive = !!i1485[13]
  i1484.tag = i1485[14]
  i1484.tagHash = i1485[15]
  i1484.writeDefaultValues = !!i1485[16]
  var i1487 = i1485[17]
  var i1486 = []
  for(var i = 0; i < i1487.length; i += 2) {
  request.r(i1487[i + 0], i1487[i + 1], 2, i1486, '')
  }
  i1484.behaviours = i1486
  var i1489 = i1485[18]
  var i1488 = []
  for(var i = 0; i < i1489.length; i += 1) {
    i1488.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i1489[i + 0]) );
  }
  i1484.transitions = i1488
  return i1484
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition"] = function (request, data, root) {
  var i1494 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition' )
  var i1495 = data
  i1494.fullPath = i1495[0]
  i1494.canTransitionToSelf = !!i1495[1]
  i1494.duration = i1495[2]
  i1494.exitTime = i1495[3]
  i1494.hasExitTime = !!i1495[4]
  i1494.hasFixedDuration = !!i1495[5]
  i1494.interruptionSource = i1495[6]
  i1494.offset = i1495[7]
  i1494.orderedInterruption = !!i1495[8]
  i1494.destinationStateId = i1495[9]
  i1494.isExit = !!i1495[10]
  i1494.mute = !!i1495[11]
  i1494.solo = !!i1495[12]
  var i1497 = i1495[13]
  var i1496 = []
  for(var i = 0; i < i1497.length; i += 1) {
    i1496.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i1497[i + 0]) );
  }
  i1494.conditions = i1496
  return i1494
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition"] = function (request, data, root) {
  var i1502 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition' )
  var i1503 = data
  i1502.destinationStateId = i1503[0]
  i1502.isExit = !!i1503[1]
  i1502.mute = !!i1503[2]
  i1502.solo = !!i1503[3]
  var i1505 = i1503[4]
  var i1504 = []
  for(var i = 0; i < i1505.length; i += 1) {
    i1504.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i1505[i + 0]) );
  }
  i1502.conditions = i1504
  return i1502
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition"] = function (request, data, root) {
  var i1508 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition' )
  var i1509 = data
  i1508.mode = i1509[0]
  i1508.parameter = i1509[1]
  i1508.threshold = i1509[2]
  return i1508
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter"] = function (request, data, root) {
  var i1512 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter' )
  var i1513 = data
  i1512.defaultBool = !!i1513[0]
  i1512.defaultFloat = i1513[1]
  i1512.defaultInt = i1513[2]
  i1512.name = i1513[3]
  i1512.nameHash = i1513[4]
  i1512.type = i1513[5]
  return i1512
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i1514 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i1515 = data
  i1514.name = i1515[0]
  i1514.bytes64 = i1515[1]
  i1514.data = i1515[2]
  return i1514
}

Deserializers["TMPro.TMP_FontAsset"] = function (request, data, root) {
  var i1516 = root || request.c( 'TMPro.TMP_FontAsset' )
  var i1517 = data
  i1516.hashCode = i1517[0]
  request.r(i1517[1], i1517[2], 0, i1516, 'material')
  i1516.materialHashCode = i1517[3]
  request.r(i1517[4], i1517[5], 0, i1516, 'atlas')
  i1516.normalStyle = i1517[6]
  i1516.normalSpacingOffset = i1517[7]
  i1516.boldStyle = i1517[8]
  i1516.boldSpacing = i1517[9]
  i1516.italicStyle = i1517[10]
  i1516.tabSize = i1517[11]
  i1516.m_Version = i1517[12]
  i1516.m_SourceFontFileGUID = i1517[13]
  request.r(i1517[14], i1517[15], 0, i1516, 'm_SourceFontFile_EditorRef')
  request.r(i1517[16], i1517[17], 0, i1516, 'm_SourceFontFile')
  i1516.m_AtlasPopulationMode = i1517[18]
  i1516.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i1517[19], i1516.m_FaceInfo)
  var i1519 = i1517[20]
  var i1518 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.Glyph')))
  for(var i = 0; i < i1519.length; i += 1) {
    i1518.add(request.d('UnityEngine.TextCore.Glyph', i1519[i + 0]));
  }
  i1516.m_GlyphTable = i1518
  var i1521 = i1517[21]
  var i1520 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Character')))
  for(var i = 0; i < i1521.length; i += 1) {
    i1520.add(request.d('TMPro.TMP_Character', i1521[i + 0]));
  }
  i1516.m_CharacterTable = i1520
  var i1523 = i1517[22]
  var i1522 = []
  for(var i = 0; i < i1523.length; i += 2) {
  request.r(i1523[i + 0], i1523[i + 1], 2, i1522, '')
  }
  i1516.m_AtlasTextures = i1522
  i1516.m_AtlasTextureIndex = i1517[23]
  i1516.m_IsMultiAtlasTexturesEnabled = !!i1517[24]
  i1516.m_ClearDynamicDataOnBuild = !!i1517[25]
  var i1525 = i1517[26]
  var i1524 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i1525.length; i += 1) {
    i1524.add(request.d('UnityEngine.TextCore.GlyphRect', i1525[i + 0]));
  }
  i1516.m_UsedGlyphRects = i1524
  var i1527 = i1517[27]
  var i1526 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i1527.length; i += 1) {
    i1526.add(request.d('UnityEngine.TextCore.GlyphRect', i1527[i + 0]));
  }
  i1516.m_FreeGlyphRects = i1526
  i1516.m_fontInfo = request.d('TMPro.FaceInfo_Legacy', i1517[28], i1516.m_fontInfo)
  i1516.m_AtlasWidth = i1517[29]
  i1516.m_AtlasHeight = i1517[30]
  i1516.m_AtlasPadding = i1517[31]
  i1516.m_AtlasRenderMode = i1517[32]
  var i1529 = i1517[33]
  var i1528 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Glyph')))
  for(var i = 0; i < i1529.length; i += 1) {
    i1528.add(request.d('TMPro.TMP_Glyph', i1529[i + 0]));
  }
  i1516.m_glyphInfoList = i1528
  i1516.m_KerningTable = request.d('TMPro.KerningTable', i1517[34], i1516.m_KerningTable)
  i1516.m_FontFeatureTable = request.d('TMPro.TMP_FontFeatureTable', i1517[35], i1516.m_FontFeatureTable)
  var i1531 = i1517[36]
  var i1530 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1531.length; i += 2) {
  request.r(i1531[i + 0], i1531[i + 1], 1, i1530, '')
  }
  i1516.fallbackFontAssets = i1530
  var i1533 = i1517[37]
  var i1532 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1533.length; i += 2) {
  request.r(i1533[i + 0], i1533[i + 1], 1, i1532, '')
  }
  i1516.m_FallbackFontAssetTable = i1532
  i1516.m_CreationSettings = request.d('TMPro.FontAssetCreationSettings', i1517[38], i1516.m_CreationSettings)
  var i1535 = i1517[39]
  var i1534 = []
  for(var i = 0; i < i1535.length; i += 1) {
    i1534.push( request.d('TMPro.TMP_FontWeightPair', i1535[i + 0]) );
  }
  i1516.m_FontWeightTable = i1534
  var i1537 = i1517[40]
  var i1536 = []
  for(var i = 0; i < i1537.length; i += 1) {
    i1536.push( request.d('TMPro.TMP_FontWeightPair', i1537[i + 0]) );
  }
  i1516.fontWeights = i1536
  return i1516
}

Deserializers["UnityEngine.TextCore.FaceInfo"] = function (request, data, root) {
  var i1538 = root || request.c( 'UnityEngine.TextCore.FaceInfo' )
  var i1539 = data
  i1538.m_FaceIndex = i1539[0]
  i1538.m_FamilyName = i1539[1]
  i1538.m_StyleName = i1539[2]
  i1538.m_PointSize = i1539[3]
  i1538.m_Scale = i1539[4]
  i1538.m_UnitsPerEM = i1539[5]
  i1538.m_LineHeight = i1539[6]
  i1538.m_AscentLine = i1539[7]
  i1538.m_CapLine = i1539[8]
  i1538.m_MeanLine = i1539[9]
  i1538.m_Baseline = i1539[10]
  i1538.m_DescentLine = i1539[11]
  i1538.m_SuperscriptOffset = i1539[12]
  i1538.m_SuperscriptSize = i1539[13]
  i1538.m_SubscriptOffset = i1539[14]
  i1538.m_SubscriptSize = i1539[15]
  i1538.m_UnderlineOffset = i1539[16]
  i1538.m_UnderlineThickness = i1539[17]
  i1538.m_StrikethroughOffset = i1539[18]
  i1538.m_StrikethroughThickness = i1539[19]
  i1538.m_TabWidth = i1539[20]
  return i1538
}

Deserializers["UnityEngine.TextCore.Glyph"] = function (request, data, root) {
  var i1542 = root || request.c( 'UnityEngine.TextCore.Glyph' )
  var i1543 = data
  i1542.m_Index = i1543[0]
  i1542.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i1543[1], i1542.m_Metrics)
  i1542.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i1543[2], i1542.m_GlyphRect)
  i1542.m_Scale = i1543[3]
  i1542.m_AtlasIndex = i1543[4]
  i1542.m_ClassDefinitionType = i1543[5]
  return i1542
}

Deserializers["UnityEngine.TextCore.GlyphMetrics"] = function (request, data, root) {
  var i1544 = root || request.c( 'UnityEngine.TextCore.GlyphMetrics' )
  var i1545 = data
  i1544.m_Width = i1545[0]
  i1544.m_Height = i1545[1]
  i1544.m_HorizontalBearingX = i1545[2]
  i1544.m_HorizontalBearingY = i1545[3]
  i1544.m_HorizontalAdvance = i1545[4]
  return i1544
}

Deserializers["UnityEngine.TextCore.GlyphRect"] = function (request, data, root) {
  var i1546 = root || request.c( 'UnityEngine.TextCore.GlyphRect' )
  var i1547 = data
  i1546.m_X = i1547[0]
  i1546.m_Y = i1547[1]
  i1546.m_Width = i1547[2]
  i1546.m_Height = i1547[3]
  return i1546
}

Deserializers["TMPro.TMP_Character"] = function (request, data, root) {
  var i1550 = root || request.c( 'TMPro.TMP_Character' )
  var i1551 = data
  i1550.m_ElementType = i1551[0]
  i1550.m_Unicode = i1551[1]
  i1550.m_GlyphIndex = i1551[2]
  i1550.m_Scale = i1551[3]
  return i1550
}

Deserializers["TMPro.FaceInfo_Legacy"] = function (request, data, root) {
  var i1556 = root || request.c( 'TMPro.FaceInfo_Legacy' )
  var i1557 = data
  i1556.Name = i1557[0]
  i1556.PointSize = i1557[1]
  i1556.Scale = i1557[2]
  i1556.CharacterCount = i1557[3]
  i1556.LineHeight = i1557[4]
  i1556.Baseline = i1557[5]
  i1556.Ascender = i1557[6]
  i1556.CapHeight = i1557[7]
  i1556.Descender = i1557[8]
  i1556.CenterLine = i1557[9]
  i1556.SuperscriptOffset = i1557[10]
  i1556.SubscriptOffset = i1557[11]
  i1556.SubSize = i1557[12]
  i1556.Underline = i1557[13]
  i1556.UnderlineThickness = i1557[14]
  i1556.strikethrough = i1557[15]
  i1556.strikethroughThickness = i1557[16]
  i1556.TabWidth = i1557[17]
  i1556.Padding = i1557[18]
  i1556.AtlasWidth = i1557[19]
  i1556.AtlasHeight = i1557[20]
  return i1556
}

Deserializers["TMPro.TMP_Glyph"] = function (request, data, root) {
  var i1560 = root || request.c( 'TMPro.TMP_Glyph' )
  var i1561 = data
  i1560.id = i1561[0]
  i1560.x = i1561[1]
  i1560.y = i1561[2]
  i1560.width = i1561[3]
  i1560.height = i1561[4]
  i1560.xOffset = i1561[5]
  i1560.yOffset = i1561[6]
  i1560.xAdvance = i1561[7]
  i1560.scale = i1561[8]
  return i1560
}

Deserializers["TMPro.KerningTable"] = function (request, data, root) {
  var i1562 = root || request.c( 'TMPro.KerningTable' )
  var i1563 = data
  var i1565 = i1563[0]
  var i1564 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.KerningPair')))
  for(var i = 0; i < i1565.length; i += 1) {
    i1564.add(request.d('TMPro.KerningPair', i1565[i + 0]));
  }
  i1562.kerningPairs = i1564
  return i1562
}

Deserializers["TMPro.KerningPair"] = function (request, data, root) {
  var i1568 = root || request.c( 'TMPro.KerningPair' )
  var i1569 = data
  i1568.xOffset = i1569[0]
  i1568.m_FirstGlyph = i1569[1]
  i1568.m_FirstGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i1569[2], i1568.m_FirstGlyphAdjustments)
  i1568.m_SecondGlyph = i1569[3]
  i1568.m_SecondGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i1569[4], i1568.m_SecondGlyphAdjustments)
  i1568.m_IgnoreSpacingAdjustments = !!i1569[5]
  return i1568
}

Deserializers["TMPro.TMP_FontFeatureTable"] = function (request, data, root) {
  var i1570 = root || request.c( 'TMPro.TMP_FontFeatureTable' )
  var i1571 = data
  var i1573 = i1571[0]
  var i1572 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_GlyphPairAdjustmentRecord')))
  for(var i = 0; i < i1573.length; i += 1) {
    i1572.add(request.d('TMPro.TMP_GlyphPairAdjustmentRecord', i1573[i + 0]));
  }
  i1570.m_GlyphPairAdjustmentRecords = i1572
  return i1570
}

Deserializers["TMPro.TMP_GlyphPairAdjustmentRecord"] = function (request, data, root) {
  var i1576 = root || request.c( 'TMPro.TMP_GlyphPairAdjustmentRecord' )
  var i1577 = data
  i1576.m_FirstAdjustmentRecord = request.d('TMPro.TMP_GlyphAdjustmentRecord', i1577[0], i1576.m_FirstAdjustmentRecord)
  i1576.m_SecondAdjustmentRecord = request.d('TMPro.TMP_GlyphAdjustmentRecord', i1577[1], i1576.m_SecondAdjustmentRecord)
  i1576.m_FeatureLookupFlags = i1577[2]
  return i1576
}

Deserializers["TMPro.FontAssetCreationSettings"] = function (request, data, root) {
  var i1580 = root || request.c( 'TMPro.FontAssetCreationSettings' )
  var i1581 = data
  i1580.sourceFontFileName = i1581[0]
  i1580.sourceFontFileGUID = i1581[1]
  i1580.pointSizeSamplingMode = i1581[2]
  i1580.pointSize = i1581[3]
  i1580.padding = i1581[4]
  i1580.packingMode = i1581[5]
  i1580.atlasWidth = i1581[6]
  i1580.atlasHeight = i1581[7]
  i1580.characterSetSelectionMode = i1581[8]
  i1580.characterSequence = i1581[9]
  i1580.referencedFontAssetGUID = i1581[10]
  i1580.referencedTextAssetGUID = i1581[11]
  i1580.fontStyle = i1581[12]
  i1580.fontStyleModifier = i1581[13]
  i1580.renderMode = i1581[14]
  i1580.includeFontFeatures = !!i1581[15]
  return i1580
}

Deserializers["TMPro.TMP_FontWeightPair"] = function (request, data, root) {
  var i1584 = root || request.c( 'TMPro.TMP_FontWeightPair' )
  var i1585 = data
  request.r(i1585[0], i1585[1], 0, i1584, 'regularTypeface')
  request.r(i1585[2], i1585[3], 0, i1584, 'italicTypeface')
  return i1584
}

Deserializers["Spine.Unity.SkeletonDataAsset"] = function (request, data, root) {
  var i1586 = root || request.c( 'Spine.Unity.SkeletonDataAsset' )
  var i1587 = data
  var i1589 = i1587[0]
  var i1588 = []
  for(var i = 0; i < i1589.length; i += 2) {
  request.r(i1589[i + 0], i1589[i + 1], 2, i1588, '')
  }
  i1586.atlasAssets = i1588
  i1586.scale = i1587[1]
  request.r(i1587[2], i1587[3], 0, i1586, 'skeletonJSON')
  i1586.isUpgradingBlendModeMaterials = !!i1587[4]
  i1586.blendModeMaterials = request.d('Spine.Unity.BlendModeMaterials', i1587[5], i1586.blendModeMaterials)
  var i1591 = i1587[6]
  var i1590 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.SkeletonDataModifierAsset')))
  for(var i = 0; i < i1591.length; i += 2) {
  request.r(i1591[i + 0], i1591[i + 1], 1, i1590, '')
  }
  i1586.skeletonDataModifiers = i1590
  var i1593 = i1587[7]
  var i1592 = []
  for(var i = 0; i < i1593.length; i += 1) {
    i1592.push( i1593[i + 0] );
  }
  i1586.fromAnimation = i1592
  var i1595 = i1587[8]
  var i1594 = []
  for(var i = 0; i < i1595.length; i += 1) {
    i1594.push( i1595[i + 0] );
  }
  i1586.toAnimation = i1594
  i1586.duration = i1587[9]
  i1586.defaultMix = i1587[10]
  request.r(i1587[11], i1587[12], 0, i1586, 'controller')
  return i1586
}

Deserializers["Spine.Unity.BlendModeMaterials"] = function (request, data, root) {
  var i1598 = root || request.c( 'Spine.Unity.BlendModeMaterials' )
  var i1599 = data
  i1598.applyAdditiveMaterial = !!i1599[0]
  var i1601 = i1599[1]
  var i1600 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i1601.length; i += 1) {
    i1600.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i1601[i + 0]));
  }
  i1598.additiveMaterials = i1600
  var i1603 = i1599[2]
  var i1602 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i1603.length; i += 1) {
    i1602.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i1603[i + 0]));
  }
  i1598.multiplyMaterials = i1602
  var i1605 = i1599[3]
  var i1604 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i1605.length; i += 1) {
    i1604.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i1605[i + 0]));
  }
  i1598.screenMaterials = i1604
  i1598.requiresBlendModeMaterials = !!i1599[4]
  return i1598
}

Deserializers["Spine.Unity.BlendModeMaterials+ReplacementMaterial"] = function (request, data, root) {
  var i1608 = root || request.c( 'Spine.Unity.BlendModeMaterials+ReplacementMaterial' )
  var i1609 = data
  i1608.pageName = i1609[0]
  request.r(i1609[1], i1609[2], 0, i1608, 'material')
  return i1608
}

Deserializers["Spine.Unity.SpineAtlasAsset"] = function (request, data, root) {
  var i1612 = root || request.c( 'Spine.Unity.SpineAtlasAsset' )
  var i1613 = data
  request.r(i1613[0], i1613[1], 0, i1612, 'atlasFile')
  var i1615 = i1613[2]
  var i1614 = []
  for(var i = 0; i < i1615.length; i += 2) {
  request.r(i1615[i + 0], i1615[i + 1], 2, i1614, '')
  }
  i1612.materials = i1614
  i1612.textureLoadingMode = i1613[3]
  request.r(i1613[4], i1613[5], 0, i1612, 'onDemandTextureLoader')
  return i1612
}

Deserializers["AudioClipTable"] = function (request, data, root) {
  var i1616 = root || request.c( 'AudioClipTable' )
  var i1617 = data
  var i1619 = i1617[0]
  var i1618 = []
  for(var i = 0; i < i1619.length; i += 1) {
    i1618.push( request.d('AudioClipTable+AudioClipWithKey', i1619[i + 0]) );
  }
  i1616.data = i1618
  return i1616
}

Deserializers["AudioClipTable+AudioClipWithKey"] = function (request, data, root) {
  var i1622 = root || request.c( 'AudioClipTable+AudioClipWithKey' )
  var i1623 = data
  i1622.key = i1623[0]
  request.r(i1623[1], i1623[2], 0, i1622, 'clip')
  return i1622
}

Deserializers["DG.Tweening.Core.DOTweenSettings"] = function (request, data, root) {
  var i1624 = root || request.c( 'DG.Tweening.Core.DOTweenSettings' )
  var i1625 = data
  i1624.useSafeMode = !!i1625[0]
  i1624.safeModeOptions = request.d('DG.Tweening.Core.DOTweenSettings+SafeModeOptions', i1625[1], i1624.safeModeOptions)
  i1624.timeScale = i1625[2]
  i1624.unscaledTimeScale = i1625[3]
  i1624.useSmoothDeltaTime = !!i1625[4]
  i1624.maxSmoothUnscaledTime = i1625[5]
  i1624.rewindCallbackMode = i1625[6]
  i1624.showUnityEditorReport = !!i1625[7]
  i1624.logBehaviour = i1625[8]
  i1624.drawGizmos = !!i1625[9]
  i1624.defaultRecyclable = !!i1625[10]
  i1624.defaultAutoPlay = i1625[11]
  i1624.defaultUpdateType = i1625[12]
  i1624.defaultTimeScaleIndependent = !!i1625[13]
  i1624.defaultEaseType = i1625[14]
  i1624.defaultEaseOvershootOrAmplitude = i1625[15]
  i1624.defaultEasePeriod = i1625[16]
  i1624.defaultAutoKill = !!i1625[17]
  i1624.defaultLoopType = i1625[18]
  i1624.debugMode = !!i1625[19]
  i1624.debugStoreTargetId = !!i1625[20]
  i1624.showPreviewPanel = !!i1625[21]
  i1624.storeSettingsLocation = i1625[22]
  i1624.modules = request.d('DG.Tweening.Core.DOTweenSettings+ModulesSetup', i1625[23], i1624.modules)
  i1624.createASMDEF = !!i1625[24]
  i1624.showPlayingTweens = !!i1625[25]
  i1624.showPausedTweens = !!i1625[26]
  return i1624
}

Deserializers["DG.Tweening.Core.DOTweenSettings+SafeModeOptions"] = function (request, data, root) {
  var i1626 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+SafeModeOptions' )
  var i1627 = data
  i1626.logBehaviour = i1627[0]
  i1626.nestedTweenFailureBehaviour = i1627[1]
  return i1626
}

Deserializers["DG.Tweening.Core.DOTweenSettings+ModulesSetup"] = function (request, data, root) {
  var i1628 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+ModulesSetup' )
  var i1629 = data
  i1628.showPanel = !!i1629[0]
  i1628.audioEnabled = !!i1629[1]
  i1628.physicsEnabled = !!i1629[2]
  i1628.physics2DEnabled = !!i1629[3]
  i1628.spriteEnabled = !!i1629[4]
  i1628.uiEnabled = !!i1629[5]
  i1628.textMeshProEnabled = !!i1629[6]
  i1628.tk2DEnabled = !!i1629[7]
  i1628.deAudioEnabled = !!i1629[8]
  i1628.deUnityExtendedEnabled = !!i1629[9]
  i1628.epoOutlineEnabled = !!i1629[10]
  return i1628
}

Deserializers["TMPro.TMP_Settings"] = function (request, data, root) {
  var i1630 = root || request.c( 'TMPro.TMP_Settings' )
  var i1631 = data
  i1630.m_enableWordWrapping = !!i1631[0]
  i1630.m_enableKerning = !!i1631[1]
  i1630.m_enableExtraPadding = !!i1631[2]
  i1630.m_enableTintAllSprites = !!i1631[3]
  i1630.m_enableParseEscapeCharacters = !!i1631[4]
  i1630.m_EnableRaycastTarget = !!i1631[5]
  i1630.m_GetFontFeaturesAtRuntime = !!i1631[6]
  i1630.m_missingGlyphCharacter = i1631[7]
  i1630.m_warningsDisabled = !!i1631[8]
  request.r(i1631[9], i1631[10], 0, i1630, 'm_defaultFontAsset')
  i1630.m_defaultFontAssetPath = i1631[11]
  i1630.m_defaultFontSize = i1631[12]
  i1630.m_defaultAutoSizeMinRatio = i1631[13]
  i1630.m_defaultAutoSizeMaxRatio = i1631[14]
  i1630.m_defaultTextMeshProTextContainerSize = new pc.Vec2( i1631[15], i1631[16] )
  i1630.m_defaultTextMeshProUITextContainerSize = new pc.Vec2( i1631[17], i1631[18] )
  i1630.m_autoSizeTextContainer = !!i1631[19]
  i1630.m_IsTextObjectScaleStatic = !!i1631[20]
  var i1633 = i1631[21]
  var i1632 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1633.length; i += 2) {
  request.r(i1633[i + 0], i1633[i + 1], 1, i1632, '')
  }
  i1630.m_fallbackFontAssets = i1632
  i1630.m_matchMaterialPreset = !!i1631[22]
  request.r(i1631[23], i1631[24], 0, i1630, 'm_defaultSpriteAsset')
  i1630.m_defaultSpriteAssetPath = i1631[25]
  i1630.m_enableEmojiSupport = !!i1631[26]
  i1630.m_MissingCharacterSpriteUnicode = i1631[27]
  i1630.m_defaultColorGradientPresetsPath = i1631[28]
  request.r(i1631[29], i1631[30], 0, i1630, 'm_defaultStyleSheet')
  i1630.m_StyleSheetsResourcePath = i1631[31]
  request.r(i1631[32], i1631[33], 0, i1630, 'm_leadingCharacters')
  request.r(i1631[34], i1631[35], 0, i1630, 'm_followingCharacters')
  i1630.m_UseModernHangulLineBreakingRules = !!i1631[36]
  return i1630
}

Deserializers["TMPro.TMP_SpriteAsset"] = function (request, data, root) {
  var i1634 = root || request.c( 'TMPro.TMP_SpriteAsset' )
  var i1635 = data
  i1634.hashCode = i1635[0]
  request.r(i1635[1], i1635[2], 0, i1634, 'material')
  i1634.materialHashCode = i1635[3]
  request.r(i1635[4], i1635[5], 0, i1634, 'spriteSheet')
  var i1637 = i1635[6]
  var i1636 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Sprite')))
  for(var i = 0; i < i1637.length; i += 1) {
    i1636.add(request.d('TMPro.TMP_Sprite', i1637[i + 0]));
  }
  i1634.spriteInfoList = i1636
  var i1639 = i1635[7]
  var i1638 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteAsset')))
  for(var i = 0; i < i1639.length; i += 2) {
  request.r(i1639[i + 0], i1639[i + 1], 1, i1638, '')
  }
  i1634.fallbackSpriteAssets = i1638
  i1634.m_Version = i1635[8]
  i1634.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i1635[9], i1634.m_FaceInfo)
  var i1641 = i1635[10]
  var i1640 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteCharacter')))
  for(var i = 0; i < i1641.length; i += 1) {
    i1640.add(request.d('TMPro.TMP_SpriteCharacter', i1641[i + 0]));
  }
  i1634.m_SpriteCharacterTable = i1640
  var i1643 = i1635[11]
  var i1642 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteGlyph')))
  for(var i = 0; i < i1643.length; i += 1) {
    i1642.add(request.d('TMPro.TMP_SpriteGlyph', i1643[i + 0]));
  }
  i1634.m_SpriteGlyphTable = i1642
  return i1634
}

Deserializers["TMPro.TMP_Sprite"] = function (request, data, root) {
  var i1646 = root || request.c( 'TMPro.TMP_Sprite' )
  var i1647 = data
  i1646.name = i1647[0]
  i1646.hashCode = i1647[1]
  i1646.unicode = i1647[2]
  i1646.pivot = new pc.Vec2( i1647[3], i1647[4] )
  request.r(i1647[5], i1647[6], 0, i1646, 'sprite')
  i1646.id = i1647[7]
  i1646.x = i1647[8]
  i1646.y = i1647[9]
  i1646.width = i1647[10]
  i1646.height = i1647[11]
  i1646.xOffset = i1647[12]
  i1646.yOffset = i1647[13]
  i1646.xAdvance = i1647[14]
  i1646.scale = i1647[15]
  return i1646
}

Deserializers["TMPro.TMP_SpriteCharacter"] = function (request, data, root) {
  var i1652 = root || request.c( 'TMPro.TMP_SpriteCharacter' )
  var i1653 = data
  i1652.m_Name = i1653[0]
  i1652.m_HashCode = i1653[1]
  i1652.m_ElementType = i1653[2]
  i1652.m_Unicode = i1653[3]
  i1652.m_GlyphIndex = i1653[4]
  i1652.m_Scale = i1653[5]
  return i1652
}

Deserializers["TMPro.TMP_SpriteGlyph"] = function (request, data, root) {
  var i1656 = root || request.c( 'TMPro.TMP_SpriteGlyph' )
  var i1657 = data
  request.r(i1657[0], i1657[1], 0, i1656, 'sprite')
  i1656.m_Index = i1657[2]
  i1656.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i1657[3], i1656.m_Metrics)
  i1656.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i1657[4], i1656.m_GlyphRect)
  i1656.m_Scale = i1657[5]
  i1656.m_AtlasIndex = i1657[6]
  i1656.m_ClassDefinitionType = i1657[7]
  return i1656
}

Deserializers["TMPro.TMP_StyleSheet"] = function (request, data, root) {
  var i1658 = root || request.c( 'TMPro.TMP_StyleSheet' )
  var i1659 = data
  var i1661 = i1659[0]
  var i1660 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Style')))
  for(var i = 0; i < i1661.length; i += 1) {
    i1660.add(request.d('TMPro.TMP_Style', i1661[i + 0]));
  }
  i1658.m_StyleList = i1660
  return i1658
}

Deserializers["TMPro.TMP_Style"] = function (request, data, root) {
  var i1664 = root || request.c( 'TMPro.TMP_Style' )
  var i1665 = data
  i1664.m_Name = i1665[0]
  i1664.m_HashCode = i1665[1]
  i1664.m_OpeningDefinition = i1665[2]
  i1664.m_ClosingDefinition = i1665[3]
  i1664.m_OpeningTagArray = i1665[4]
  i1664.m_ClosingTagArray = i1665[5]
  i1664.m_OpeningTagUnicodeArray = i1665[6]
  i1664.m_ClosingTagUnicodeArray = i1665[7]
  return i1664
}

Deserializers["DailyLogInSO"] = function (request, data, root) {
  var i1666 = root || request.c( 'DailyLogInSO' )
  var i1667 = data
  var i1669 = i1667[0]
  var i1668 = new (System.Collections.Generic.List$1(Bridge.ns('DayReward')))
  for(var i = 0; i < i1669.length; i += 1) {
    i1668.add(request.d('DayReward', i1669[i + 0]));
  }
  i1666.DayRewards = i1668
  return i1666
}

Deserializers["DayReward"] = function (request, data, root) {
  var i1672 = root || request.c( 'DayReward' )
  var i1673 = data
  i1672.day = i1673[0]
  var i1675 = i1673[1]
  var i1674 = new (System.Collections.Generic.List$1(Bridge.ns('SingleReward')))
  for(var i = 0; i < i1675.length; i += 1) {
    i1674.add(request.d('SingleReward', i1675[i + 0]));
  }
  i1672.SingleRewards = i1674
  return i1672
}

Deserializers["SingleReward"] = function (request, data, root) {
  var i1678 = root || request.c( 'SingleReward' )
  var i1679 = data
  i1678.rewardType = i1679[0]
  request.r(i1679[1], i1679[2], 0, i1678, 'imgReward')
  i1678.amount = i1679[3]
  i1678.textAmountPos = new pc.Vec2( i1679[4], i1679[5] )
  return i1678
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i1680 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i1681 = data
  var i1683 = i1681[0]
  var i1682 = []
  for(var i = 0; i < i1683.length; i += 1) {
    i1682.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i1683[i + 0]) );
  }
  i1680.files = i1682
  i1680.componentToPrefabIds = i1681[1]
  return i1680
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i1686 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i1687 = data
  i1686.path = i1687[0]
  request.r(i1687[1], i1687[2], 0, i1686, 'unityObject')
  return i1686
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i1688 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i1689 = data
  var i1691 = i1689[0]
  var i1690 = []
  for(var i = 0; i < i1691.length; i += 1) {
    i1690.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i1691[i + 0]) );
  }
  i1688.scriptsExecutionOrder = i1690
  var i1693 = i1689[1]
  var i1692 = []
  for(var i = 0; i < i1693.length; i += 1) {
    i1692.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i1693[i + 0]) );
  }
  i1688.sortingLayers = i1692
  var i1695 = i1689[2]
  var i1694 = []
  for(var i = 0; i < i1695.length; i += 1) {
    i1694.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i1695[i + 0]) );
  }
  i1688.cullingLayers = i1694
  i1688.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i1689[3], i1688.timeSettings)
  i1688.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i1689[4], i1688.physicsSettings)
  i1688.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i1689[5], i1688.physics2DSettings)
  i1688.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1689[6], i1688.qualitySettings)
  i1688.enableRealtimeShadows = !!i1689[7]
  i1688.enableAutoInstancing = !!i1689[8]
  i1688.enableDynamicBatching = !!i1689[9]
  i1688.lightmapEncodingQuality = i1689[10]
  i1688.desiredColorSpace = i1689[11]
  var i1697 = i1689[12]
  var i1696 = []
  for(var i = 0; i < i1697.length; i += 1) {
    i1696.push( i1697[i + 0] );
  }
  i1688.allTags = i1696
  return i1688
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i1700 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i1701 = data
  i1700.name = i1701[0]
  i1700.value = i1701[1]
  return i1700
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i1704 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i1705 = data
  i1704.id = i1705[0]
  i1704.name = i1705[1]
  i1704.value = i1705[2]
  return i1704
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i1708 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i1709 = data
  i1708.id = i1709[0]
  i1708.name = i1709[1]
  return i1708
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i1710 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i1711 = data
  i1710.fixedDeltaTime = i1711[0]
  i1710.maximumDeltaTime = i1711[1]
  i1710.timeScale = i1711[2]
  i1710.maximumParticleTimestep = i1711[3]
  return i1710
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i1712 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i1713 = data
  i1712.gravity = new pc.Vec3( i1713[0], i1713[1], i1713[2] )
  i1712.defaultSolverIterations = i1713[3]
  i1712.bounceThreshold = i1713[4]
  i1712.autoSyncTransforms = !!i1713[5]
  i1712.autoSimulation = !!i1713[6]
  var i1715 = i1713[7]
  var i1714 = []
  for(var i = 0; i < i1715.length; i += 1) {
    i1714.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i1715[i + 0]) );
  }
  i1712.collisionMatrix = i1714
  return i1712
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i1718 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i1719 = data
  i1718.enabled = !!i1719[0]
  i1718.layerId = i1719[1]
  i1718.otherLayerId = i1719[2]
  return i1718
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i1720 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i1721 = data
  request.r(i1721[0], i1721[1], 0, i1720, 'material')
  i1720.gravity = new pc.Vec2( i1721[2], i1721[3] )
  i1720.positionIterations = i1721[4]
  i1720.velocityIterations = i1721[5]
  i1720.velocityThreshold = i1721[6]
  i1720.maxLinearCorrection = i1721[7]
  i1720.maxAngularCorrection = i1721[8]
  i1720.maxTranslationSpeed = i1721[9]
  i1720.maxRotationSpeed = i1721[10]
  i1720.baumgarteScale = i1721[11]
  i1720.baumgarteTOIScale = i1721[12]
  i1720.timeToSleep = i1721[13]
  i1720.linearSleepTolerance = i1721[14]
  i1720.angularSleepTolerance = i1721[15]
  i1720.defaultContactOffset = i1721[16]
  i1720.autoSimulation = !!i1721[17]
  i1720.queriesHitTriggers = !!i1721[18]
  i1720.queriesStartInColliders = !!i1721[19]
  i1720.callbacksOnDisable = !!i1721[20]
  i1720.reuseCollisionCallbacks = !!i1721[21]
  i1720.autoSyncTransforms = !!i1721[22]
  var i1723 = i1721[23]
  var i1722 = []
  for(var i = 0; i < i1723.length; i += 1) {
    i1722.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i1723[i + 0]) );
  }
  i1720.collisionMatrix = i1722
  return i1720
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i1726 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i1727 = data
  i1726.enabled = !!i1727[0]
  i1726.layerId = i1727[1]
  i1726.otherLayerId = i1727[2]
  return i1726
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i1728 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i1729 = data
  var i1731 = i1729[0]
  var i1730 = []
  for(var i = 0; i < i1731.length; i += 1) {
    i1730.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1731[i + 0]) );
  }
  i1728.qualityLevels = i1730
  var i1733 = i1729[1]
  var i1732 = []
  for(var i = 0; i < i1733.length; i += 1) {
    i1732.push( i1733[i + 0] );
  }
  i1728.names = i1732
  i1728.shadows = i1729[2]
  i1728.anisotropicFiltering = i1729[3]
  i1728.antiAliasing = i1729[4]
  i1728.lodBias = i1729[5]
  i1728.shadowCascades = i1729[6]
  i1728.shadowDistance = i1729[7]
  i1728.shadowmaskMode = i1729[8]
  i1728.shadowProjection = i1729[9]
  i1728.shadowResolution = i1729[10]
  i1728.softParticles = !!i1729[11]
  i1728.softVegetation = !!i1729[12]
  i1728.activeColorSpace = i1729[13]
  i1728.desiredColorSpace = i1729[14]
  i1728.masterTextureLimit = i1729[15]
  i1728.maxQueuedFrames = i1729[16]
  i1728.particleRaycastBudget = i1729[17]
  i1728.pixelLightCount = i1729[18]
  i1728.realtimeReflectionProbes = !!i1729[19]
  i1728.shadowCascade2Split = i1729[20]
  i1728.shadowCascade4Split = new pc.Vec3( i1729[21], i1729[22], i1729[23] )
  i1728.streamingMipmapsActive = !!i1729[24]
  i1728.vSyncCount = i1729[25]
  i1728.asyncUploadBufferSize = i1729[26]
  i1728.asyncUploadTimeSlice = i1729[27]
  i1728.billboardsFaceCameraPosition = !!i1729[28]
  i1728.shadowNearPlaneOffset = i1729[29]
  i1728.streamingMipmapsMemoryBudget = i1729[30]
  i1728.maximumLODLevel = i1729[31]
  i1728.streamingMipmapsAddAllCameras = !!i1729[32]
  i1728.streamingMipmapsMaxLevelReduction = i1729[33]
  i1728.streamingMipmapsRenderersPerFrame = i1729[34]
  i1728.resolutionScalingFixedDPIFactor = i1729[35]
  i1728.streamingMipmapsMaxFileIORequests = i1729[36]
  i1728.currentQualityLevel = i1729[37]
  return i1728
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame"] = function (request, data, root) {
  var i1738 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame' )
  var i1739 = data
  i1738.weight = i1739[0]
  i1738.vertices = i1739[1]
  i1738.normals = i1739[2]
  i1738.tangents = i1739[3]
  return i1738
}

Deserializers["System.DateTime"] = function (request, data, root) {
  var i1740 = root || request.c( 'System.DateTime' )
  var i1741 = data
  return i1740
}

Deserializers["TMPro.GlyphValueRecord_Legacy"] = function (request, data, root) {
  var i1742 = root || request.c( 'TMPro.GlyphValueRecord_Legacy' )
  var i1743 = data
  i1742.xPlacement = i1743[0]
  i1742.yPlacement = i1743[1]
  i1742.xAdvance = i1743[2]
  i1742.yAdvance = i1743[3]
  return i1742
}

Deserializers["TMPro.TMP_GlyphAdjustmentRecord"] = function (request, data, root) {
  var i1744 = root || request.c( 'TMPro.TMP_GlyphAdjustmentRecord' )
  var i1745 = data
  i1744.m_GlyphIndex = i1745[0]
  i1744.m_GlyphValueRecord = request.d('TMPro.TMP_GlyphValueRecord', i1745[1], i1744.m_GlyphValueRecord)
  return i1744
}

Deserializers["TMPro.TMP_GlyphValueRecord"] = function (request, data, root) {
  var i1746 = root || request.c( 'TMPro.TMP_GlyphValueRecord' )
  var i1747 = data
  i1746.m_XPlacement = i1747[0]
  i1746.m_YPlacement = i1747[1]
  i1746.m_XAdvance = i1747[2]
  i1746.m_YAdvance = i1747[3]
  return i1746
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Components.Transform":{"position":0,"scale":3,"rotation":6},"Luna.Unity.DTO.UnityEngine.Components.ParticleSystem":{"main":0,"colorBySpeed":1,"colorOverLifetime":2,"emission":3,"rotationBySpeed":4,"rotationOverLifetime":5,"shape":6,"sizeBySpeed":7,"sizeOverLifetime":8,"textureSheetAnimation":9,"velocityOverLifetime":10,"noise":11,"inheritVelocity":12,"forceOverLifetime":13,"limitVelocityOverLifetime":14,"useAutoRandomSeed":15,"randomSeed":16},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule":{"duration":0,"loop":1,"prewarm":2,"startDelay":3,"startLifetime":4,"startSpeed":5,"startSize3D":6,"startSizeX":7,"startSizeY":8,"startSizeZ":9,"startRotation3D":10,"startRotationX":11,"startRotationY":12,"startRotationZ":13,"startColor":14,"gravityModifier":15,"simulationSpace":16,"customSimulationSpace":17,"simulationSpeed":19,"useUnscaledTime":20,"scalingMode":21,"playOnAwake":22,"maxParticles":23,"emitterVelocityMode":24,"stopAction":25},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve":{"mode":0,"curveMin":1,"curveMax":2,"curveMultiplier":3,"constantMin":4,"constantMax":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient":{"mode":0,"gradientMin":1,"gradientMax":2,"colorMin":3,"colorMax":7},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient":{"mode":0,"colorKeys":1,"alphaKeys":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule":{"enabled":0,"color":1,"range":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey":{"color":0,"time":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey":{"alpha":0,"time":1},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule":{"enabled":0,"color":1},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule":{"enabled":0,"rateOverTime":1,"rateOverDistance":2,"bursts":3},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst":{"count":0,"cycleCount":1,"minCount":2,"maxCount":3,"repeatInterval":4,"time":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4,"range":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule":{"enabled":0,"shapeType":1,"randomDirectionAmount":2,"sphericalDirectionAmount":3,"randomPositionAmount":4,"alignToDirection":5,"radius":6,"radiusMode":7,"radiusSpread":8,"radiusSpeed":9,"radiusThickness":10,"angle":11,"length":12,"boxThickness":13,"meshShapeType":16,"mesh":17,"meshRenderer":19,"skinnedMeshRenderer":21,"useMeshMaterialIndex":23,"meshMaterialIndex":24,"useMeshColors":25,"normalOffset":26,"arc":27,"arcMode":28,"arcSpread":29,"arcSpeed":30,"donutRadius":31,"position":32,"rotation":35,"scale":38},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4,"range":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule":{"enabled":0,"mode":1,"animation":2,"numTilesX":3,"numTilesY":4,"useRandomRow":5,"frameOverTime":6,"startFrame":7,"cycleCount":8,"rowIndex":9,"flipU":10,"flipV":11,"spriteCount":12,"sprites":13},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"radial":4,"speedModifier":5,"space":6,"orbitalX":7,"orbitalY":8,"orbitalZ":9,"orbitalOffsetX":10,"orbitalOffsetY":11,"orbitalOffsetZ":12},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule":{"enabled":0,"separateAxes":1,"strengthX":2,"strengthY":3,"strengthZ":4,"frequency":5,"damping":6,"octaveCount":7,"octaveMultiplier":8,"octaveScale":9,"quality":10,"scrollSpeed":11,"scrollSpeedMultiplier":12,"remapEnabled":13,"remapX":14,"remapY":15,"remapZ":16,"positionAmount":17,"rotationAmount":18,"sizeAmount":19},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule":{"enabled":0,"mode":1,"curve":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"space":4,"randomized":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule":{"enabled":0,"limit":1,"limitX":2,"limitY":3,"limitZ":4,"dampen":5,"separateAxes":6,"space":7,"drag":8,"multiplyDragByParticleSize":9,"multiplyDragByParticleVelocity":10},"Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer":{"enabled":0,"sharedMaterial":1,"sharedMaterials":3,"receiveShadows":4,"shadowCastingMode":5,"sortingLayerID":6,"sortingOrder":7,"lightmapIndex":8,"lightmapSceneIndex":9,"lightmapScaleOffset":10,"lightProbeUsage":14,"reflectionProbeUsage":15,"mesh":16,"meshCount":18,"activeVertexStreamsCount":19,"alignment":20,"renderMode":21,"sortMode":22,"lengthScale":23,"velocityScale":24,"cameraVelocityScale":25,"normalDirection":26,"sortingFudge":27,"minParticleSize":28,"maxParticleSize":29,"pivot":30,"trailMaterial":33},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Assets.Mesh":{"name":0,"halfPrecision":1,"useUInt32IndexFormat":2,"vertexCount":3,"aabb":4,"streams":5,"vertices":6,"subMeshes":7,"bindposes":8,"blendShapes":9},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh":{"triangles":0},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape":{"name":0,"frames":1},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"enabled":0,"planeDistance":1,"referencePixelsPerUnit":2,"isFallbackOverlay":3,"renderMode":4,"renderOrder":5,"sortingLayerName":6,"sortingOrder":7,"scaleFactor":8,"worldCamera":9,"overrideSorting":11,"pixelPerfect":12,"targetDisplay":13,"overridePixelPerfect":14},"Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer":{"enabled":0,"sharedMaterial":1,"sharedMaterials":3,"receiveShadows":4,"shadowCastingMode":5,"sortingLayerID":6,"sortingOrder":7,"lightmapIndex":8,"lightmapSceneIndex":9,"lightmapScaleOffset":10,"lightProbeUsage":14,"reflectionProbeUsage":15,"color":16,"sprite":20,"flipX":22,"flipY":23,"drawMode":24,"size":25,"tileMode":27,"adaptiveModeThreshold":28,"maskInteraction":29,"spriteSortPoint":30},"Luna.Unity.DTO.UnityEngine.Components.BoxCollider2D":{"usedByComposite":0,"autoTiling":1,"size":2,"edgeRadius":4,"enabled":5,"isTrigger":6,"usedByEffector":7,"density":8,"offset":9,"material":11},"Luna.Unity.DTO.UnityEngine.Components.Animator":{"animatorController":0,"avatar":2,"updateMode":4,"hasTransformHierarchy":5,"applyRootMotion":6,"humanBones":7,"enabled":8},"Luna.Unity.DTO.UnityEngine.Components.BoxCollider":{"center":0,"size":3,"enabled":6,"isTrigger":7,"material":8},"Luna.Unity.DTO.UnityEngine.Components.Rigidbody2D":{"bodyType":0,"material":1,"simulated":3,"useAutoMass":4,"mass":5,"drag":6,"angularDrag":7,"gravityScale":8,"collisionDetectionMode":9,"sleepMode":10,"constraints":11},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Components.Light":{"enabled":0,"type":1,"color":2,"cullingMask":6,"intensity":7,"range":8,"spotAngle":9,"shadows":10,"shadowNormalBias":11,"shadowBias":12,"shadowStrength":13,"shadowResolution":14,"lightmapBakeType":15,"renderMode":16,"cookie":17,"cookieSize":19},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"enabled":0,"aspect":1,"orthographic":2,"orthographicSize":3,"backgroundColor":4,"nearClipPlane":8,"farClipPlane":9,"fieldOfView":10,"depth":11,"clearFlags":12,"cullingMask":13,"rect":14,"targetTexture":15,"usePhysicalProperties":17,"focalLength":18,"sensorSize":19,"lensShift":21,"gateFit":23,"commandBufferCount":24,"cameraType":25},"Luna.Unity.DTO.UnityEngine.Components.CanvasGroup":{"m_Alpha":0,"m_Interactable":1,"m_BlocksRaycasts":2,"m_IgnoreParentGroups":3,"enabled":4},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.MeshFilter":{"sharedMesh":0},"Luna.Unity.DTO.UnityEngine.Components.MeshRenderer":{"additionalVertexStreams":0,"enabled":2,"sharedMaterial":3,"sharedMaterials":5,"receiveShadows":6,"shadowCastingMode":7,"sortingLayerID":8,"sortingOrder":9,"lightmapIndex":10,"lightmapSceneIndex":11,"lightmapScaleOffset":12,"lightProbeUsage":16,"reflectionProbeUsage":17},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"referenceAmbientProbe":36,"useReferenceAmbientProbe":37,"customReflection":38,"defaultReflection":40,"defaultReflectionMode":42,"defaultReflectionResolution":43,"sunLightObjectId":44,"pixelLightCount":45,"defaultReflectionHDR":46,"hasLightDataAsset":47,"hasManualGenerate":48},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"isCreatedByShaderGraph":10,"compiled":11},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip":{"name":0,"wrapMode":1,"isLooping":2,"length":3,"curves":4,"events":5,"halfPrecision":6,"_frameRate":7,"localBounds":8,"hasMuscleCurves":9,"clipMuscleConstant":10,"clipBindingConstant":11},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve":{"path":0,"hash":1,"componentType":2,"property":3,"keys":4,"objectReferenceKeys":5},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey":{"time":0,"value":1},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent":{"functionName":0,"floatParameter":1,"intParameter":2,"stringParameter":3,"objectReferenceParameter":4,"time":6},"Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds":{"center":0,"extends":3},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant":{"genericBindings":0,"pptrCurveMapping":1},"Luna.Unity.DTO.UnityEngine.Assets.Font":{"name":0,"ascent":1,"originalLineHeight":2,"fontSize":3,"characterInfo":4,"texture":5,"originalFontSize":7},"Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo":{"index":0,"advance":1,"bearing":2,"glyphWidth":3,"glyphHeight":4,"minX":5,"maxX":6,"minY":7,"maxY":8,"uvBottomLeftX":9,"uvBottomLeftY":10,"uvBottomRightX":11,"uvBottomRightY":12,"uvTopLeftX":13,"uvTopLeftY":14,"uvTopRightX":15,"uvTopRightY":16},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController":{"name":0,"layers":1,"parameters":2,"animationClips":3,"avatarUnsupported":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer":{"name":0,"defaultWeight":1,"blendingMode":2,"avatarMask":3,"syncedLayerIndex":4,"syncedLayerAffectsTiming":5,"syncedLayers":6,"stateMachine":7},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine":{"id":0,"name":1,"path":2,"states":3,"machines":4,"entryStateTransitions":5,"exitStateTransitions":6,"anyStateTransitions":7,"defaultStateId":8},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState":{"id":0,"name":1,"cycleOffset":2,"cycleOffsetParameter":3,"cycleOffsetParameterActive":4,"mirror":5,"mirrorParameter":6,"mirrorParameterActive":7,"motionId":8,"nameHash":9,"fullPathHash":10,"speed":11,"speedParameter":12,"speedParameterActive":13,"tag":14,"tagHash":15,"writeDefaultValues":16,"behaviours":17,"transitions":18},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition":{"fullPath":0,"canTransitionToSelf":1,"duration":2,"exitTime":3,"hasExitTime":4,"hasFixedDuration":5,"interruptionSource":6,"offset":7,"orderedInterruption":8,"destinationStateId":9,"isExit":10,"mute":11,"solo":12,"conditions":13},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition":{"destinationStateId":0,"isExit":1,"mute":2,"solo":3,"conditions":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition":{"mode":0,"parameter":1,"threshold":2},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter":{"defaultBool":0,"defaultFloat":1,"defaultInt":2,"name":3,"nameHash":4,"type":5},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableDynamicBatching":9,"lightmapEncodingQuality":10,"desiredColorSpace":11,"allTags":12},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame":{"weight":0,"vertices":1,"normals":2,"tangents":3}}

Deserializers.requiredComponents = {"84":[85],"86":[85],"87":[85],"88":[85],"89":[85],"90":[85],"91":[92],"93":[46],"94":[95],"96":[95],"97":[95],"98":[95],"99":[95],"100":[95],"101":[95],"102":[36],"103":[36],"104":[36],"105":[36],"106":[36],"107":[36],"108":[36],"109":[36],"110":[36],"111":[36],"112":[36],"113":[36],"114":[36],"115":[46],"116":[70],"117":[118],"119":[118],"18":[7],"19":[12],"120":[12],"121":[12],"122":[12],"123":[12],"124":[12],"125":[12],"126":[12],"127":[12],"128":[12],"129":[12,128],"130":[12],"131":[12],"132":[46],"133":[7],"134":[135],"136":[137],"138":[46],"139":[140],"141":[7],"142":[14,7],"71":[70],"143":[14,7],"144":[32,70],"145":[70],"146":[70,69],"147":[95],"148":[36],"149":[140],"150":[151],"152":[7,14],"153":[7],"154":[70,7],"39":[7,14],"155":[7],"156":[14,7],"157":[70],"158":[14,7],"159":[7],"160":[161],"162":[145],"163":[70,69],"164":[143],"165":[145],"166":[167],"168":[145],"169":[145],"170":[151],"171":[151],"172":[145],"173":[135],"174":[25],"175":[7],"176":[7],"24":[18],"15":[14,7],"177":[7],"50":[18],"178":[7],"179":[7],"22":[7],"180":[7],"181":[7],"182":[7],"183":[7],"184":[7],"185":[7],"49":[14,7],"186":[7],"187":[7],"188":[7],"9":[7],"12":[14,7],"189":[7],"190":[61],"191":[61],"62":[61],"192":[61],"193":[46],"194":[46],"195":[135]}

Deserializers.types = ["UnityEngine.Transform","UnityEngine.ParticleSystem","UnityEngine.ParticleSystemRenderer","UnityEngine.Material","UnityEngine.Mesh","UnityEngine.Shader","UnityEngine.Texture2D","UnityEngine.RectTransform","UnityEngine.EventSystems.UIBehaviour","UnityEngine.UI.Slider","UnityEngine.MonoBehaviour","ComboVfx","UnityEngine.UI.Text","UnityEngine.GameObject","UnityEngine.CanvasRenderer","UnityEngine.UI.Image","UnityEngine.Sprite","UnityEngine.Font","UnityEngine.Canvas","BetterOutline","Shipper","ItemOrder","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.Button","UnityEngine.UI.GraphicRaycaster","UnityEngine.SpriteRenderer","Grill","Plate","Skewer","LockOfGrillOB","SmokeGrill","UnityEngine.BoxCollider2D","UnityEngine.Animator","UnityEditor.Animations.AnimatorController","UnityEngine.BoxCollider","GrillMouseEvent","UnityEngine.Rigidbody2D","SkewerMouseEvent","PlateCompleted","TMPro.TextMeshProUGUI","TMPro.TMP_FontAsset","UnityEngine.AudioSource","UnityEngine.AudioClip","EpicToonFX.ETFXLightFade","UnityEngine.Light","Popup.PopupSystem","UnityEngine.Camera","PopupDarkEffect","Popup.BlockingImage","UnityEngine.UI.RawImage","UnityEngine.UI.CanvasScaler","UnityEngine.CanvasGroup","PopupLiteMessage","UnityEngine.UI.Shadow","PopupBlurEffect","PopupSample1","PopupSample2","RestUI","AudioManager","AudioClipTable","UnityEngine.AudioListener","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","PlayerDataPreview","UIManager","PlayScreen","PopUp","SafeArea","LevelCtr","UnityEngine.MeshFilter","UnityEngine.MeshRenderer","Spine.Unity.SkeletonAnimation","Tutorial","CoinManager","LevelDataCtrl","GameManager","Spine.Unity.SkeletonDataAsset","Spine.Unity.SpineAtlasAsset","UnityEngine.TextAsset","DG.Tweening.Core.DOTweenSettings","TMPro.TMP_Settings","TMPro.TMP_SpriteAsset","TMPro.TMP_StyleSheet","DailyLogInSO","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.SkinnedMeshRenderer","UnityEngine.FlareLayer","UnityEngine.ConstantForce","UnityEngine.Rigidbody","UnityEngine.Joint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.FixedJoint","UnityEngine.CharacterJoint","UnityEngine.ConfigurableJoint","UnityEngine.CompositeCollider2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.HingeJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","Bevel","CharacterSpacing","CurveEffect","DepthEffect","InnerBevel","InnerOutline","OverlayTexture","GradientColor","LimitVisibleCharacters","Typewriter","SkewEffect","SoftShadow","CameraEffectApplier","UnityEngine.Rendering.UI.UIFoldout","Unity.VisualScripting.ScriptMachine","Unity.VisualScripting.Variables","UnityEngine.U2D.SpriteShapeController","UnityEngine.U2D.SpriteShapeRenderer","UnityEngine.U2D.PixelPerfectCamera","Spine.Unity.EditorSkeletonPlayer","Spine.Unity.ISkeletonAnimation","Spine.Unity.BoneFollowerGraphic","Spine.Unity.SkeletonSubmeshGraphic","Spine.Unity.SkeletonGraphic","Spine.Unity.SkeletonMecanim","Spine.Unity.SkeletonRenderer","Spine.Unity.SkeletonPartsRenderer","Spine.Unity.FollowLocationRigidbody","Spine.Unity.FollowLocationRigidbody2D","Spine.Unity.SkeletonUtility","Spine.Unity.SkeletonUtilityConstraint","Spine.Unity.SkeletonUtilityBone","Coffee.UIExtensions.UIParticle","TMPro.TextContainer","TMPro.TextMeshPro","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","Spine.Unity.Examples.BasicPlatformerController","UnityEngine.CharacterController","Spine.Unity.Examples.SkeletonGhost","Spine.Unity.Examples.RenderExistingMesh","Spine.Unity.Examples.SkeletonGraphicRenderTexture","Spine.Unity.Examples.SkeletonRenderTexture","Spine.Unity.Examples.SkeletonRenderTextureFadeout","Spine.Unity.Examples.SkeletonRenderTextureBase","Spine.Unity.Examples.SkeletonRagdoll","Spine.Unity.Examples.SkeletonRagdoll2D","Spine.Unity.Examples.SkeletonUtilityEyeConstraint","Spine.Unity.Examples.SkeletonUtilityGroundConstraint","Spine.Unity.Examples.SpineGauge","Unity.VisualScripting.SceneVariables","UnityEngine.U2D.Animation.SpriteSkin","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.Mask","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RectMask2D","UnityEngine.UI.Scrollbar","UnityEngine.UI.ScrollRect","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster","Unity.VisualScripting.StateMachine"]

Deserializers.unityVersion = "2022.3.62f1";

Deserializers.productName = "Skewer Shuffle";

Deserializers.lunaInitializationTime = "08/15/2025 03:14:52";

Deserializers.lunaDaysRunning = "13.0";

Deserializers.lunaVersion = "6.3.0";

Deserializers.lunaSHA = "7c1090235e749b60367a931fd9d8e53ca14842b9";

Deserializers.creativeName = "250828_LamDX_BBQGrill_8d25";

Deserializers.lunaAppID = "31635";

Deserializers.projectId = "9fd9c6f453db0854f930de01c72b834f";

Deserializers.packagesInfo = "com.unity.shadergraph: 16.0.5\ncom.unity.textmeshpro: 3.0.9\ncom.unity.timeline: 1.8.6\ncom.unity.ugui: 2.0.0";

Deserializers.externalJsLibraries = "";

Deserializers.androidLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.androidLink?window.$environment.packageConfig.androidLink:'Empty';

Deserializers.iosLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.iosLink?window.$environment.packageConfig.iosLink:'Empty';

Deserializers.base64Enabled = "False";

Deserializers.minifyEnabled = "True";

Deserializers.isForceUncompressed = "False";

Deserializers.isAntiAliasingEnabled = "False";

Deserializers.isRuntimeAnalysisEnabledForCode = "True";

Deserializers.runtimeAnalysisExcludedClassesCount = "1928";

Deserializers.runtimeAnalysisExcludedMethodsCount = "5885";

Deserializers.runtimeAnalysisExcludedModules = "";

Deserializers.isRuntimeAnalysisEnabledForShaders = "True";

Deserializers.isRealtimeShadowsEnabled = "False";

Deserializers.isReferenceAmbientProbeBaked = "False";

Deserializers.isLunaCompilerV2Used = "False";

Deserializers.companyName = "BBOLD GAMES";

Deserializers.buildPlatform = "StandaloneWindows64";

Deserializers.applicationIdentifier = "com.DefaultCompany.com.unity.template.mobile2D";

Deserializers.disableAntiAliasing = true;

Deserializers.graphicsConstraint = 28;

Deserializers.linearColorSpace = false;

Deserializers.buildID = "b2c7e82e-4899-4e7f-bfc1-9c5545be1929";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEngine","Rendering","DebugUpdater","RuntimeInit"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","AdaptivePerformance","AdaptivePerformanceInitializer","Initialize"],["Coffee","UIParticleInternal","UIExtraCallbacks","InitializeOnLoad"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["UnityEngine","AdaptivePerformance","AdaptivePerformanceGeneralSettings","AttemptInitializeAdaptivePerformanceOnLoad"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[["UnityEngine","AdaptivePerformance","AdaptivePerformanceGeneralSettings","AttemptStartAdaptivePerformanceOnBeforeSplashScreen"],["UnityEngine","Experimental","Rendering","XRSystem","XRSystemInit"]],[["Coffee","UIParticleInternal","MaterialRepository","Clear"],["Coffee","UIParticleInternal","FrameCache","Clear"],["Spine","Unity","AttachmentTools","AtlasUtilities","Init"],["UnityEditor","AdaptivePerformance","Simulator","Editor","SimulatorAdaptivePerformanceSubsystem","RegisterDescriptor"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

