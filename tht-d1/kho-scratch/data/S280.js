makeLesson("S280", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "go",
        -50,
        10
      ],
      [
        "set",
        "Khe",
        80
      ],
      [
        "set",
        "Nới",
        0
      ]
    ],
    [
      3,
      [
        "flag"
      ],
      [
        "go",
        50,
        10
      ]
    ],
    [
      0,
      [
        "flag"
      ],
      [
        "go",
        0,
        -100
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "until",
        [
          "not",
          [
            "pressed"
          ]
        ],
        [
          [
            "x",
            [
              "mx"
            ]
          ]
        ]
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "until",
        [
          "not",
          [
            "pressed"
          ]
        ],
        [
          [
            "x",
            [
              "mx"
            ]
          ]
        ]
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "set",
        "Khe",
        [
          "-",
          [
            "math",
            "abs",
            [
              "-",
              [
                "ofX",
                "x position",
                "Cọc phải"
              ],
              [
                "ofX",
                "x position",
                "Cọc trái"
              ]
            ]
          ],
          20
        ]
      ],
      [
        "either",
        [
          ">",
          [
            "var",
            "Khe"
          ],
          45
        ],
        [
          [
            "set",
            "Nới",
            0
          ],
          [
            "go",
            [
              "/",
              [
                "+",
                [
                  "ofX",
                  "x position",
                  "Cọc trái"
                ],
                [
                  "ofX",
                  "x position",
                  "Cọc phải"
                ]
              ],
              2
            ],
            -100
          ],
          [
            "glide",
            0.5,
            [
              "pos"
            ],
            100
          ]
        ],
        [
          [
            "set",
            "Nới",
            [
              "-",
              46,
              [
                "var",
                "Khe"
              ]
            ]
          ],
          [
            "go",
            0,
            -100
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Khe",
    "Nới"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        5,
        3,
        1
      ],
      "kind": "condition",
      "wrong": [
        ">",
        [
          "var",
          "Khe"
        ],
        100
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Khe": 80,
    "Nới": 0,
    "x": 0,
    "y": 100
  },
  "hint": "Thỏ lớn:Thử thân rộng 55 bước.",
  "positions": [
    [
      0,
      -100
    ],
    [
      170,
      -115
    ],
    [
      -50,
      10
    ],
    [
      50,
      10
    ]
  ],
  "upright": true,
  "sizes": [
    25,
    25,
    100,
    100
  ],
  "layers": [
    4,
    3,
    3,
    3
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Hai cọc rộng 20 bước, Thỏ rộng quy ước 45 bước. Kéo hai cọc theo trục x. Khe = khoảng cách hai tâm trừ 20 (âm nghĩa là hai cọc chồng nhau). Bấm Thỏ thử qua: khe phải lớn hơn 45; Rùa báo số bước cần nới (ít nhất 46). Cờ xanh đặt lại.",
    "call": "Rùa báo phải nới thêm bao nhiêu",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "delay": 0.8
          }
        ],
        "expect": {
          "Khe": 80,
          "Nới": 0,
          "x": 0,
          "y": 100
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -50,
                10
              ],
              [
                -35,
                10
              ],
              [
                -20,
                10
              ]
            ],
            "startActor": 2
          },
          {
            "drag": [
              [
                50,
                10
              ],
              [
                35,
                10
              ],
              [
                20,
                10
              ]
            ],
            "startActor": 3
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "thirdX": -20,
          "fourthX": 20,
          "Khe": 20,
          "Nới": 26,
          "y": -100
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -50,
                10
              ],
              [
                -32.5,
                10
              ],
              [
                -15,
                10
              ]
            ],
            "startActor": 2
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Khe": 45,
          "Nới": 1,
          "y": -100
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -50,
                10
              ],
              [
                -40,
                10
              ],
              [
                -30,
                10
              ]
            ],
            "startActor": 2
          },
          {
            "actor": 0
          },
          {
            "delay": 0.8
          }
        ],
        "expect": {
          "Khe": 60,
          "Nới": 0,
          "x": 10,
          "y": 100
        }
      }
    ]
  },
  "varPositions": {
    "Khe": [
      6,
      6
    ],
    "Nới": [
      130,
      6
    ]
  },
  "printCompact": true
});
