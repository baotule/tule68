makeLesson("S420", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Cm",
        0
      ],
      [
        "set",
        "Mét",
        0
      ],
      [
        "set",
        "Lẻ",
        0
      ]
    ],
    [
      2,
      [
        "flag"
      ],
      [
        "go",
        -160,
        -65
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
                  46
                ],
                [
                  [
                    "if",
                    [
                      ">",
                      [
                        "mx"
                      ],
                      -161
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
                        "Cm",
                        [
                          "+",
                          160,
                          [
                            "pos"
                          ]
                        ]
                      ],
                      [
                        "set",
                        "Lẻ",
                        [
                          "mod",
                          [
                            "var",
                            "Cm"
                          ],
                          100
                        ]
                      ],
                      [
                        "set",
                        "Mét",
                        [
                          "/",
                          [
                            "-",
                            [
                              "var",
                              "Cm"
                            ],
                            [
                              "var",
                              "Lẻ"
                            ]
                          ],
                          100
                        ]
                      ]
                    ]
                  ]
                ]
              ]
            ]
          ]
        ]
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
            "var",
            "Mét"
          ],
          " m"
        ]
      ]
    ]
  ],
  "vars": [
    "Cm",
    "Mét",
    "Lẻ"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        1,
        3,
        1,
        0,
        2,
        0,
        2,
        0,
        2,
        2
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Lẻ",
        [
          "mod",
          [
            "var",
            "Cm"
          ],
          10
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Cm": 150,
    "Mét": 1,
    "Lẻ": 50,
    "thirdX": -10,
    "say": "1 m"
  },
  "hint": "Đổi đề:Thử kéo đúng 200 cm.",
  "positions": [
    [
      -145,
      0
    ],
    [
      145,
      85
    ],
    [
      -160,
      -65
    ]
  ],
  "upright": true,
  "sizes": [
    30,
    32,
    72
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Thước bắt đầu tại vạch x=-160 (0 cm). Kéo sang phải dọc hàng y=-65; mỗi bước ngang là 1 cm. Rô-bốt đổi từng 100 cm thành 1 mét, phần còn lại tính bằng cm. Kéo lùi để kiểm lại.",
    "call": "Hiện số mét và xăng-ti-mét lẻ",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -160,
                -65
              ],
              [
                -130,
                -65
              ],
              [
                -100,
                -65
              ],
              [
                -70,
                -65
              ],
              [
                -40,
                -65
              ],
              [
                -10,
                -65
              ]
            ]
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Cm": 150,
          "Mét": 1,
          "Lẻ": 50,
          "thirdX": -10,
          "say": "1 m"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -160,
                -65
              ],
              [
                -125,
                -65
              ],
              [
                -90,
                -65
              ],
              [
                -60,
                -65
              ]
            ]
          }
        ],
        "expect": {
          "Cm": 100,
          "Mét": 1,
          "Lẻ": 0,
          "thirdX": -60
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -160,
                -65
              ],
              [
                -125,
                -65
              ],
              [
                -90,
                -65
              ],
              [
                -55,
                -65
              ],
              [
                -20,
                -65
              ],
              [
                15,
                -65
              ],
              [
                50,
                -65
              ],
              [
                90,
                -65
              ]
            ]
          },
          {
            "drag": [
              [
                90,
                -65
              ],
              [
                50,
                -65
              ],
              [
                10,
                -65
              ],
              [
                -30,
                -65
              ],
              [
                -70,
                -65
              ],
              [
                -105,
                -65
              ],
              [
                -130,
                -65
              ]
            ]
          }
        ],
        "expect": {
          "Cm": 30,
          "Mét": 0,
          "Lẻ": 30,
          "thirdX": -130
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                100,
                -110
              ],
              [
                150,
                -110
              ],
              [
                175,
                -110
              ]
            ]
          }
        ],
        "expect": {
          "Cm": 0,
          "Mét": 0,
          "Lẻ": 0,
          "thirdX": -160
        }
      }
    ]
  }
});
