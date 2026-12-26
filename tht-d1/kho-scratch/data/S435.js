makeLesson("S435", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Nắng",
        -160
      ],
      [
        "set",
        "Bóng",
        80
      ],
      [
        "set",
        "Ngắn",
        80
      ],
      [
        "set",
        "Lúc",
        8
      ],
      [
        "set",
        "Kéo",
        0
      ],
      [
        "set",
        "Độ cao",
        50
      ],
      [
        "go",
        -160,
        50
      ],
      [
        "loop",
        [
          [
            "if",
            [
              "pressed"
            ],
            [
              [
                "if",
                [
                  "<",
                  [
                    "distance",
                    "_mouse_"
                  ],
                  40
                ],
                [
                  [
                    "set",
                    "Kéo",
                    1
                  ]
                ]
              ],
              [
                "if",
                [
                  "=",
                  [
                    "var",
                    "Kéo"
                  ],
                  1
                ],
                [
                  [
                    "x",
                    [
                      "mx"
                    ]
                  ],
                  [
                    "set",
                    "Nắng",
                    [
                      "pos"
                    ]
                  ],
                  [
                    "set",
                    "Độ cao",
                    [
                      "-",
                      130,
                      [
                        "/",
                        [
                          "math",
                          "abs",
                          [
                            "var",
                            "Nắng"
                          ]
                        ],
                        2
                      ]
                    ]
                  ],
                  [
                    "go",
                    [
                      "var",
                      "Nắng"
                    ],
                    [
                      "var",
                      "Độ cao"
                    ]
                  ],
                  [
                    "set",
                    "Bóng",
                    [
                      "/",
                      [
                        "math",
                        "abs",
                        [
                          "var",
                          "Nắng"
                        ]
                      ],
                      2
                    ]
                  ],
                  [
                    "if",
                    [
                      "<",
                      [
                        "var",
                        "Bóng"
                      ],
                      [
                        "var",
                        "Ngắn"
                      ]
                    ],
                    [
                      [
                        "set",
                        "Ngắn",
                        [
                          "var",
                          "Bóng"
                        ]
                      ],
                      [
                        "set",
                        "Lúc",
                        [
                          "+",
                          12,
                          [
                            "/",
                            [
                              "var",
                              "Nắng"
                            ],
                            40
                          ]
                        ]
                      ]
                    ]
                  ],
                  [
                    "send",
                    "Vẽ"
                  ]
                ]
              ]
            ]
          ],
          [
            "if",
            [
              "not",
              [
                "pressed"
              ]
            ],
            [
              [
                "set",
                "Kéo",
                0
              ]
            ]
          ]
        ]
      ]
    ],
    [
      3,
      [
        "flag"
      ],
      [
        "send",
        "Vẽ"
      ]
    ],
    [
      3,
      [
        "receive",
        "Vẽ"
      ],
      [
        "up"
      ],
      [
        "clear"
      ],
      [
        "go",
        0,
        -105
      ],
      [
        "width",
        5
      ],
      [
        "down"
      ],
      [
        "go",
        [
          "×",
          -0.5,
          [
            "var",
            "Nắng"
          ]
        ],
        -105
      ],
      [
        "up"
      ],
      [
        "go",
        0,
        -45
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "say",
        [
          "join",
          [
            "join",
            "Ngắn ",
            [
              "var",
              "Ngắn"
            ]
          ],
          [
            "join",
            " lúc ",
            [
              "var",
              "Lúc"
            ]
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Bóng",
    "Ngắn",
    "Lúc",
    "Nắng",
    "Kéo",
    "Độ cao"
  ],
  "lists": {},
  "hiddenVars": [
    "Nắng",
    "Kéo",
    "Độ cao"
  ],
  "bugs": [
    {
      "path": [
        2,
        7
      ],
      "kind": "variable",
      "wrong": [
        "go",
        [
          "×",
          0.5,
          [
            "var",
            "Nắng"
          ]
        ],
        -105
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Nắng": 160,
    "Bóng": 80,
    "Ngắn": 0,
    "Lúc": 12,
    "Độ cao": 50,
    "minY": -105,
    "maxY": -105,
    "maxX": 0,
    "say": "Ngắn 0 lúc 12"
  },
  "hint": "Ngày khác:Thay chiều cao cột và tỉ lệ bóng.",
  "positions": [
    [
      -160,
      50
    ],
    [
      150,
      -100
    ],
    [
      0,
      135
    ],
    [
      0,
      -45
    ]
  ],
  "upright": true,
  "sizes": [
    27,
    30,
    45,
    100
  ],
  "layers": [
    4,
    3,
    2,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Kéo Mặt Trời ngang: x=-160..160. Nắng đi cao dần đến đỉnh x=0 rồi xuống; cột đứng cố định ở x=0. Bóng dưới chân cột vẽ sang bên đối diện với nắng, độ dài bằng |x|/2; lúc nắng thẳng đỉnh bóng dài 0. Bạn nhỏ đọc lúc bóng ngắn nhất đã đi qua.",
    "call": "Chỉ thời điểm bóng ngắn nhất",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -160,
                50
              ],
              [
                -100,
                80
              ],
              [
                -40,
                110
              ],
              [
                0,
                130
              ],
              [
                80,
                90
              ],
              [
                160,
                50
              ]
            ]
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Nắng": 160,
          "Bóng": 80,
          "Ngắn": 0,
          "Lúc": 12,
          "Độ cao": 50,
          "minY": -105,
          "maxY": -105,
          "maxX": 0,
          "say": "Ngắn 0 lúc 12"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -160,
                50
              ],
              [
                -120,
                70
              ],
              [
                -80,
                90
              ]
            ]
          }
        ],
        "expect": {
          "Nắng": -80,
          "Bóng": 40,
          "Ngắn": 40,
          "Lúc": 10,
          "maxX": 40
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -160,
                50
              ],
              [
                -80,
                90
              ],
              [
                0,
                130
              ],
              [
                80,
                90
              ]
            ]
          }
        ],
        "expect": {
          "Nắng": 80,
          "Bóng": 40,
          "Ngắn": 0,
          "Lúc": 12,
          "maxX": 0
        }
      }
    ]
  },
  "printCompact": true,
  "pen": true
});
