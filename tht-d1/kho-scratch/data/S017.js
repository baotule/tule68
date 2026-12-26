makeLesson("S017", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Giữ",
        0
      ],
      [
        "go",
        -80,
        20
      ],
      [
        "say",
        "Sân chơi sẵn"
      ],
      [
        "loop",
        [
          [
            "either",
            [
              "pressed"
            ],
            [
              [
                "go",
                [
                  "mx"
                ],
                20
              ],
              [
                "set",
                "Giữ",
                1
              ]
            ],
            [
              [
                "if",
                [
                  "=",
                  [
                    "var",
                    "Giữ"
                  ],
                  1
                ],
                [
                  [
                    "either",
                    [
                      "<",
                      [
                        "pos"
                      ],
                      -70
                    ],
                    [
                      [
                        "say",
                        "Chưa vuốt"
                      ]
                    ],
                    [
                      [
                        "either",
                        [
                          "<",
                          [
                            "pos"
                          ],
                          60
                        ],
                        [
                          [
                            "say",
                            "Dừng non"
                          ]
                        ],
                        [
                          [
                            "send",
                            "Bắt"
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
      ]
    ],
    [
      1,
      [
        "flag"
      ]
    ],
    [
      2,
      [
        "flag"
      ]
    ],
    [
      2,
      [
        "receive",
        "Bắt"
      ],
      [
        "say",
        "Bắt được"
      ]
    ]
  ],
  "vars": [
    "Giữ"
  ],
  "lists": {},
  "hiddenVars": [
    "Giữ"
  ],
  "bugs": [
    {
      "path": [
        0,
        5,
        1,
        0,
        3,
        0,
        2,
        0,
        3,
        0,
        1
      ],
      "kind": "variable",
      "wrong": [
        "<",
        [
          "pos"
        ],
        120
      ]
    }
  ],
  "count": 1,
  "tests": {
    "x": 100,
    "y": 20,
    "startX": -80,
    "Giữ": 1,
    "say": "Bắt được"
  },
  "hint": "Nới tầm bắt:Đổi mốc 60 thành 120.",
  "positions": [
    [
      -80,
      20
    ],
    [
      30,
      -40
    ],
    [
      100,
      20
    ]
  ],
  "upright": true,
  "sizes": [
    80,
    36,
    36
  ],
  "layers": [
    3,
    2,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Giữ bóng rồi vuốt ngang. Vuốt tới chỗ bạn thì được bắt. Vuốt ngắn thì dừng non. Vuốt đứng thì chưa tính.",
    "call": "Bạn bắt hoặc báo bóng dừng non",
    "alt": 4,
    "gestures": [
      {
        "kind": "drag",
        "path": [
          [
            -80,
            20
          ],
          [
            -10,
            20
          ],
          [
            100,
            20
          ]
        ],
        "expect": {
          "x": 100,
          "y": 20,
          "startX": -80,
          "Giữ": 1,
          "say": "Bắt được"
        }
      },
      {
        "kind": "drag",
        "path": [
          [
            -80,
            20
          ],
          [
            -50,
            20
          ],
          [
            -20,
            20
          ]
        ],
        "expect": {
          "x": -20,
          "y": 20,
          "startX": -80,
          "Giữ": 1,
          "say": "Dừng non"
        }
      },
      {
        "kind": "drag",
        "path": [
          [
            -80,
            20
          ],
          [
            -80,
            50
          ],
          [
            -80,
            90
          ]
        ],
        "expect": {
          "x": -80,
          "y": 20,
          "startX": -80,
          "Giữ": 1,
          "say": "Chưa vuốt"
        }
      }
    ]
  }
});
