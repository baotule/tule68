makeLesson("S230", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Luống",
        1
      ],
      [
        "set",
        "Tổng",
        0
      ],
      [
        "set",
        "Cây",
        0
      ],
      [
        "clear"
      ],
      [
        "wipe",
        "Dãy"
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "set",
        "Luống",
        [
          "+",
          1,
          [
            "mod",
            [
              "var",
              "Luống"
            ],
            4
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
        "send",
        "Trồng"
      ]
    ],
    [
      2,
      [
        "receive",
        "Trồng"
      ],
      [
        "clear"
      ],
      [
        "up"
      ],
      [
        "set",
        "Cây",
        0
      ],
      [
        "set",
        "Tổng",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "set",
        "i",
        0
      ],
      [
        "penColor",
        "#3d9c69"
      ],
      [
        "width",
        12
      ],
      [
        "repeat",
        [
          "var",
          "Luống"
        ],
        [
          [
            "add",
            "Cây",
            2
          ],
          [
            "add",
            "Tổng",
            [
              "var",
              "Cây"
            ]
          ],
          [
            "push",
            [
              "var",
              "Cây"
            ],
            "Dãy"
          ],
          [
            "go",
            -110,
            [
              "-",
              75,
              [
                "×",
                42,
                [
                  "var",
                  "i"
                ]
              ]
            ]
          ],
          [
            "repeat",
            [
              "var",
              "Cây"
            ],
            [
              [
                "down"
              ],
              [
                "dx",
                3
              ],
              [
                "up"
              ],
              [
                "dx",
                20
              ]
            ]
          ],
          [
            "add",
            "i",
            1
          ]
        ]
      ],
      [
        "go",
        0,
        -110
      ]
    ]
  ],
  "vars": [
    "Luống",
    "Cây",
    "Tổng",
    "i"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [
    "i"
  ],
  "bugs": [
    {
      "path": [
        3,
        10,
        2,
        0
      ],
      "kind": "variable",
      "wrong": [
        "add",
        "Cây",
        1
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Luống": 4,
    "Cây": 8,
    "Tổng": 20,
    "list": "2,4,6,8",
    "lines": 20,
    "penLength": 60
  },
  "hint": "Luống dài:Thử luống đầu 3 cây.",
  "positions": [
    [
      -165,
      -125
    ],
    [
      165,
      -125
    ],
    [
      0,
      -80
    ]
  ],
  "upright": true,
  "sizes": [
    22,
    22,
    65
  ],
  "layers": [
    3,
    3,
    4
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Mầm cây chọn 1–4 luống; bấm Ong để trồng. Luống đầu 2 cây, mỗi luống sau thêm 2. Hoa vẽ mỗi luống thành hàng dấu xanh: một dấu là một cây. Dãy lưu số cây từng luống; Cây là luống đông nhất, Tổng là tất cả.",
    "call": "Hiện tổng cây và luống đông nhất",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 0
          },
          {
            "actor": 0
          },
          {
            "actor": 1
          },
          {
            "delay": 1.5
          }
        ],
        "expect": {
          "Luống": 4,
          "Cây": 8,
          "Tổng": 20,
          "list": "2,4,6,8",
          "lines": 20,
          "penLength": 60
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "delay": 1.5
          }
        ],
        "expect": {
          "Luống": 1,
          "Cây": 2,
          "Tổng": 2,
          "list": "2",
          "lines": 2
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 0
          },
          {
            "actor": 1
          },
          {
            "delay": 1.5
          }
        ],
        "expect": {
          "Luống": 3,
          "Cây": 6,
          "Tổng": 12,
          "list": "2,4,6",
          "lines": 12
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      6,
      6,
      100,
      100
    ]
  },
  "varPositions": {
    "Luống": [
      115,
      6
    ],
    "Cây": [
      245,
      6
    ],
    "Tổng": [
      365,
      6
    ]
  },
  "printCompact": true,
  "pen": true
});
