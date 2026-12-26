makeLesson("S134", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Khóa",
        0
      ],
      [
        "set",
        "Số",
        0
      ],
      [
        "set",
        "Phải",
        0
      ],
      [
        "set",
        "Trái",
        0
      ],
      [
        "set",
        "Giờ",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "go",
        -40,
        20
      ],
      [
        "say",
        "Chọn còi"
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "if",
        [
          "<",
          [
            "var",
            "Số"
          ],
          3
        ],
        [
          [
            "push",
            74,
            "Dãy"
          ],
          [
            "add",
            "Số",
            1
          ],
          [
            "say",
            "Cao"
          ]
        ]
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "if",
        [
          "<",
          [
            "var",
            "Số"
          ],
          3
        ],
        [
          [
            "push",
            55,
            "Dãy"
          ],
          [
            "add",
            "Số",
            1
          ],
          [
            "say",
            "Thấp"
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
        "either",
        [
          "=",
          [
            "var",
            "Số"
          ],
          3
        ],
        [
          [
            "if",
            [
              "=",
              [
                "var",
                "Khóa"
              ],
              0
            ],
            [
              [
                "set",
                "Khóa",
                1
              ],
              [
                "tempo",
                100
              ],
              [
                "send",
                "Lái"
              ]
            ]
          ]
        ],
        [
          [
            "say",
            "Chọn đủ 3 còi"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Lái"
      ],
      [
        "set",
        "i",
        1
      ],
      [
        "repeat",
        [
          "length",
          "Dãy"
        ],
        [
          [
            "set",
            "Nốt",
            [
              "item",
              [
                "var",
                "i"
              ],
              "Dãy"
            ]
          ],
          [
            "note",
            [
              "var",
              "Nốt"
            ],
            0.25
          ],
          [
            "add",
            "i",
            1
          ],
          [
            "either",
            [
              ">",
              [
                "var",
                "Nốt"
              ],
              70
            ],
            [
              [
                "dir",
                90
              ],
              [
                "move",
                40
              ],
              [
                "add",
                "Phải",
                1
              ]
            ],
            [
              [
                "dir",
                -90
              ],
              [
                "move",
                20
              ],
              [
                "add",
                "Trái",
                1
              ]
            ]
          ]
        ]
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Phải"
          ],
          2
        ],
        [
          [
            "send",
            "Ghé"
          ],
          [
            "say",
            "Ghé trạm"
          ]
        ],
        [
          [
            "say",
            "Lạc hướng"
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
        "go",
        160,
        -80
      ]
    ],
    [
      3,
      [
        "receive",
        "Ghé"
      ],
      [
        "go",
        20,
        -10
      ]
    ],
    [
      2,
      [
        "receive",
        "Ghé"
      ],
      [
        "set",
        "Giờ",
        [
          "var",
          "Phải"
        ]
      ]
    ]
  ],
  "vars": [
    "Khóa",
    "i",
    "Nốt",
    "Phải",
    "Trái",
    "Giờ",
    "Số"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [
    "Khóa",
    "i",
    "Nốt"
  ],
  "bugs": [
    {
      "path": [
        4,
        3,
        2,
        3,
        1
      ],
      "kind": "variable",
      "wrong": [
        ">",
        [
          "var",
          "Nốt"
        ],
        80
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Khóa": 1,
    "Phải": 2,
    "Trái": 1,
    "Giờ": 2,
    "Số": 3,
    "notes": 3,
    "x": 20,
    "y": 20,
    "say": "Ghé trạm",
    "list": "74,55,74"
  },
  "hint": "Ngưỡng sai:Đổi 70 thành 80.",
  "positions": [
    [
      -40,
      20
    ],
    [
      130,
      60
    ],
    [
      -130,
      -90
    ],
    [
      160,
      -80
    ]
  ],
  "upright": true,
  "sizes": [
    32,
    36,
    36,
    36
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
    "guide": "Bấm Chuông để thêm còi cao (74), Đồng hồ thêm còi thấp (55). Chọn đúng ba hiệu lệnh rồi bấm Xe nhỏ để thử: cao đi phải 40, thấp đi trái 20. Hai phải và một trái thì ghé trạm. Cờ xanh thử tổ hợp khác.",
    "call": "Xe ghé trạm theo bản nhạc",
    "alt": 4,
    "gestures": [
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 2
          },
          {
            "actor": 1
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Khóa": 1,
          "Phải": 2,
          "Trái": 1,
          "Giờ": 2,
          "Số": 3,
          "notes": 3,
          "x": 20,
          "y": 20,
          "say": "Ghé trạm",
          "list": "74,55,74"
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 1
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Khóa": 1,
          "Phải": 1,
          "Trái": 2,
          "Giờ": 0,
          "Số": 3,
          "notes": 3,
          "x": -40,
          "y": 20,
          "say": "Lạc hướng",
          "list": "55,55,74"
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Khóa": 0,
          "Phải": 0,
          "Trái": 0,
          "Số": 1,
          "notes": 0,
          "x": -40,
          "y": 20,
          "say": "Chọn đủ 3 còi",
          "list": "74"
        }
      }
    ]
  },
  "dense": true,
  "music": true
});
